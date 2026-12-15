import { CURRENT_NOVELTY_KEYS } from "../common/novelties";
import {
  ConflictException,
  ForbiddenException,
  GoneException,
  Injectable,
  UnauthorizedException,
  Logger,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { User } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { MailService } from "../mail/mail.service";
import { SecurityAlertService } from "../common/alerts/security-alert.service";
import { createHash, timingSafeEqual } from "crypto";
import { POLICY_VERSION, policyAcceptanceData } from "../common/policy";
import { ActivityNotifier } from "../activity/activity-notifier.service";
import { TestflightService } from "../testflight/testflight.service";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import { CompleteProfileDto } from "./dto/complete-profile.dto";
import { GoogleProfile } from "./strategies/google.strategy";
import { IdentityTokenVerifier, SocialProvider } from "./identity-token.verifier";
import { SocialLoginDto } from "./dto/tokens.dto";
import { generateJti, generateRawToken, hashToken } from "./token.util";
import { normalizeEmail } from "../common/validation/normalize-email";
import { INVITATION_GONE_MESSAGE, InvitationsService } from "../invitations/invitations.service";
import { CoachProfileService } from "../coach-profile/coach-profile.service";
import { EmailHistoryService } from "../email-history/email-history.service";

const ACCESS_TOKEN_TTL = "15m";
const REFRESH_TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 30; // 30 días
const EMAIL_VERIFICATION_TTL_MS = 1000 * 60 * 60 * 24; // 24 horas
const PASSWORD_RESET_TTL_MS = 1000 * 60 * 30; // 30 minutos
const OAUTH_CODE_TTL_MS = 1000 * 60; // 60 segundos: la web lo usa apenas llega
const OAUTH_CODE_RETENTION_MS = 1000 * 60 * 60 * 24; // se borran al día de vencer
export const DATA_CONSENT_VERSION = "v1";

const BCRYPT_COST = 12;

// Hash de una contraseña al azar que nadie conoce, con el mismo costo que los
// reales. Cuando la cuenta no existe (o es solo de Google) el login compara
// contra este para tardar lo mismo que con una cuenta real: así no se puede
// saber si un correo está registrado midiendo el tiempo (S-10, R3). Nunca
// coincide con ninguna contraseña: el login además exige que haya un hash real.
export const DUMMY_PASSWORD_HASH = "$2b$12$LTf/tPF8XrQS/oj8VFtYluQgCguTAdL.PHSmdpmJkxmwkK9I/JscW";

export const REGISTRATION_CLOSED_MESSAGE =
  "El registro está cerrado por ahora: Cycles es solo para usuarios que ya tienen cuenta.";

export const APPLE_HIDDEN_EMAIL_MESSAGE =
  "Apple ocultó tu correo y no pudimos reconocer tu cuenta. Entra con tu correo y contraseña; pronto podrás vincular Apple desde tu cuenta.";

export const NO_ACCOUNT_MESSAGE =
  "No encontramos una cuenta de Cycles con ese correo. Regístrate en la web y vuelve a entrar aquí.";

const PRIVATE_RELAY_DOMAIN = "@privaterelay.appleid.com";

export const ACCESS_CODE_INVALID_MESSAGE = "El código de acceso no es válido. Pídele uno nuevo al equipo de Cycles.";

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly mail: MailService,
    private readonly alerts: SecurityAlertService,
    private readonly activity: ActivityNotifier,
    private readonly identityTokens: IdentityTokenVerifier,
    private readonly testflight: TestflightService,
    private readonly emailHistory: EmailHistoryService,
    private readonly invitations: InvitationsService,
    private readonly coachProfiles: CoachProfileService,
  ) {}

  // Early adopters: el registro está cerrado salvo que REGISTRATION_OPEN=true.
  // Cubre el registro con email y la creación de cuentas nuevas con Google;
  // las cuentas que ya existen y las invitaciones de un coach no cambian.
  private get registrationOpen(): boolean {
    return this.config.get<string>("REGISTRATION_OPEN")?.trim() === "true";
  }

  // Código de acceso del piloto: con el registro cerrado, quien tenga el enlace
  // privado puede crear su cuenta. Se compara en tiempo constante (con hashes,
  // para no revelar el largo) y es opcional: sin PILOT_ACCESS_CODE no existe.
  private hasValidAccessCode(code: string | undefined): boolean {
    const expected = this.config.get<string>("PILOT_ACCESS_CODE")?.trim();
    if (!expected || !code) return false;
    const digest = (value: string) => createHash("sha256").update(value).digest();
    return timingSafeEqual(digest(code.trim()), digest(expected));
  }

  // La página de registro pregunta por el enlace antes de mostrar el formulario.
  async checkInvitation(token: string): Promise<{ email: string }> {
    return { email: (await this.invitations.findUsable(token)).email };
  }

  async register(dto: RegisterDto): Promise<{ id: string; email: string; tokens?: AuthTokens }> {
    // Con invitación el enlace ya probó el correo: vale solo para ese correo.
    const invitation = dto.invitationToken ? await this.invitations.findUsable(dto.invitationToken) : null;
    if (invitation && invitation.email !== dto.email) {
      throw new GoneException(INVITATION_GONE_MESSAGE);
    }
    if (!invitation && !this.registrationOpen && !this.hasValidAccessCode(dto.accessCode)) {
      throw new ForbiddenException(dto.accessCode ? ACCESS_CODE_INVALID_MESSAGE : REGISTRATION_CLOSED_MESSAGE);
    }
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException("Ya existe una cuenta con este email.");
    }

    const passwordHash = await bcrypt.hash(dto.password, BCRYPT_COST);
    const data = {
      email: dto.email,
      name: dto.name,
      passwordHash,
      role: dto.role,
      authProvider: "local" as const,
      tourNewsSeen: CURRENT_NOVELTY_KEYS,
      dataConsentAt: dto.dataConsent ? new Date() : null,
      dataConsentVersion: dto.dataConsent ? DATA_CONSENT_VERSION : null,
      policyAcceptances: { create: policyAcceptanceData("register") },
    };
    // La invitación se marca usada en la misma transacción que crea la cuenta.
    const user = invitation
      ? await this.prisma.$transaction(async (tx) => {
          const created = await tx.user.create({ data: { ...data, emailVerifiedAt: new Date() } });
          await this.invitations.claim(tx, invitation, created.id);
          // Un coach invitado responde sus preguntas como parte del registro.
          if (dto.role === "coach") await this.coachProfiles.startAtRegistration(tx, created.id);
          return created;
        })
      : await this.prisma.user.create({ data });

    await this.emailHistory.recordRegistration(user);
    if (dto.role === "athlete") {
      await this.testflight.recordRegistration(user.id, dto.phonePlatform, dto.appleIdEmail ?? user.email);
    }
    if (!invitation) {
      await this.issueEmailVerification(user);
      return { id: user.id, email: user.email };
    }
    // Correo ya verificado: pasa lo mismo que al verificarlo, y entra con la sesión iniciada.
    this.activity.coachJoined(user.id);
    this.testflight.onEmailVerified(user.id);
    return { id: user.id, email: user.email, tokens: await this.issueTokenPair(user) };
  }

  // `ip` alimenta las alertas de seguridad (docs/PLAN-Seguridad.md, 1E).
  async login(dto: LoginDto, ip: string): Promise<AuthTokens> {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    // Siempre se calcula un bcrypt, exista o no la cuenta (ver DUMMY_PASSWORD_HASH).
    const compared = await bcrypt.compare(dto.password, user?.passwordHash ?? DUMMY_PASSWORD_HASH);
    const matches = compared && Boolean(user?.passwordHash);
    if (!user || !matches || (this.config.get("CYCLES_ENV") === "test" && !user.isDemo)) {
      this.alerts.failedLogin(ip, dto.email, "POST /auth/login");
      throw new UnauthorizedException("Credenciales inválidas");
    }

    if (!user.emailVerifiedAt) {
      throw new ForbiddenException("Verifica tu email antes de iniciar sesión.");
    }

    return this.issueTokenPair(user);
  }

  // Login con Google en dos pasos (docs/SEGURIDAD.md, S-02): el callback no
  // pone tokens en la URL, sino un código de un solo uso que la web cambia
  // por la sesión con exchangeGoogleCode.
  async loginWithGoogle(profile: GoogleProfile): Promise<string> {
    const email = normalizeEmail(profile.email);
    let user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) {
      if (!this.registrationOpen) {
        throw new ForbiddenException(REGISTRATION_CLOSED_MESSAGE);
      }
      user = await this.prisma.user.create({
        data: {
          email,
          name: profile.name,
          authProvider: "google",
          tourNewsSeen: CURRENT_NOVELTY_KEYS,
          role: null,
          emailVerifiedAt: new Date(),
        },
      });
    } else if (!user.emailVerifiedAt) {
      // Google confirma la propiedad del email; aprovechamos para verificarlo
      // aunque la cuenta se haya creado originalmente de forma manual.
      user = await this.prisma.user.update({
        where: { id: user.id },
        data: { emailVerifiedAt: new Date() },
      });
    }
    await this.emailHistory.recordRegistration(user);

    return this.createOAuthExchangeCode(user.id);
  }

  // Inicio de sesión nativo desde la app: el teléfono entrega un token de
  // identidad de Apple o Google y aquí se verifica y se cambia por la sesión.
  // Orden: identidad ya vinculada → cuenta con el mismo correo verificado →
  // sin cuenta (el registro es en la web).
  async loginWithIdentityToken(provider: SocialProvider, dto: SocialLoginDto): Promise<AuthTokens> {
    const identity = await this.identityTokens.verify(provider, dto.idToken, dto.nonce);

    const linked = await this.prisma.userIdentity.findUnique({
      where: { provider_subject: { provider, subject: identity.subject } },
      include: { user: true },
    });
    if (linked) {
      return this.issueTokenPair(linked.user);
    }

    const email = identity.email && identity.emailVerified ? normalizeEmail(identity.email) : null;
    const existing = email ? await this.prisma.user.findUnique({ where: { email } }) : null;

    if (existing) {
      // El proveedor confirma que el correo es de quien entra: se vincula y,
      // si faltaba, se da por verificado el correo de la cuenta.
      const user = existing.emailVerifiedAt
        ? existing
        : await this.prisma.user.update({ where: { id: existing.id }, data: { emailVerifiedAt: new Date() } });
      await this.prisma.userIdentity.create({
        data: { userId: user.id, provider, subject: identity.subject, email },
      });
      await this.emailHistory.recordRegistration(user);
      return this.issueTokenPair(user);
    }

    // Desde la app no se crean cuentas: el registro (rol, política y consentimiento)
    // vive en la web. El código `no_account` permite a la app mandar a esa página.
    const hidden = provider === "apple" && identity.email?.toLowerCase().endsWith(PRIVATE_RELAY_DOMAIN);
    const message = hidden
      ? APPLE_HIDDEN_EMAIL_MESSAGE
      : this.registrationOpen
        ? NO_ACCOUNT_MESSAGE
        : REGISTRATION_CLOSED_MESSAGE;
    throw new ForbiddenException({ statusCode: 403, error: "Forbidden", message, code: "no_account" });
  }

  // «Vincular Apple» desde Mi cuenta: con la sesión abierta, la persona demuestra
  // con Apple que esa cuenta de Apple es suya y se añade a la cuenta de Cycles.
  // Una cuenta de Apple pertenece a una sola cuenta de Cycles, y una cuenta de
  // Cycles tiene una sola cuenta de Apple. Repetir lo ya vinculado no es un error.
  async linkIdentity(userId: string, provider: SocialProvider, dto: SocialLoginDto): Promise<void> {
    const identity = await this.identityTokens.verify(provider, dto.idToken, dto.nonce);
    const label = provider === "apple" ? "Apple" : "Google";

    const found = await this.prisma.userIdentity.findUnique({
      where: { provider_subject: { provider, subject: identity.subject } },
    });
    if (found) {
      if (found.userId === userId) {
        return;
      }
      throw new ConflictException(`Esa cuenta de ${label} ya está vinculada a otra cuenta de Cycles.`);
    }
    const own = await this.prisma.userIdentity.findFirst({ where: { userId, provider } });
    if (own) {
      throw new ConflictException(`Tu cuenta ya tiene otra cuenta de ${label} vinculada.`);
    }

    const email = identity.email && identity.emailVerified ? normalizeEmail(identity.email) : null;
    try {
      await this.prisma.userIdentity.create({ data: { userId, provider, subject: identity.subject, email } });
    } catch (error) {
      // Dos pedidos a la vez: el índice único deja pasar solo uno.
      if ((error as { code?: string }).code === "P2002") {
        throw new ConflictException(`Esa cuenta de ${label} ya está vinculada a otra cuenta de Cycles.`);
      }
      throw error;
    }
  }

  async exchangeGoogleCode(rawCode: string): Promise<AuthTokens> {
    const now = new Date();
    const codeHash = hashToken(rawCode);
    // Marcar como usado en una sola operación: si llegan dos pedidos con el
    // mismo código, solo uno lo consume.
    const { count } = await this.prisma.oAuthExchangeCode.updateMany({
      where: { codeHash, usedAt: null, expiresAt: { gt: now } },
      data: { usedAt: now },
    });
    if (count !== 1) {
      throw new UnauthorizedException("El inicio de sesión con Google expiró. Vuelve a intentarlo.");
    }

    const record = await this.prisma.oAuthExchangeCode.findUniqueOrThrow({
      where: { codeHash },
      include: { user: true },
    });
    return this.issueTokenPair(record.user);
  }

  private async createOAuthExchangeCode(userId: string): Promise<string> {
    const rawCode = generateRawToken();
    const now = Date.now();
    await this.prisma.$transaction([
      // Limpieza: los códigos vencidos ya no sirven para nada.
      this.prisma.oAuthExchangeCode.deleteMany({
        where: { expiresAt: { lt: new Date(now - OAUTH_CODE_RETENTION_MS) } },
      }),
      this.prisma.oAuthExchangeCode.create({
        data: {
          userId,
          codeHash: hashToken(rawCode),
          expiresAt: new Date(now + OAUTH_CODE_TTL_MS),
        },
      }),
    ]);
    return rawCode;
  }

  async completeProfile(userId: string, dto: CompleteProfileDto): Promise<void> {
    const user = await this.prisma.user.findUniqueOrThrow({ where: { id: userId } });
    if (user.role) {
      throw new ConflictException("El rol ya fue asignado y no puede cambiarse aquí.");
    }

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: userId },
        data: {
          role: dto.role,
          dataConsentAt: dto.dataConsent ? new Date() : user.dataConsentAt,
          dataConsentVersion: dto.dataConsent ? DATA_CONSENT_VERSION : user.dataConsentVersion,
        },
      }),
      this.prisma.policyAcceptance.upsert({
        where: { userId_version: { userId, version: POLICY_VERSION } },
        update: {},
        create: { userId, ...policyAcceptanceData("google_profile") },
      }),
    ]);
    if (dto.role === "coach") {
      this.activity.coachJoined(userId);
    }
  }

  async refresh(rawRefreshToken: string, ip: string): Promise<AuthTokens> {
    let payload: { sub: string };
    try {
      payload = this.jwt.verify(rawRefreshToken, {
        secret: this.config.get<string>("JWT_REFRESH_SECRET"),
      });
    } catch {
      throw new UnauthorizedException("Refresh token inválido");
    }

    const tokenHash = hashToken(rawRefreshToken);
    if (this.config.get("CYCLES_ENV") === "test") {
      const owner = await this.prisma.user.findUnique({ where: { id: payload.sub }, select: { isDemo: true } });
      if (!owner?.isDemo) throw new UnauthorizedException("Refresh token inválido");
    }
    const stored = await this.prisma.refreshToken.findUnique({ where: { tokenHash } });

    if (stored?.revokedAt) {
      // Reuso de un token ya rotado (fue consumido en un refresh anterior):
      // posible robo, se revocan todas las sesiones activas del usuario.
      await this.prisma.refreshToken.updateMany({
        where: { userId: stored.userId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      const owner = await this.prisma.user.findUnique({ where: { id: stored.userId } });
      this.alerts.refreshTokenReused(ip, owner?.email ?? stored.userId, "POST /auth/refresh");
      throw new UnauthorizedException("Refresh token inválido");
    }

    if (!stored || stored.expiresAt < new Date() || stored.userId !== payload.sub) {
      throw new UnauthorizedException("Refresh token inválido");
    }

    const user = await this.prisma.user.findUniqueOrThrow({ where: { id: payload.sub } });
    await this.prisma.refreshToken.update({
      where: { id: stored.id },
      data: { revokedAt: new Date() },
    });

    return this.issueTokenPair(user, { isLogin: false });
  }

  async logout(rawRefreshToken: string): Promise<void> {
    if (this.config.get("CYCLES_ENV") === "test") {
      try { this.jwt.verify(rawRefreshToken, { secret: this.config.get<string>("JWT_REFRESH_SECRET") }); }
      catch { return; }
    }
    const tokenHash = hashToken(rawRefreshToken);
    await this.prisma.refreshToken.updateMany({
      where: { tokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  async verifyEmail(rawToken: string): Promise<void> {
    const tokenHash = hashToken(rawToken);
    const record = await this.prisma.emailVerificationToken.findUnique({
      where: { tokenHash },
    });

    if (!record || record.expiresAt < new Date()) {
      throw new UnauthorizedException("El link de verificación es inválido o expiró.");
    }

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: record.userId },
        data: { emailVerifiedAt: new Date() },
      }),
      this.prisma.emailVerificationToken.deleteMany({ where: { userId: record.userId } }),
    ]);
    this.activity.coachJoined(record.userId);
    this.testflight.onEmailVerified(record.userId);
  }

  // La respuesta sale de inmediato, exista o no la cuenta: lo que cuesta tiempo
  // (escrituras en la base y el envío del correo) se hace en segundo plano. Si
  // se esperara, un correo registrado tardaría cientos de milisegundos más que
  // uno inexistente y el tiempo delataría la cuenta (S-10, R3).
  async resendVerification(email: string): Promise<void> {
    this.inBackground("reenvío de verificación", async () => {
      const user = await this.prisma.user.findUnique({ where: { email } });
      if (user && !user.emailVerifiedAt) {
        await this.issueEmailVerification(user);
      }
    });
    // Respuesta siempre genérica en el controller: no revelar si el email existe.
  }

  // Ejecuta `work` sin esperarlo. Un fallo nunca llega a quien pidió el correo
  // (sería otra forma de saber si la cuenta existe); queda en el log sin el email.
  private inBackground(label: string, work: () => Promise<void>): void {
    void work().catch((err: unknown) => {
      this.logger.error(`Falló el ${label} en segundo plano (${err instanceof Error ? err.name : "error desconocido"}).`);
    });
  }

  // Responde de inmediato, exista o no la cuenta (ver resendVerification).
  async requestPasswordReset(email: string): Promise<void> {
    this.inBackground("envío de recuperación de contraseña", () => this.sendPasswordReset(email));
  }

  private async sendPasswordReset(email: string): Promise<void> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user || !user.passwordHash) {
      return; // no revelar existencia de la cuenta ni si es solo-OAuth
    }

    await this.prisma.passwordResetToken.deleteMany({ where: { userId: user.id, usedAt: null } });
    const rawToken = generateRawToken();
    await this.prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        tokenHash: hashToken(rawToken),
        expiresAt: new Date(Date.now() + PASSWORD_RESET_TTL_MS),
      },
    });
    // Si el envío falla, la respuesta sigue siendo la misma (no revela si la
    // cuenta existe); el error queda en el log del MailService.
    await this.mail.sendPasswordResetEmail(user.email, rawToken).catch(() => undefined);
  }

  async confirmPasswordReset(rawToken: string, newPassword: string): Promise<void> {
    const tokenHash = hashToken(rawToken);
    const record = await this.prisma.passwordResetToken.findUnique({ where: { tokenHash } });

    if (!record || record.usedAt || record.expiresAt < new Date()) {
      throw new UnauthorizedException("El link de recuperación es inválido o expiró.");
    }

    const passwordHash = await bcrypt.hash(newPassword, BCRYPT_COST);
    await this.prisma.$transaction([
      this.prisma.user.update({ where: { id: record.userId }, data: { passwordHash } }),
      this.prisma.passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      this.prisma.refreshToken.updateMany({
        where: { userId: record.userId, revokedAt: null },
        data: { revokedAt: new Date() },
      }),
    ]);
  }

  private async issueEmailVerification(user: User): Promise<void> {
    await this.prisma.emailVerificationToken.deleteMany({ where: { userId: user.id } });
    const rawToken = generateRawToken();
    await this.prisma.emailVerificationToken.create({
      data: {
        userId: user.id,
        tokenHash: hashToken(rawToken),
        expiresAt: new Date(Date.now() + EMAIL_VERIFICATION_TTL_MS),
      },
    });
    // El registro no falla por el email: el usuario puede pedir otro desde
    // "Revisa tu email" (POST /auth/verify-email/resend). Ver PLAN-Deploy §1.5.
    await this.mail.sendVerificationEmail(user.email, rawToken).catch(() => undefined);
  }

  // Público: también lo usa AthletesService para loguear automáticamente
  // al atleta al aceptar una invitación.
  async issueTokenPair(user: User, options: { isLogin?: boolean } = {}): Promise<AuthTokens> {
    const accessToken = this.jwt.sign(
      { sub: user.id, email: user.email, role: user.role },
      { secret: this.config.get<string>("JWT_ACCESS_SECRET"), expiresIn: ACCESS_TOKEN_TTL },
    );

    // 'jti' evita que dos refresh tokens emitidos el mismo segundo para el
    // mismo usuario resulten en el mismo JWT (firma determinística), lo que
    // violaría la unicidad de tokenHash en RefreshToken.
    const refreshToken = this.jwt.sign(
      { sub: user.id, jti: generateJti() },
      {
        secret: this.config.get<string>("JWT_REFRESH_SECRET"),
        expiresIn: Math.floor(REFRESH_TOKEN_TTL_MS / 1000),
      },
    );

    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: hashToken(refreshToken),
        expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
      },
    });

    // Último ingreso, para el portal del equipo. Renovar la sesión no cuenta.
    if (options.isLogin !== false) {
      await this.prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
    }

    return { accessToken, refreshToken };
  }
}

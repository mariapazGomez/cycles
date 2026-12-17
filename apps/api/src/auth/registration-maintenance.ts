import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PrismaService } from "../prisma/prisma.service";
import { postToSlack } from "../common/slack/slack";
import { EmailHistoryService } from "../email-history/email-history.service";

@Injectable()
export class RegistrationMaintenance {
  private readonly logger = new Logger(RegistrationMaintenance.name);
  private timer?: NodeJS.Timeout;

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
    private readonly history: EmailHistoryService,
  ) {}

  onApplicationBootstrap() {
    if (this.config.get("NODE_ENV") !== "production" || this.config.get("CYCLES_ENV") === "test") return;
    const tick = () => void this.run().catch(() => this.logger.error("Falló la revisión de registros."));
    this.timer = setInterval(tick, 60_000);
    this.timer.unref();
    tick();
  }

  onModuleDestroy() {
    clearInterval(this.timer);
  }

  async run() {
    const webhook = this.config.get<string>("SLACK_SECURITY_WEBHOOK_URL");
    if (webhook) {
      await this.prisma.$transaction(async tx => {
        const [day] = await tx.$queryRaw<{ date: string }[]>`
          SELECT to_char("localDate", 'YYYY-MM-DD') AS date FROM "RegistrationDay"
          WHERE registrations = 50 AND "alertSentAt" IS NULL ORDER BY "localDate" LIMIT 1 FOR UPDATE SKIP LOCKED`;
        if (day && await postToSlack(webhook, `Se alcanzó el tope de 50 altas del ${day.date} (Santiago).`, this.logger)) {
          await tx.registrationDay.update({ where: { localDate: new Date(day.date) }, data: { alertSentAt: new Date() } });
        }
      });
    }
    if (this.config.get("PURGE_UNCONFIRMED_REGISTRATIONS") !== "true") return;
    await this.prisma.$transaction(async tx => {
      const expired = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM "User" u WHERE "unconfirmedExpiresAt" <= CURRENT_TIMESTAMP AT TIME ZONE 'UTC'
        AND "emailVerifiedAt" IS NULL AND role = 'athlete' AND NOT "isDemo"
        AND NOT EXISTS (SELECT 1 FROM "CoachAthlete" r WHERE r."athleteId" = u.id AND r.status = 'active')
        AND NOT EXISTS (SELECT 1 FROM "TrainingCycle" c WHERE c."athleteId" = u.id)
        ORDER BY "unconfirmedExpiresAt" LIMIT 25 FOR UPDATE SKIP LOCKED`;
      for (const { id } of expired) {
        const account = await tx.user.findUniqueOrThrow({ where: { id } });
        await this.history.recordDeletion(tx, account);
        await tx.athleteInvitationToken.deleteMany({ where: { coachAthlete: { athleteId: id } } });
        await tx.teamMember.deleteMany({ where: { athleteId: id } });
        await tx.coachAthlete.deleteMany({ where: { athleteId: id } });
        await tx.emailVerificationToken.deleteMany({ where: { userId: id } });
        await tx.passwordResetToken.deleteMany({ where: { userId: id } });
        await tx.refreshToken.deleteMany({ where: { userId: id } });
        await tx.oAuthExchangeCode.deleteMany({ where: { userId: id } });
        await tx.userIdentity.deleteMany({ where: { userId: id } });
        await tx.user.delete({ where: { id } });
      }
    });
  }
}

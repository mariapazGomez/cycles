import { ConfigService } from "@nestjs/config";
import { reserveRegistration } from "../src/auth/registration-limits";
import { RegistrationMaintenance } from "../src/auth/registration-maintenance";
import { PILOT_CODE, PASSWORD, resetDatabase, startApp, type TestApp } from "./support/app";

describe("protecciones del registro", () => {
  let app: TestApp;
  beforeAll(async () => { app = await startApp(); });
  beforeEach(async () => { await resetDatabase(app.prisma); });
  afterAll(async () => { await app.close(); });

  it("devuelve la misma respuesta para correo nuevo y correo ya registrado", async () => {
    await app.prisma.user.create({ data: { email: "existe@e2e.test", name: "Existente", role: "athlete" } });
    const body = { name: "Atleta", password: PASSWORD, role: "athlete", acceptPolicy: true, accessCode: PILOT_CODE };
    const existing = await app.http("post", "/auth/register").send({ ...body, email: "existe@e2e.test" });
    const fresh = await app.http("post", "/auth/register").send({ ...body, email: "nuevo@e2e.test" });
    expect(existing.status).toBe(201);
    expect(fresh.status).toBe(201);
    expect(existing.body.message).toEqual(fresh.body.message);
    expect(Object.keys(existing.body)).toEqual(Object.keys(fresh.body));
    expect(await app.prisma.user.count()).toBe(2);
  });

  it("impide registro de coaches y acceso sin sesión a invitaciones", async () => {
    const response = await app.http("post", "/auth/register").send({ email: "coach@e2e.test", name: "Coach", password: PASSWORD, role: "coach", acceptPolicy: true, accessCode: PILOT_CODE });
    expect(response.status).toBe(403);
    expect(await app.prisma.user.count()).toBe(0);
    expect((await app.http("post", "/athletes/invite").send({ email: "a@e2e.test", name: "A" })).status).toBe(401);
  });

  it("reserva la última plaza una sola vez ante altas simultáneas", async () => {
    await app.prisma.$executeRaw`INSERT INTO "RegistrationDay" ("localDate", registrations) VALUES ((CURRENT_TIMESTAMP AT TIME ZONE 'America/Santiago')::date, 49)`;
    const attempts = await Promise.allSettled(Array.from({ length: 4 }, () => app.prisma.$transaction(tx => reserveRegistration(tx))));
    expect(attempts.filter(result => result.status === "fulfilled")).toHaveLength(1);
    const day = await app.prisma.registrationDay.findFirstOrThrow();
    expect(day.registrations).toBe(50);
  });

  it("solo acepta una solicitud de registro cuando queda una plaza", async () => {
    await app.prisma.$executeRaw`INSERT INTO "RegistrationDay" ("localDate", registrations) VALUES ((CURRENT_TIMESTAMP AT TIME ZONE 'America/Santiago')::date, 49)`;
    const requests = Array.from({ length: 3 }, (_, index) => app.http("post", "/auth/register").send({ email: `simultaneo${index}@e2e.test`, name: "Atleta", password: PASSWORD, role: "athlete", acceptPolicy: true, accessCode: PILOT_CODE }));
    const responses = await Promise.all(requests);
    expect(responses.filter(response => response.status === 201)).toHaveLength(1);
    expect(responses.filter(response => response.status === 503)).toHaveLength(2);
    expect(await app.prisma.user.count()).toBe(1);
  });

  it("aplica el tope a las invitaciones de un coach", async () => {
    const { AuthService } = await import("../src/auth/auth.service");
    const coach = await app.prisma.user.create({ data: { email: "coach@e2e.test", name: "Coach", role: "coach", emailVerifiedAt: new Date() } });
    const token = (await app.app.get(AuthService).issueTokenPair(coach)).accessToken;
    await app.prisma.$executeRaw`INSERT INTO "RegistrationDay" ("localDate", registrations) VALUES ((CURRENT_TIMESTAMP AT TIME ZONE 'America/Santiago')::date, 50)`;
    const response = await app.http("post", "/athletes/invite", token).send({ email: "atleta@e2e.test", name: "Atleta" });
    expect(response.status).toBe(503);
    expect(await app.prisma.user.count()).toBe(1);
  });

  it("avisa una sola vez al alcanzar el tope", async () => {
    await app.prisma.$executeRaw`INSERT INTO "RegistrationDay" ("localDate", registrations) VALUES ((CURRENT_TIMESTAMP AT TIME ZONE 'America/Santiago')::date, 50)`;
    const config = app.app.get(ConfigService);
    const original = config.get.bind(config);
    const spy = jest.spyOn(config, "get").mockImplementation((key: string) => key === "SLACK_SECURITY_WEBHOOK_URL" ? "https://hooks.slack.com/services/test" : original(key));
    const fetcher = jest.spyOn(global, "fetch").mockResolvedValue({ ok: true } as Response);
    const maintenance = app.app.get(RegistrationMaintenance);
    await Promise.all([maintenance.run(), maintenance.run()]);
    await maintenance.run();
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect((await app.prisma.registrationDay.findFirstOrThrow()).alertSentAt).not.toBeNull();
    fetcher.mockRestore();
    spy.mockRestore();
  });

  it("conserva las cuentas vencidas mientras el borrado está apagado y borra solo las elegibles al activarlo", async () => {
    const expired = new Date(Date.now() - 86400000);
    await app.prisma.user.createMany({ data: [
      { email: "vieja@e2e.test", name: "Anterior", role: "athlete" },
      { email: "confirmada@e2e.test", name: "Confirmada", role: "athlete", unconfirmedExpiresAt: expired, emailVerifiedAt: new Date() },
      { email: "vence@e2e.test", name: "Pendiente", role: "athlete", unconfirmedExpiresAt: expired },
    ] });
    const service = app.app.get(RegistrationMaintenance);
    const config = app.app.get(ConfigService);
    await service.run();
    expect(await app.prisma.user.count()).toBe(3);
    const original = config.get.bind(config);
    const spy = jest.spyOn(config, "get").mockImplementation((key: string) => key === "PURGE_UNCONFIRMED_REGISTRATIONS" ? "true" : original(key));
    await service.run();
    expect(await app.prisma.user.count()).toBe(2);
    expect(await app.prisma.user.findUnique({ where: { email: "vence@e2e.test" } })).toBeNull();
    spy.mockRestore();
  });
});

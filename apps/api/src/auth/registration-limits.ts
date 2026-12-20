import { ServiceUnavailableException } from "@nestjs/common";
import type { Prisma } from "@prisma/client";

export class DailyRegistrationLimit extends ServiceUnavailableException {
  constructor() { super("El registro no está disponible por ahora."); }
}

// La reserva y el alta comparten transacción. PostgreSQL serializa los cambios
// de la misma fecha incluso cuando hay varias instancias de la API.
export async function reserveRegistration(tx: Prisma.TransactionClient): Promise<void> {
  const count = await tx.$executeRaw`
    INSERT INTO "RegistrationDay" ("localDate", registrations)
    VALUES ((statement_timestamp() AT TIME ZONE 'America/Santiago')::date, 1)
    ON CONFLICT ("localDate") DO UPDATE SET registrations = "RegistrationDay".registrations + 1
    WHERE "RegistrationDay".registrations < 50`;
  if (!count) throw new DailyRegistrationLimit();
}

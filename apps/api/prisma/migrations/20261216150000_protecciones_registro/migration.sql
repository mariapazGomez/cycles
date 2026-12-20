ALTER TABLE "User" ADD COLUMN "unconfirmedExpiresAt" TIMESTAMP(3);
CREATE INDEX "User_unconfirmedExpiresAt_idx" ON "User"("unconfirmedExpiresAt");
CREATE TABLE "RegistrationDay" (
    "localDate" DATE PRIMARY KEY,
    "registrations" INTEGER NOT NULL CHECK ("registrations" BETWEEN 0 AND 50),
    "alertSentAt" TIMESTAMP(3)
);

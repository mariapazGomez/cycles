import { TestEnvironmentGuard } from "./common/guards/test-environment.guard";
import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { ConfigModule } from "@nestjs/config";
import { ThrottlerModule } from "@nestjs/throttler";
import { validateEnv } from "./common/config/env.validation";
import { throttlerOptions } from "./common/throttle/throttle";
import { AlertingThrottlerGuard } from "./common/throttle/alerting-throttler.guard";
import { SecurityAlertModule } from "./common/alerts/security-alert.module";
import { ActivityModule } from "./activity/activity.module";
import { PrismaModule } from "./prisma/prisma.module";
import { MailModule } from "./mail/mail.module";
import { CoachProfileModule } from "./coach-profile/coach-profile.module";
import { InvitationsModule } from "./invitations/invitations.module";
import { EmailHistoryModule } from "./email-history/email-history.module";
import { TestflightModule } from "./testflight/testflight.module";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { AthletesModule } from "./athletes/athletes.module";
import { CyclesModule } from "./cycles/cycles.module";
import { SessionsModule } from "./sessions/sessions.module";
import { ExercisesModule } from "./exercises/exercises.module";
import { RoutinesModule } from "./routines/routines.module";
import { ExecutionModule } from "./execution/execution.module";
import { TrackingModule } from "./tracking/tracking.module";
import { EventsModule } from "./events/events.module";
import { NotificationsModule } from "./notifications/notifications.module";
import { ContactModule } from "./contact/contact.module";
import { AdminModule } from "./admin/admin.module";
import { MaxesModule } from "./maxes/maxes.module";
import { TeamsModule } from "./teams/teams.module";
import { TeamEventsModule } from "./team-events/team-events.module";
import { TeamCyclesModule } from "./team-cycles/team-cycles.module";
import { CoachBoardModule } from "./coach-board/coach-board.module";
import { HealthController } from "./health/health.controller";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
    ThrottlerModule.forRoot(throttlerOptions),
    SecurityAlertModule,
    ActivityModule,
    PrismaModule,
    MailModule,
    EmailHistoryModule,
    InvitationsModule,
    CoachProfileModule,
    TestflightModule,
    AuthModule,
    UsersModule,
    AthletesModule,
    CyclesModule,
    SessionsModule,
    ExercisesModule,
    RoutinesModule,
    ExecutionModule,
    MaxesModule,
    TeamsModule,
    TeamEventsModule,
    TeamCyclesModule,
    TrackingModule,
    CoachBoardModule,
    EventsModule,
    ContactModule,
    NotificationsModule,
    AdminModule,
  ],
  controllers: [HealthController],
  // Límite de intentos en toda la API (docs/SEGURIDAD.md, S-01), con alertas
  // cuando una IP se bloquea seguido (docs/PLAN-Seguridad.md, 1E).
  providers: [{ provide: APP_GUARD, useClass: TestEnvironmentGuard }, { provide: APP_GUARD, useClass: AlertingThrottlerGuard }],
})
export class AppModule {}

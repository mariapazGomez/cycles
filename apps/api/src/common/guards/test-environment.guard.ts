import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { GUARDS_METADATA } from "@nestjs/common/constants";
import { ConfigService } from "@nestjs/config";
import { Reflector } from "@nestjs/core";
import { AthletesController } from "../../athletes/athletes.controller";
import { AuthController } from "../../auth/auth.controller";
import { HealthController } from "../../health/health.controller";
import { JwtAuthGuard } from "./jwt-auth.guard";

@Injectable()
export class TestEnvironmentGuard implements CanActivate {
  constructor(private readonly config: ConfigService, private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    if (this.config.get("CYCLES_ENV") !== "test") return true;
    const controller = context.getClass();
    const handler = context.getHandler();
    if (controller === HealthController) return handler === HealthController.prototype.check;
    if (controller === AuthController) {
      const { login, refresh, logout } = AuthController.prototype;
      return handler === login || handler === refresh || handler === logout;
    }
    if (handler === AthletesController.prototype.invite) return false;
    const guards = this.reflector.getAllAndMerge<unknown[]>(GUARDS_METADATA, [controller, handler]);
    return guards.includes(JwtAuthGuard);
  }
}

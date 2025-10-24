import { AbilityService } from "./ability/index.js";
import { AuthenticationService } from "./authentication/index.js";
import type { FastifyInstance } from "fastify";

export function registerServices(app: FastifyInstance): void {
  app.decorate("ability", new AbilityService());
  app.decorate("auth", new AuthenticationService());
}

declare module "fastify" {
  interface FastifyInstance {
    readonly ability: AbilityService;
    readonly auth: AuthenticationService;
  }
}

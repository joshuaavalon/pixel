import initAbilityConfigHandler from "./init-ability-config.js";
import type { FastifyInstance } from "fastify";

export function registerOnRouteHooks(app: FastifyInstance): void {
  app.addHook("onRoute", initAbilityConfigHandler);
}

import { registerPreValidationHooks } from "#hook/pre-validation";
import { registerOnRouteHooks } from "./on-route/index.js";
import type { FastifyInstance } from "fastify";

export function registerHooks(app: FastifyInstance): void {
  registerOnRouteHooks(app);
  registerPreValidationHooks(app);
}

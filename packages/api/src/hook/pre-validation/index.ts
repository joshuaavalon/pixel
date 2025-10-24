import validateAbilityHandler from "./validate-ability.js";
import type { FastifyInstance } from "fastify";

export function registerPreValidationHooks(app: FastifyInstance): void {
  app.addHook("preValidation", validateAbilityHandler);
}

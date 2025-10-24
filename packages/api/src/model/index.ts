import { inputSchemas } from "./input/index.js";
import { outputSchemas } from "./output/index.js";
import type { FastifyInstance } from "fastify";

export function addSchemas(app: FastifyInstance): void {
  // For swagger
  app.addSchema(inputSchemas);
  app.addSchema(outputSchemas);
}

import { registerInitRoutes } from "./init/index.js";
import type { FastifyInstance } from "fastify";

const subpath = "/app";

export function registerAppRoutes(app: FastifyInstance, prefix: string): void {
  const path = prefix + subpath;
  registerInitRoutes(app, path);
}

import { registerBasicRoutes } from "./basic/index.js";
import { registerDeleteRoute } from "./delete.js";
import type { FastifyInstance } from "fastify";

const subpath = "/auth";

export function registerAuthRoutes(app: FastifyInstance, prefix: string): void {
  const path = prefix + subpath;
  registerDeleteRoute(app, prefix);
  registerBasicRoutes(app, path);
}

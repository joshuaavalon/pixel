import { registerDeleteRoute } from "./delete.js";
import { registerGetRoute } from "./get.js";
import { registerPutRoute } from "./put.js";
import type { FastifyInstance } from "fastify";

const subpath = "/:id";

export function registerIdRoutes(app: FastifyInstance, prefix: string): void {
  const path = prefix + subpath;
  registerGetRoute(app, path);
  registerPutRoute(app, path);
  registerDeleteRoute(app, path);
}

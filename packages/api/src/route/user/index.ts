import { registerGetRoute } from "./get.js";
import { registerIdRoutes } from "./id/index.js";
import { registerPostRoute } from "./post.js";
import type { FastifyInstance } from "fastify";

const subpath = "/user";

export function registerUserRoutes(app: FastifyInstance, prefix: string): void {
  const path = prefix + subpath;
  registerGetRoute(app, path);
  registerPostRoute(app, path);
  registerIdRoutes(app, path);
}

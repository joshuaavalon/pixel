import { registerPostRoute } from "./post.js";
import type { FastifyInstance } from "fastify";

const subpath = "/search";

export function registerSearchRoutes(app: FastifyInstance, prefix: string): void {
  const path = prefix + subpath;
  registerPostRoute(app, path);
}

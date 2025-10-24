import { registerPostRoute } from "./post.js";
import type { FastifyInstance } from "fastify";

const subpath = "/basic";

export function registerBasicRoutes(app: FastifyInstance, prefix: string): void {
  const path = prefix + subpath;
  registerPostRoute(app, path);
}

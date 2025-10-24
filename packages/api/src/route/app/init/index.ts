import { registerPostRoute } from "./post.js";
import type { FastifyInstance } from "fastify";

const subpath = "/init";

export function registerInitRoutes(app: FastifyInstance, prefix: string): void {
  const path = prefix + subpath;
  registerPostRoute(app, path);
}

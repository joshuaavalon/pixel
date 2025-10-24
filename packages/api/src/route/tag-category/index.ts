import { registerGetRoute } from "./get.js";
import { registerIdRoutes } from "./id/index.js";
import { registerPostRoute } from "./post.js";
import { registerSearchRoutes } from "./search/index.js";
import type { FastifyInstance } from "fastify";

const subpath = "/tag-category";

export function registerTagCategoryRoutes(app: FastifyInstance, prefix: string): void {
  const path = prefix + subpath;
  registerGetRoute(app, path);
  registerPostRoute(app, path);
  registerIdRoutes(app, path);
  registerSearchRoutes(app, path);
}

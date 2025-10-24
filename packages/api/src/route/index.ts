import { registerAppRoutes } from "./app/index.js";
import { registerAuthRoutes } from "./auth/index.js";
import { registerTagCategoryRoutes } from "./tag-category/index.js";
import { registerUserRoutes } from "./user/index.js";
import type { FastifyInstance } from "fastify";

const prefix = "/api";

export function registerRoutes(app: FastifyInstance): void {
  registerAppRoutes(app, prefix);
  registerAuthRoutes(app, prefix);
  registerUserRoutes(app, prefix);
  registerTagCategoryRoutes(app, prefix);
}

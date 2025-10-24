import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import staticPlugin from "@fastify/static";
import type { FastifyInstance } from "fastify";


export async function registerRedoc(app: FastifyInstance): Promise<void> {
  await app.register(staticPlugin, {
    immutable: true,
    // logLevel: "silent",
    maxAge: "30d",
    prefix: "/api",
    root: [
      resolve(join(import.meta.dirname, "..", "public")),
      resolve(dirname(fileURLToPath(import.meta.resolve("redoc"))))
    ],
    serve: false
  });
  app.get(
    "/api/swagger.json",
    { schema: { hide: true } },
    async function (_req, res) {
      await res
        .header("Content-Disposition", "filename=swagger.json")
        .send(this.swagger());
    }
  );
  app.get(
    "/api/swagger.yaml",
    { schema: { hide: true } },
    async function (_req, res) {
      await res.type("application/yaml")
        .header("Content-Disposition", "filename=swagger.yaml")
        .send(this.swagger({ yaml: true }));
    }
  );
  app.get(
    "/api",
    { schema: { hide: true } },
    async (_req, res) => {
      await res.sendFile("redoc.html");
    }
  );
  app.get(
    "/api/redoc.standalone.js",
    { schema: { hide: true } },
    async (_req, res) => {
      await res.sendFile("redoc.standalone.js");
    }
  );
}

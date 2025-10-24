import { PrismaBetterSQLite3 } from "@prisma/adapter-better-sqlite3";
import fp from "fastify-plugin";
import { errorFormatter } from "./error-formatter.js";
import { PrismaClient } from "./prisma/client.js";

export type DatabasePluginOptions = {
  /**
   * Database connection string.
   * @defaultValue `url` in generated client.
   */
  url?: string;
};

export default fp<DatabasePluginOptions>(
  async (app, opts) => {
    const { url } = opts;
    const adapter = new PrismaBetterSQLite3({ url });
    const db = new PrismaClient({
      adapter,
      log: [
        { emit: "event", level: "query" },
        { emit: "event", level: "info" },
        { emit: "event", level: "warn" },
        { emit: "event", level: "error" }
      ]
    });

    // db.$on("query", event => {
    //   const { duration, params, query, target } = event;
    //   app.log.debug({ duration, params, target }, query);
    // });

    // db.$on("info", event => {
    //   const { message, target } = event;
    //   app.log.info({ target }, message);
    // });

    // db.$on("warn", event => {
    //   const { message, target } = event;
    //   app.log.warn({ target }, message);
    // });

    // db.$on("error", event => {
    //   const { message, target } = event;
    //   app.log.error({ target }, message);
    // });

    app.decorate("db", db);
    app.addHook("onClose", async app => {
      await app.db.$disconnect();
    });
    app.addErrorFormatter(errorFormatter);
  },
  {
    dependencies: ["@pixel/plugin-error"],
    fastify: "5.x",
    name: "@pixel/plugin-database"
  }
);

declare module "fastify" {
  interface FastifyInstance {
    readonly db: PrismaClient;
  }
}

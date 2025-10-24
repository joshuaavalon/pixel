import sessionPlugin from "@fastify/secure-session";
import databasePlugin from "@pixel/plugin-database";
import errorPlugin from "@pixel/plugin-error";
import passwordPlugin from "@pixel/plugin-password";
import schemaPlugin from "@pixel/plugin-schema";
import swaggerPlugin from "@pixel/plugin-swagger";
import fastify from "fastify";
import { Duration } from "luxon";
import { registerFunctions } from "#function";
import { registerHooks } from "#hook";
import { addSchemas } from "#model";
import { registerRoutes } from "#route";
import { registerServices } from "#service";
import { sessionExpiry } from "#service/authentication";
import { configureLogger } from "./logger.js";
import { genReqId, parseQueryString } from "./request.js";
import type {} from "@fastify/swagger";
import type { FastifyInstance } from "fastify";

import type { UserConfig } from "#config";


export async function createApp(cfg: UserConfig): Promise<FastifyInstance> {
  const app = await fastify({
    disableRequestLogging: true,
    genReqId,
    logger: configureLogger(cfg),
    pluginTimeout: 120000,
    routerOptions: { querystringParser: parseQueryString },
    trustProxy: cfg.network.trustProxy
  });
  app.addHook("onRequest", async req => {
    req.log.info({ req }, "Incoming request");
  });
  await app.register(errorPlugin);
  await app.register(schemaPlugin);
  await app.register(databasePlugin, cfg.database);
  await app.register(passwordPlugin);
  const sessionDuration = Duration.fromObject(sessionExpiry);
  await app.register(sessionPlugin, [{
    cookie: {
      httpOnly: true,
      maxAge: sessionDuration.as("seconds"),
      path: "/",
      sameSite: "strict",
      secure: "auto"
    },
    expiry: sessionDuration.as("seconds"),
    salt: cfg.session.salt,
    secret: cfg.session.secret,
    sessionName: "session"
  }]);
  await app.register(swaggerPlugin);
  addSchemas(app);
  registerHooks(app);
  registerServices(app);
  registerFunctions(app);
  registerRoutes(app);
  return app;
}

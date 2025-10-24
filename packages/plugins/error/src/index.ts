import fp from "fastify-plugin";
import httpErrors from "http-errors";
import statuses from "statuses";
import { fastifyErrorFormatter, httpErrorFormatter } from "./formatter/index.js";
import { ErrorHandler, ErrorSchemaHandler } from "./handler/index.js";
import { onRoute } from "./hook/index.js";
import { createHttpErrorSchema, emptyJsonBodyErrorSchema, invalidMediaTypeErrorSchema } from "./schema/index.js";

const errorHandlerSymbol = Symbol("ErrorHandler");
const errorSchemaHandlerSymbol = Symbol("ErrorSchemaHandler");

export type ErrorPluginOptions = {
  disableGlobalErrorSchemas?: boolean;
  httpErrorSchemas?: number[];
};

export default fp<ErrorPluginOptions>(
  async (app, opts) => {
    const {
      disableGlobalErrorSchemas = false,
      httpErrorSchemas = [400, 401, 403, 500]
    } = opts;
    const errorHandler = new ErrorHandler();
    app.addHook("onRoute", onRoute);
    app.decorate(errorHandlerSymbol, {
      getter() {
        return errorHandler;
      }
    });
    const errorSchemaHandler = new ErrorSchemaHandler();
    app.decorate(errorSchemaHandlerSymbol, {
      getter() {
        return errorSchemaHandler;
      }
    });
    app.setErrorHandler(function (error, req, res) {
      return this[errorHandlerSymbol].handle(error, req, res);
    });
    app.setNotFoundHandler(function (req, res) {
      return this[errorHandlerSymbol].handle(httpErrors.NotFound(), req, res);
    });
    app.decorate("addErrorFormatter", function (formatter) {
      this[errorHandlerSymbol].addFormatter(formatter);
    });
    app.decorate("addErrorSchema", function (status, schema) {
      if (!disableGlobalErrorSchemas) {
        this[errorSchemaHandlerSymbol].addSchema(status, schema);
      }
    });
    app.decorate("getErrorSchemas", function () {
      return disableGlobalErrorSchemas ? {} : this[errorSchemaHandlerSymbol].getSchemas();
    });
    app.addErrorFormatter(fastifyErrorFormatter);
    app.addErrorFormatter(httpErrorFormatter);
    app.addErrorSchema(415, emptyJsonBodyErrorSchema);
    app.addErrorSchema(415, invalidMediaTypeErrorSchema);
    for (const status of statuses.codes) {
      const schema = createHttpErrorSchema(status);
      if (!schema || !httpErrorSchemas.includes(status)) {
        continue;
      }
      app.addErrorSchema(status, schema);
    }
  },
  {
    dependencies: [],
    fastify: "5.x",
    name: "@pixel/plugin-error"
  }
);

export type { ErrorFormatter } from "./formatter/index.js";

declare module "fastify" {
  interface FastifyInstance {
    addErrorFormatter: ErrorHandler["addFormatter"];
    addErrorSchema: ErrorSchemaHandler["addSchema"];
    readonly [errorHandlerSymbol]: ErrorHandler;
    readonly [errorSchemaHandlerSymbol]: ErrorSchemaHandler;
    getErrorSchemas: ErrorSchemaHandler["getSchemas"];
  }

  interface RouteOptions extends ErrorPluginRouteOptions {
  }

  interface RouteShorthandOptions extends ErrorPluginRouteOptions {
  }

  interface FastifyContextConfig extends ErrorPluginRouteOptions {
  }

  interface ErrorPluginRouteOptions {
    globalErrorSchemas?: "disable" | "merge" | "overwrite";
  }
}

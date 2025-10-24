import swaggerPlugin from "@fastify/swagger";
import fp from "fastify-plugin";
import { registerRedoc } from "./redoc.js";

const defaultDescription = `
Swagger for API
`;

export type SwaggerPluginOptions = {
  description?: string;
  title?: string;
  version?: string;
};
// TODO: Migrate ref type for OpenApi
// https://github.com/tinchoz49/fastify-typebox-module/tree/main
// https://github.com/fastify/fastify-swagger/pull/888
export default fp<SwaggerPluginOptions>(
  async (app, opts) => {
    const {
      description = defaultDescription,
      title = "Pixel API",
      version = "1.0.0"
    } = opts;
    await app.register(swaggerPlugin, {
      openapi: {
        info: { description, title, version },
        openapi: "3.0.0"
      }
    });
    await registerRedoc(app);
  },
  {
    dependencies: [],
    fastify: "5.x",
    name: "@pixel/plugin-swagger"
  }
);

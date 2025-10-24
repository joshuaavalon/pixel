import swaggerPlugin from "@fastify/swagger";
import fp from "fastify-plugin";
import { registerRedoc } from "./redoc.js";
// import scalarPlugin from "@scalar/fastify-api-reference";


const defaultDescription = `
Swagger for API
`;

export type SwaggerPluginOptions = {
  // /**
  //  * Open all tags in scalar instead of relevant tag.
  //  * @defaultValue true
  //  */
  // defaultOpenAllTags?: boolean;
  description?: string;
  // routePrefix?: `/${string}`;
  title?: string;
  version?: string;
};
// TODO: Migrate ref type for OpenApi
// https://github.com/tinchoz49/fastify-typebox-module/tree/main
// https://github.com/fastify/fastify-swagger/pull/888
export default fp<SwaggerPluginOptions>(
  async (app, opts) => {
    const {
      // defaultOpenAllTags = true,
      description = defaultDescription,
      // routePrefix = "/api",
      title = "Pixel API",
      version = "1.0.0"
    } = opts;
    await app.register(swaggerPlugin, {
      openapi: {
        // components: {
        //   schemas: {
        //     TestModel: {
        //       properties: { name: { type: "null" } },
        //       required: ["name"],
        //       type: "object"
        //     }
        //   }
        // },
        info: { description, title, version },
        openapi: "3.0.0"
      }
    });
    await registerRedoc(app);

    /**
     * Recursive type not working
     */
    // await app.register(scalarPlugin, {
    //   configuration: {
    //     defaultOpenAllTags,
    //     metaData: { title }
    //   },
    //   routePrefix
    // });
  },
  {
    dependencies: [],
    fastify: "5.x",
    name: "@pixel/plugin-swagger"
  }
);

import fp from "fastify-plugin";
import { schemaErrorFormatter, validationErrorFormatter } from "./formatter/index.js";
import { invalidValueErrorSchema } from "./schema/index.js";
import { serializerCompilerFactory } from "./serializer-compiler.js";
import { validatorCompilerFactory } from "./validator-compiler.js";
import type { StaticDecode, TSchema } from "typebox";

export type SchemaPluginOptions = {
  references?: TSchema[] | undefined;

  /**
   * Use `default` in schema.
   *
   * Default to `true`.
   */
  useDefault?: boolean;
};


export default fp<SchemaPluginOptions>(
  async (app, opts) => {
    const { references = [], useDefault = true } = opts;
    app.setValidatorCompiler(validatorCompilerFactory({ app, references, useDefault }));
    app.setSerializerCompiler(serializerCompilerFactory({ app, references, useDefault }));
    app.setSchemaErrorFormatter(schemaErrorFormatter);
    app.addErrorFormatter(validationErrorFormatter);
    app.addErrorSchema(422, invalidValueErrorSchema);
  },
  {
    dependencies: ["@pixel/plugin-error"],
    fastify: "5.x",
    name: "@pixel/plugin-schema"
  }
);

declare module "fastify" {
  interface FastifyTypeProviderDefault {
    serializer: this["schema"] extends TSchema ? StaticDecode<this["schema"]> : unknown;
    validator: this["schema"] extends TSchema ? StaticDecode<this["schema"]> : unknown;
  }
}

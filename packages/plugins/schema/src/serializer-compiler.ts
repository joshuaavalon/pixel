import { Compile } from "typebox/compile";
import { Clone } from "typebox/value";
import { ValidationError } from "./formatter/index.js";
import type { FastifyInstance } from "fastify";
import type { FastifySerializerCompiler } from "fastify/types/schema.js";
import type { TProperties, TSchema } from "typebox";

export interface SerializerCompilerFactoryOptions {
  app: FastifyInstance;
  references: TSchema[];
  useDefault: boolean;
}

export function serializerCompilerFactory(opts: SerializerCompilerFactoryOptions): FastifySerializerCompiler<TSchema> {
  const { app, references, useDefault } = opts;
  return function serializerCompiler(route) {
    const { schema } = route;
    const ctx = references.reduce<TProperties>((pre, cur, i) => ({ ...pre, [i]: cur }), {});
    const compiledSchema = Compile(ctx, schema);
    return input => {
      const cleaned = compiledSchema.Clean(Clone(input));
      const encoded = compiledSchema.Encode(cleaned);
      const value = useDefault ? compiledSchema.Default(encoded) : encoded;
      app.log.debug({ input, schema, useDefault, value }, "Serialize response");
      if (!compiledSchema.Check(value)) {
        const errors = [...compiledSchema.Errors(encoded)];
        const err = ValidationError.typebox(errors);
        app.log.error({ err }, "Cannot serialize response to match response schema");
        throw err;
      }
      return JSON.stringify(value);
    };
  };
}

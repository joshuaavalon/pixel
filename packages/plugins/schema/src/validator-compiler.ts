import { Compile } from "typebox/compile";
import { ValidationError } from "./formatter/index.js";
import type { FastifyInstance, FastifySchemaCompiler } from "fastify";
import type { TProperties, TSchema } from "typebox";


export interface ValidatorCompilerFactoryOptions {
  app: FastifyInstance;
  references: TSchema[];
  useDefault: boolean;
}

export function validatorCompilerFactory(opts: ValidatorCompilerFactoryOptions): FastifySchemaCompiler<TSchema> {
  const { app, references, useDefault } = opts;
  return function validatorCompiler(route) {
    const { schema } = route;
    const ctx = references.reduce<TProperties>((pre, cur, i) => ({ ...pre, [i]: cur }), {});
    const compiledSchema = Compile(ctx, schema);
    return input => {
      const value = useDefault ? compiledSchema.Default(input) : input;
      app.log.debug({ input, schema, useDefault, value }, "Validate request");
      try {
        if (!compiledSchema.Check(value)) {
          throw new Error("Invalid values");
        }
        return { value: compiledSchema.Decode(value) };
      } catch (_e) {
        const errors = [...compiledSchema.Errors(value)];
        return { error: ValidationError.typebox(errors) };
      }
    };
  };
}

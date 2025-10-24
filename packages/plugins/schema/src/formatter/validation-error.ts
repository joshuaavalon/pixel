import { Type } from "typebox";
import { Value } from "typebox/value";
import type { Static } from "typebox";
import type { TLocalizedValidationError } from "typebox/error";

export const validationFieldErrorSchema = Type.Object({
  message: Type.String(),
  path: Type.String(),
  value: Type.Optional(Type.Unknown())
});

export type ValidationFieldError = Static<typeof validationFieldErrorSchema>;


export class ValidationError extends Error {
  public readonly fieldErrors: ValidationFieldError[];

  public constructor(errors: ValidationFieldError[], message = "Value(s) do not match schema") {
    const fieldErrors = errors.map(v => {
      const newValue = Value.Clean(validationFieldErrorSchema, { ...v });
      Value.Assert(validationFieldErrorSchema, newValue);
      return newValue;
    });
    super(message);
    this.fieldErrors = fieldErrors;
  }

  public static id(): ValidationError {
    return new ValidationError([{ message: "ID does not exist", path: "/id" }]);
  }

  public static version(): ValidationError {
    return new ValidationError([
      { message: "ID may not exist", path: "/id" },
      { message: "version may not match", path: "/version" }
    ]);
  }

  public static typebox(errors: TLocalizedValidationError[], message?: string): ValidationError {
    return new ValidationError([...errors].map(f => ({ message: f.message, path: f.schemaPath })), message);
  }
}

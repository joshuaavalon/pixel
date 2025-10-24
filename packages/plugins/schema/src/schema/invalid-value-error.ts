import { Type } from "typebox";
import type { Static } from "typebox";

export const invalidValueErrorSchema = Type.Object({
  code: Type.Literal("InvalidValue"),
  data: Type.Object({
    fieldErrors: Type.Array(Type.Object({
      message: Type.String({ examples: ["Expected string"] }),
      path: Type.String({ examples: ["/foo"] }),
      value: Type.Optional(Type.Unknown())
    })),
    message: Type.String({ examples: ["Value(s) does not match JSON schema."] })
  }),
  success: Type.Literal(false)
}, {
  additionalProperties: false,
  description: "Invalid Value",
  title: "Invalid Value"
});

export type InvalidValueError = Static<typeof invalidValueErrorSchema>;

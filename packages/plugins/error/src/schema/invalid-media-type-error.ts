import { Type } from "typebox";
import type { Static } from "typebox";

export const invalidMediaTypeErrorSchema = Type.Object({
  code: Type.Literal("InvalidMediaType"),
  data: Type.Object({ message: Type.String() }),
  success: Type.Literal(false)
}, {
  additionalProperties: false,
  description: "Invalid Media Type",
  title: "Invalid Media Type"
});

export type InvalidMediaTypeError = Static<typeof invalidMediaTypeErrorSchema>;

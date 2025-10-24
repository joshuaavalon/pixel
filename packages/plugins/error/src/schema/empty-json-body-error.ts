import { Type } from "typebox";
import type { Static } from "typebox";

export const emptyJsonBodyErrorSchema = Type.Object({
  code: Type.Literal("EmptyJsonBody"),
  data: Type.Object({ message: Type.String() }),
  success: Type.Literal(false)
}, {
  additionalProperties: false,
  description: "Empty Json Body",
  title: "Empty Json Body"
});

export type EmptyJsonBodyError = Static<typeof emptyJsonBodyErrorSchema>;

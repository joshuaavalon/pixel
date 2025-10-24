import { Type } from "typebox";
import { hexColorSchema, prioritySchema } from "#model/base";

export const id = "tagCategoryUpdateInput";

export const schema = Type.Object({
  color: Type.Optional(hexColorSchema),
  name: Type.Optional(Type.String({ minLength: 1 })),
  priority: Type.Optional(prioritySchema)
}, {
  additionalProperties: false,
  title: "Tag Category Update Input"
});

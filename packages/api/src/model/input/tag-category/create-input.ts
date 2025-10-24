import { Type } from "typebox";
import { hexColorSchema, prioritySchema } from "#model/base";

export const id = "tagCategoryCreateInput";

export const schema = Type.Object({
  color: hexColorSchema,
  name: Type.String({ minLength: 1 }),
  priority: prioritySchema
}, {
  additionalProperties: false,
  title: "Tag Category Create Input"
});

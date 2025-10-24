import { Type } from "typebox";
import { idSchema } from "#model/base";

export const id = "tagCreateInput";

export const schema = Type.Object({
  categoryId: idSchema,
  name: Type.String({ minLength: 1 })
}, {
  additionalProperties: false,
  title: "Tag Create Input"
});

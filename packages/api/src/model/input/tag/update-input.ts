import { Type } from "typebox";
import { idSchema } from "#model/base";

export const id = "tagUpdateInput";

export const schema = Type.Object({
  categoryId: Type.Optional(idSchema),
  name: Type.Optional(Type.String({ minLength: 1 }))
}, {
  additionalProperties: false,
  title: "Tag Update Input"
});

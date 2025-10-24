import { Type } from "typebox";
import { dateTimeSchema, idSchema } from "#model/base";

export const id = "tag";

export const schema = Type.Object({
  categoryId: idSchema,
  createdAt: dateTimeSchema,
  id: idSchema,
  name: Type.String({ minLength: 1 }),
  updatedAt: dateTimeSchema
}, { title: "Tag" });

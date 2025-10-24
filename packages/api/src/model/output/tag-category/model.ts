import { Type } from "typebox";
import { dateTimeSchema, hexColorSchema, idSchema, prioritySchema } from "#model/base";

export const id = "tagCategory";

export const schema = Type.Object({
  color: hexColorSchema,
  createdAt: dateTimeSchema,
  id: idSchema,
  name: Type.String({ minLength: 1 }),
  priority: prioritySchema,
  updatedAt: dateTimeSchema
}, { title: "Tag Category" });

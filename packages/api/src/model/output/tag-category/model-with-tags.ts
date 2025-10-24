import { Type } from "typebox";
import { dateTimeSchema, hexColorSchema, idSchema, prioritySchema } from "#model/base";
import { id as tagId } from "../tag/model.js";

export const id = "tagCategoryWithTags";

export const schema = Type.Object({
  color: hexColorSchema,
  createdAt: dateTimeSchema,
  id: idSchema,
  name: Type.String({ minLength: 1 }),
  priority: prioritySchema,
  tags: Type.Array(Type.Ref(tagId)),
  updatedAt: dateTimeSchema
}, { title: "Tag Category with tags" });

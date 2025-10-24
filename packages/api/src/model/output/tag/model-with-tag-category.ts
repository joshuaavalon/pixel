import { Type } from "typebox";
import { dateTimeSchema, idSchema } from "#model/base";
import { model as tagCategoryModel } from "../tag-category/index.js";

export const id = "tagWithTagCategory";

export const schema = Type.Object({
  category: Type.Ref(tagCategoryModel.id),
  categoryId: idSchema,
  createdAt: dateTimeSchema,
  id: idSchema,
  name: Type.String({ minLength: 1 }),
  updatedAt: dateTimeSchema
}, { title: "Tag with Category" });

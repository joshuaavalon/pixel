import { Type } from "typebox";
import { id as sortOrderId } from "../sort-order.js";
import { id as tagCategoryOrderById } from "../tag-category/order-by.js";

export const id = "tagOrderBy";

export const schema = Type.Object({
  category: Type.Optional(Type.Ref(tagCategoryOrderById)),
  createdAt: Type.Optional(Type.Ref(sortOrderId)),
  id: Type.Optional(Type.Ref(sortOrderId)),
  name: Type.Optional(Type.Ref(sortOrderId)),
  updatedAt: Type.Optional(Type.Ref(sortOrderId))
}, {
  additionalProperties: false,
  title: "Tag Order By"
});

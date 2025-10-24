import { Type } from "typebox";
import { id as orderByCountId } from "../order-by-count.js";
import { id as sortOrderId } from "../sort-order.js";

export const id = "tagCategoryOrderBy";

export const schema = Type.Object({
  color: Type.Optional(Type.Ref(sortOrderId)),
  createdAt: Type.Optional(Type.Ref(sortOrderId)),
  id: Type.Optional(Type.Ref(sortOrderId)),
  name: Type.Optional(Type.Ref(sortOrderId)),
  priority: Type.Optional(Type.Ref(sortOrderId)),
  tags: Type.Optional(Type.Ref(orderByCountId)),
  updatedAt: Type.Optional(Type.Ref(sortOrderId))
}, {
  additionalProperties: false,
  title: "Tag Category Order By"
});

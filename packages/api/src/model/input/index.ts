import { Type } from "typebox";
import * as auth from "./auth/index.js";
import * as filter from "./filter/index.js";
import * as idParam from "./id-param.js";
import * as orderByCount from "./order-by-count.js";
import * as sortOrder from "./sort-order.js";
import * as tagCategory from "./tag-category/index.js";
import * as tag from "./tag/index.js";
import * as user from "./user/index.js";

export * from "./id-param.js";
export * from "./list-query-param.js";

export const inputSchemas = Type.Module({
  [auth.basicInput.id]: auth.basicInput.schema,
  [filter.id.id]: filter.id.schema,
  [filter.string.id]: filter.string.schema,
  [idParam.id]: idParam.schema,
  [orderByCount.id]: orderByCount.schema,
  [sortOrder.id]: sortOrder.schema,
  [tag.createInput.id]: tag.createInput.schema,
  [tag.orderBy.id]: tag.orderBy.schema,
  [tag.updateInput.id]: tag.updateInput.schema,
  [tag.where.id]: tag.where.schema,
  [tagCategory.createInput.id]: tagCategory.createInput.schema,
  [tagCategory.orderBy.id]: tagCategory.orderBy.schema,
  [tagCategory.updateInput.id]: tagCategory.updateInput.schema,
  [tagCategory.where.id]: tagCategory.where.schema,
  [user.createInput.id]: user.createInput.schema,
  [user.orderBy.id]: user.orderBy.schema,
  [user.updateInput.id]: user.updateInput.schema,
  [user.where.id]: user.where.schema
}, { $id: "inputs" });

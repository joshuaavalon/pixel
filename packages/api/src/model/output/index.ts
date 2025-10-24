import { Type } from "typebox";
import * as tagCategory from "./tag-category/index.js";
import * as tag from "./tag/index.js";
import * as userToken from "./user-token/index.js";
import * as user from "./user/index.js";

export const outputSchemas = Type.Module({
  [tag.model.id]: tag.model.schema,
  [tag.modelWithTagCategory.id]: tag.modelWithTagCategory.schema,
  [tagCategory.model.id]: tagCategory.model.schema,
  [tagCategory.modelWithTags.id]: tagCategory.modelWithTags.schema,
  [user.detailModel.id]: user.detailModel.schema,
  [user.model.id]: user.model.schema,
  [userToken.detailModel.id]: userToken.detailModel.schema,
  [userToken.model.id]: userToken.model.schema
}, { $id: "outputs" });

export * from "./error-response.js";
export * from "./list-metadata.js";
export * from "./success-nullable-response.js";
export * from "./success-response.js";

import { Type } from "typebox";
import { dateTimeSchema, idSchema } from "#model/base";

export const id = "userDetail";

export const schema = Type.Object({
  createdAt: dateTimeSchema,
  displayName: Type.String({ minLength: 1 }),
  email: Type.String({ minLength: 1 }),
  id: idSchema,
  loginName: Type.String({ minLength: 1 }),
  role: Type.String({ minLength: 1 }),
  updatedAt: dateTimeSchema
}, { title: "User Detail" });

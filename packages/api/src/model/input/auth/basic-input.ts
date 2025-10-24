import { Type } from "typebox";
import { loginNameSchema } from "#model/base";

export const id = "authenticationBasicInput";

export const schema = Type.Object({
  loginName: loginNameSchema,
  password: Type.String({
    maxLength: 128,
    minLength: 12,
    title: "Password"
  })
}, {
  additionalProperties: false,
  title: "Authentication Basic Input"
});

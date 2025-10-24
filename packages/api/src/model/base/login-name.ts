import { Type } from "typebox";
import Format from "typebox/format";


Format.Set("loginName", value => /\w+/u.test(value));

export const loginNameSchema = Type.String({
  example: "loginName",
  format: "loginName"
});

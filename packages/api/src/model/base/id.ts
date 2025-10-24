import { Type } from "typebox";
import Format from "typebox/format";

Format.Set("uuid", v => /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/iu.test(v));

export const idSchema = Type.String({ example: "00000000-0000-0000-0000-000000000000", format: "uuid" });

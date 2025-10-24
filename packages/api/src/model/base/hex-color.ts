import { Type } from "typebox";
import Format from "typebox/format";

Format.Set("hex-color", v => /^#(?:[0-9a-fA-F]{3}){1,2}$/iu.test(v));

export const hexColorSchema = Type.String({ example: "#000000", format: "hex-color" });

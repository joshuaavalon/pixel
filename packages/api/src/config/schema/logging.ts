import { Type } from "typebox";


const level = Type.Union(
  [
    Type.Literal("trace"),
    Type.Literal("debug"),
    Type.Literal("info"),
    Type.Literal("warn"),
    Type.Literal("error"),
    Type.Literal("fatal"),
    Type.Literal("silent")
  ],
  { title: "Log Level" }
);

const format = Type.Union(
  [
    Type.Literal("pretty"),
    Type.Literal("json")
  ],
  { title: "Log format" }
);

export const logging = Type.Object({
  format,
  level
}, {
  additionalProperties: false,
  description: "All logging related configuration",
  title: "Logging Configuration"
});

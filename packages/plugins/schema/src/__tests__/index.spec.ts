import { describe } from "node:test";
import testFormatter from "../formatter/__tests__/index.js";
import testSerializerCompiler from "./serializer-compiler.js";
import testValidatorCompiler from "./validator-compiler.js";

describe("@pixel/plugin-schema", function () {
  testSerializerCompiler();
  testValidatorCompiler();
  testFormatter();
});

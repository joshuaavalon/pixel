import { describe } from "node:test";
import testFormatter from "../formatter/__tests__/index.js";
import testHook from "../hook/__tests__/index.js";

describe("@pixel/plugin-error", () => {
  testFormatter();
  testHook();
});

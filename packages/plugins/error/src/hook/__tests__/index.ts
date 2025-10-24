import { describe } from "node:test";
import testOnRoute from "./on-route.js";

export default function test(): void {
  describe("hook", function () {
    testOnRoute();
  });
}

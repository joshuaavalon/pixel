import { describe } from "node:test";
import testValidationErrorFormatter from "./validation-error-formatter.js";

export default function test(): void {
  describe("formatter", function () {
    testValidationErrorFormatter();
  });
}

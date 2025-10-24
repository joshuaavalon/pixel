import { describe } from "node:test";
import testFastifyErrorFormatter from "./fastify-error-formatter.js";
import testHttpErrorFormatter from "./http-error-formatter.js";


export default function test(): void {
  describe("formatter", function () {
    testFastifyErrorFormatter();
    testHttpErrorFormatter();
  });
}

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PasswordService } from "../service.js";

export default function test(): void {
  describe("PasswordService", function () {
    it("should hash and verify correct password", async function () {
      const password = "password";
      const handler = new PasswordService();
      const hash = await handler.hash(password);
      const verifiedResult = await handler.verify(hash, password);
      assert.equal(verifiedResult, true);
    });

    it("should hash and verify incorrect password", async function () {
      const password = "password";
      const handler = new PasswordService();
      const hash = await handler.hash(password);
      const verifiedResult = await handler.verify(hash, `${password}1`);
      assert.equal(verifiedResult, false);
    });
  });
}

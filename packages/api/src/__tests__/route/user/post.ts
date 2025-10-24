import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { normalUser } from "#test/constant";
import type { FastifyInstance } from "fastify";

export default function test(app: FastifyInstance): void {
  describe("POST /api/user", function () {
    it("should able to create user", async function () {
      const payload = {
        displayName: normalUser.displayName,
        email: normalUser.email,
        loginName: normalUser.loginName,
        password: normalUser.password
      };
      const res = await app.inject({
        method: "post",
        path: "/api/user",
        payload
      });
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(json.data.displayName, payload.displayName);
      assert.equal(json.data.role, "user");
      assert.equal(json.data.loginName, payload.loginName);
      assert.equal(json.data.email, payload.email);
      assert.ok(json.data.createdAt);
      assert.ok(json.data.updatedAt);
      assert.ok(!json.data.password);
      assert.ok(!json.data.passwordHash);
    });

    it("should not able to create user with same loginName", async function () {
      const payload = {
        displayName: normalUser.displayName,
        email: normalUser.email,
        loginName: normalUser.loginName,
        password: normalUser.password
      };
      const res = await app.inject({
        method: "post",
        path: "/api/user",
        payload
      });
      const json = await res.json();
      assert.equal(res.statusCode, 422);
      assert.equal(json.success, false);
      assert.equal(json.code, "InvalidValue");
      assert.ok(json.data.message);
    });
  });
}

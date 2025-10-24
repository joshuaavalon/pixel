import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { adminUser } from "#test/constant";
import type { FastifyInstance } from "fastify";

export default function test(app: FastifyInstance): void {
  describe("POST /api/app/init", function () {
    it("should able to initialize", async function () {
      const payload = {
        displayName: adminUser.displayName,
        email: adminUser.email,
        loginName: adminUser.loginName,
        password: adminUser.password
      };
      const res = await app.inject({
        method: "post",
        path: "/api/app/init",
        payload
      });
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(json.data.displayName, payload.displayName);
      assert.equal(json.data.role, "admin");
      assert.equal(json.data.loginName, payload.loginName);
      assert.ok(json.data.createdAt);
      assert.ok(json.data.updatedAt);
      assert.ok(!json.data.email);
      assert.ok(!json.data.password);
      assert.ok(!json.data.passwordHash);
    });

    it("should not able to initialize more than once", async function () {
      const payload = {
        displayName: adminUser.displayName,
        email: adminUser.email,
        loginName: adminUser.loginName,
        password: adminUser.password
      };
      const res = await app.inject({
        method: "post",
        path: "/api/app/init",
        payload
      });
      const json = await res.json();
      assert.equal(res.statusCode, 400);
      assert.equal(json.success, false);
      assert.equal(json.code, "AlreadyInitialized");
      assert.ok(json.data.message);
    });
  });
}

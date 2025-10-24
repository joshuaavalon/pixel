import assert from "node:assert/strict";
import { describe, it } from "node:test";
import setCookie from "set-cookie-parser";
import { adminUser, cookie as cookieConstant } from "#test/constant";
import type { FastifyInstance } from "fastify";

export default function test(app: FastifyInstance): void {
  describe("POST /api/auth/basic", function () {
    it("should able to login", async function () {
      const payload = {
        loginName: adminUser.loginName,
        password: adminUser.password
      };
      const res = await app.inject({
        method: "post",
        path: "/api/auth/basic",
        payload
      });
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(json.data.user.displayName, adminUser.displayName);
      assert.equal(json.data.user.loginName, payload.loginName);
      assert.ok(json.data.user.createdAt);
      assert.ok(json.data.user.updatedAt);
      assert.ok(!json.data.user.email);
      assert.ok(!json.data.user.password);
      assert.ok(!json.data.user.passwordHash);
      const cookieHeader = res.headers["set-cookie"];
      assert.ok(cookieHeader);
      cookieConstant.admin = setCookie.parse(cookieHeader, { map: true });
    });

    it("should not able to login with invalid credentials", async function () {
      const payload = {
        loginName: `${adminUser.loginName}!`,
        password: adminUser.password
      };
      const res = await app.inject({
        method: "post",
        path: "/api/auth/basic",
        payload
      });
      const json = await res.json();
      assert.equal(res.statusCode, 400);
      assert.equal(json.success, false);
      assert.equal(json.code, "InvalidCredentials");
      assert.ok(json.data.message);
    });
  });
}

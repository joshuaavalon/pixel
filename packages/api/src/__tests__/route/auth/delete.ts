import assert from "node:assert/strict";
import { describe, it } from "node:test";
import cookie from "cookie";
import setCookie from "set-cookie-parser";
import { adminUser } from "#test/constant";
import type { FastifyInstance } from "fastify";

export default function test(app: FastifyInstance): void {
  describe("DELETE /api/auth", function () {
    it("should able to logout", async function () {
      const payload = {
        loginName: adminUser.loginName,
        password: adminUser.password
      };
      const loginRes = await app.inject({
        method: "post",
        path: "/api/auth/basic",
        payload
      });
      const cookieHeader = loginRes.headers["set-cookie"];
      assert.ok(cookieHeader);
      const cookies = setCookie.parse(cookieHeader);
      const res = await app.inject({
        headers: { cookie: cookies.map(c => cookie.serialize(c.name, c.value)) },
        method: "delete",
        path: "/api/auth"
      });
      const json = await res.json();
      assert.equal(json.success, true);
    });

    it("should able to logout without cookies", async function () {
      const payload = {
        loginName: adminUser.loginName,
        password: adminUser.password
      };
      const res = await app.inject({
        method: "delete",
        path: "/api/auth",
        payload
      });
      const json = await res.json();
      assert.equal(json.success, true);
    });
  });
}

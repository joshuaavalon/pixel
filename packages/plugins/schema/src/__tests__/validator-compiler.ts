import assert from "node:assert/strict";
import { before, describe, it } from "node:test";
import errorPlugin from "@pixel/plugin-error";
import schemaPlugin from "@pixel/plugin-schema";
import fastify from "fastify";
import { Type } from "typebox";
import type { FastifyInstance } from "fastify";

export default function test(): void {
  describe("validatorCompiler", function () {
    let app: FastifyInstance;

    before(async function () {
      app = await fastify();
      await app.register(errorPlugin);
      await app.register(schemaPlugin);

      app.post(
        "/validate-request",
        { schema: { body: Type.Object({ a: Type.String() }) } },
        async (_req, res) => {
          res.send({ success: true });
        }
      );
    });

    it("should accept valid payload", async function () {
      const res = await app.inject({
        method: "POST",
        path: "/validate-request",
        payload: { a: "" }
      });
      const json = await res.json();
      assert.equal(res.statusCode, 200);
      assert.equal(json.success, true);
    });

    it("should reject invalid payload", async function () {
      const res = await app.inject({
        method: "POST",
        path: "/validate-request",
        payload: { a: 1 }
      });
      const json = await res.json();
      assert.equal(res.statusCode, 422);
      assert.equal(json.success, false);
      assert.equal(json.code, "InvalidValue");
      assert.ok(json.data.message);
    });
  });
}

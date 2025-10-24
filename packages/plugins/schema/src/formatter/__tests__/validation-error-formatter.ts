import assert from "node:assert/strict";
import { before, describe, it } from "node:test";
import errorPlugin from "@pixel/plugin-error";
import schemaPlugin from "@pixel/plugin-schema";
import fastify from "fastify";
import { Type } from "typebox";
import type { FastifyInstance } from "fastify";

export default function test(): void {
  describe("validationErrorFormatter", function () {
    let app: FastifyInstance;

    before(async function () {
      app = await fastify();
      await app.register(errorPlugin);
      await app.register(schemaPlugin);

      app.post("/validate", {
        schema: {
          body: Type.Object({
            a: Type.String(),
            b: Type.String()
          })
        }
      }, async (_req, res) => {
        res.send({ success: true });
      });
    });

    it("should format ValidationError", async function () {
      const res = await app.inject({
        body: {
          a: "a",
          b: 1
        },
        headers: { "content-type": "application/json" },
        method: "POST",
        path: "/validate"
      });
      const json = await res.json();
      assert.equal(res.statusCode, 422);
      assert.equal(json.success, false);
      assert.equal(json.code, "InvalidValue");
      assert.ok(json.data.message);
    });
  });
}

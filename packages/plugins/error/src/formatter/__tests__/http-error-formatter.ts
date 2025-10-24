import assert from "node:assert/strict";
import { before, describe, it } from "node:test";
import errorPlugin from "@pixel/plugin-error";
import fastify from "fastify";
import createError from "http-errors";
import type { FastifyInstance } from "fastify";

export default function test(): void {
  describe("httpErrorFormatter", function () {
    let app: FastifyInstance;

    before(async function () {
      app = await fastify();
      await app.register(errorPlugin);

      app.get("/http-error-401", async () => {
        const err = createError(401);
        throw err;
      });

      app.get("/http-error-500", async () => {
        throw new Error("Unknown");
      });
    });

    it("should format HttpError 401", async function () {
      const res = await app.inject({
        method: "GET",
        path: "/http-error-401"
      });
      const json = await res.json();
      assert.equal(res.statusCode, 401);
      assert.equal(json.success, false);
      assert.equal(json.code, "Unauthorized");
      assert.ok(json.data.message);
    });

    it("should format HttpError 500", async function () {
      const res = await app.inject({
        method: "GET",
        path: "/http-error-500"
      });
      const json = await res.json();
      assert.equal(res.statusCode, 500);
      assert.equal(json.success, false);
      assert.equal(json.code, "InternalServerError");
      assert.ok(json.data.message);
    });
  });
}

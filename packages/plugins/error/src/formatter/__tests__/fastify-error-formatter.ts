import assert from "node:assert/strict";
import { before, describe, it } from "node:test";
import errorPlugin from "@pixel/plugin-error";
import fastify from "fastify";
import type { FastifyInstance } from "fastify";

export default function test(): void {
  describe("fastifyErrorFormatter", function () {
    let app: FastifyInstance;

    before(async function () {
      app = await fastify();
      await app.register(errorPlugin);

      app.post("/empty-json-body", async (_req, res) => {
        res.send({ success: true });
      });
      app.post("/invalid-media-type", async (_req, res) => {
        res.send({ success: true });
      });
    });

    it("should format FST_ERR_CTP_EMPTY_JSON_BODY", async function () {
      const res = await app.inject({
        body: "",
        headers: { "content-type": "application/json" },
        method: "POST",
        path: "/empty-json-body"
      });
      const json = await res.json();
      assert.equal(res.statusCode, 415);
      assert.equal(json.success, false);
      assert.equal(json.code, "EmptyJsonBody");
      assert.ok(json.data.message);
    });

    it("should format FST_ERR_CTP_INVALID_MEDIA_TYPE", async function () {
      const res = await app.inject({
        body: "",
        headers: { "content-type": "unknown" },
        method: "POST",
        path: "/invalid-media-type"
      });
      const json = await res.json();
      assert.equal(res.statusCode, 415);
      assert.equal(json.success, false);
      assert.equal(json.code, "InvalidMediaType");
      assert.ok(json.data.message);
    });
  });
}

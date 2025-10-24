import assert from "node:assert/strict";
import { before, describe, it } from "node:test";
import errorPlugin from "@pixel/plugin-error";
import schemaPlugin from "@pixel/plugin-schema";
import fastify from "fastify";
import { Type } from "typebox";
import type { FastifyInstance } from "fastify";

export default function test(): void {
  describe("serializerCompiler", function () {
    let app: FastifyInstance;

    before(async function () {
      app = await fastify();
      await app.register(errorPlugin);
      await app.register(schemaPlugin);

      app.post(
        "/serialize-codec",
        {
          schema: {
            body: Type.Object({
              a: Type.Codec(Type.String())
                .Decode(v => Number.parseInt(v))
                .Encode(v => v.toString())
            }),
            response: {
              200: Type.Object({
                a: Type.Codec(Type.String())
                  .Decode(v => Number.parseInt(v))
                  .Encode(v => v.toString()),
                success: Type.Boolean()
              })
            }
          }
        },
        async (req, res) => {
          const { a } = req.body;
          res.send({ a, success: Number.isInteger(a) });
        }
      );
      app.get(
        "/serialize-response-extra",
        {
          schema: {
            response: {
              200: Type.Object({
                a: Type.String(),
                success: Type.Boolean()
              })
            }
          }
        },
        async (_req, res) => {
          res.send({ a: "a", b: "a", success: Number.isInteger(1) } as any);
        }
      );
      app.get(
        "/serialize-response-default",
        {
          schema: {
            response: {
              200: Type.Object({
                a: Type.Optional(Type.String({ default: "a" })),
                success: Type.Boolean()
              })
            }
          }
        },
        async (_req, res) => {
          res.send({ success: true });
        }
      );
      app.post(
        "/serialize-request-default",
        {
          schema: {
            body: Type.Object({ a: Type.String({ default: "a" }) }),
            response: {
              200: Type.Object({
                a: Type.String(),
                success: Type.Boolean()
              })
            }
          }
        },
        async (req, res) => {
          const { a } = req.body;
          res.send({ a, success: true });
        }
      );
    });

    it("should serialize with TypeBox codec", async function () {
      const res = await app.inject({
        method: "POST",
        path: "/serialize-codec",
        payload: { a: "1" }
      });
      const json = await res.json();
      assert.equal(res.statusCode, 200);
      assert.equal(json.success, true);
      assert.equal(json.a, "1");
    });

    it("should serialize without extra values", async function () {
      const res = await app.inject({
        method: "GET",
        path: "/serialize-response-extra"
      });
      const json = await res.json();
      assert.equal(res.statusCode, 200);
      assert.equal(json.success, true);
      assert.equal(json.a, "a");
      assert.ok(!json.b);
    });

    it("should serialize default value in request", async function () {
      const res = await app.inject({
        method: "POST",
        path: "/serialize-request-default",
        payload: {}
      });
      const json = await res.json();
      assert.equal(res.statusCode, 200);
      assert.equal(json.success, true);
      assert.equal(json.a, "a");
    });

    it("should serialize default value in response", async function () {
      const res = await app.inject({
        method: "GET",
        path: "/serialize-response-default"
      });
      const json = await res.json();
      assert.equal(res.statusCode, 200);
      assert.equal(json.success, true);
      assert.equal(json.a, "a");
    });
  });
}

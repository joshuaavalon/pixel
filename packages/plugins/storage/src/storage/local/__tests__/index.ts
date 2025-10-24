import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { before, describe, it } from "node:test";
import { fastify } from "fastify";
import { LocalStorage } from "../index.js";

function equalByte(a1: Buffer | Uint8Array, b1: Buffer | Uint8Array): boolean {
  let a: Uint8Array;
  let b: Uint8Array;
  if (a1 instanceof ArrayBuffer) {
    a = new Uint8Array(a1, 0);
  } else {
    a = a1;
  }
  if (b1 instanceof ArrayBuffer) {
    b = new Uint8Array(b1, 0);
  } else {
    b = b1;
  }
  if (a.byteLength !== b.byteLength) {
    return false;
  }
  const ua = new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
  const ub = new Uint8Array(b.buffer, b.byteOffset, b.byteLength);
  for (let i = ua.length; i > -1; i -= 1) {
    if (ua[i] !== ub[i]) {
      return false;
    }
  }
  return true;
}


export default function test(): void {
  describe("LocalStorage", async () => {
    let storage: LocalStorage;

    before(async () => {
      const app = fastify();
      storage = new LocalStorage({
        baseDir: process.env.RUNNER_TEMP ?? tmpdir(),
        logger: app.log
      });
    });

    it("should write and read equals", async () => {
      const expected = new Uint8Array(randomBytes(32));
      const key = randomUUID();
      await storage.write(key, { body: expected });
      const result = await storage.read(key);
      assert.ok(equalByte(result.body, expected));
    });

    it("should write and read metadata equals", async () => {
      const body = new Uint8Array(randomBytes(32));
      const key = randomUUID();
      const expected = "image/jpeg";
      await storage.write(key, { body, contentType: expected });
      const result = await storage.readMetadata(key);
      assert.equal(result.contentType, expected);
    });
  });
}

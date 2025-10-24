import { describe } from "node:test";
import appTest from "./app/index.js";
import authTest from "./auth/index.js";
import userTest from "./user/index.js";
import type { FastifyInstance } from "fastify";

export default function test(app: FastifyInstance): void {
  describe("#route", function () {
    appTest(app);
    authTest(app);
    userTest(app);
  });
}

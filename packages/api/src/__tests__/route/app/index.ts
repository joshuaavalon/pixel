import initTest from "./init.js";
import type { FastifyInstance } from "fastify";

export default function test(app: FastifyInstance): void {
  initTest(app);
}

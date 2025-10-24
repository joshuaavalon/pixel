import basicTest from "./basic.js";
import type { FastifyInstance } from "fastify";

export default function test(app: FastifyInstance): void {
  basicTest(app);
}

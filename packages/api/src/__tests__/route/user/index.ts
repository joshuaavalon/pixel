import postTest from "./post.js";
import type { FastifyInstance } from "fastify";

export default function test(app: FastifyInstance): void {
  postTest(app);
}

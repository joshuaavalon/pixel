import type { FastifyReply, FastifyRequest } from "fastify";
import type { ErrorFormatter } from "../formatter/index.js";

export class ErrorHandler {
  private readonly formatters: ErrorFormatter[];

  public constructor() {
    this.formatters = [];
  }

  public addFormatter<T extends Record<string, unknown>>(formatter: ErrorFormatter<T>): void {
    this.formatters.unshift(formatter);
  }

  public async handle(err: Error, req: FastifyRequest, res: FastifyReply): Promise<void> {
    for (const formatter of this.formatters) {
      const responseJson = await formatter.call(req.server, err);
      if (!responseJson) {
        continue;
      }
      const { status, ...data } = responseJson;
      return res.status(status).send(data);
    }
    req.log.error({ err }, "Unhandled error");
    return res.status(500).send({
      code: "InternalServerError",
      data: { message: "Internal Server Error" },
      success: false
    });
  }
}

import type { FastifyLoggerOptions } from "fastify";
import type { LoggerOptions } from "pino";
import type { UserConfig } from "#config";

function loggingTransport(format: "json" | "pretty"): LoggerOptions["transport"] {
  return format === "pretty"
    ? { options: { colorize: true }, target: "pino-pretty" }
    : undefined;
}

export function configureLogger(cfg: UserConfig): FastifyLoggerOptions & LoggerOptions {
  const { logging } = cfg;
  return {
    level: logging.level,
    redact: ["req.headers.authorization", "req.headers.cookie"],
    serializers: {
      req(request) {
        return {
          headers: request.headers,
          host: request.host,
          method: request.method,
          remoteAddress: request.ip,
          remotePort: request.socket.remotePort,
          url: request.url
        };
      }
    },
    transport: loggingTransport(logging.format)
  };
}

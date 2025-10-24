import { Buffer } from "node:buffer";
import { DateTime } from "luxon";
import type { User } from "@pixel/plugin-database/prisma";
import type { FastifyInstance, FastifyRequest } from "fastify";
import type { DurationLikeObject } from "luxon";
import type { StaticDecode } from "typebox";
import type { outputSchemas } from "#model/output";

type ParseSuccessResult = { data: User | null; parsed: true };
type ParseFailureResult = { parsed: false };
type ParseResult = ParseFailureResult | ParseSuccessResult;

export const sessionExpiry: DurationLikeObject = { days: 7 };

export class AuthenticationService {
  public async login(req: FastifyRequest, user: User): Promise<StaticDecode<typeof outputSchemas.userTokenDetail>> {
    const userToken = await req.server.db.userToken.create({
      data: {
        description: "Login via login name and password",
        expiredAt: DateTime.now().plus(sessionExpiry).toJSDate(),
        user: { connect: { id: user.id } }
      },
      include: { user: true }
    });
    req.session.regenerate();
    req.session.set("userToken", userToken.id);
    return userToken;
  }

  public async logout(req: FastifyRequest): Promise<void> {
    const token = req.session.get("userToken");
    req.session.regenerate();
    if (!token) {
      return;
    }
    await req.server.db.userToken.delete({ where: { id: token } });
  }

  public async parseRequest(req: FastifyRequest): Promise<User | null> {
    const sessionResult = await this.parseSession(req);
    if (sessionResult.parsed) {
      return sessionResult.data;
    }

    const headerResult = await this.parseHeader(req);
    if (headerResult.parsed) {
      return headerResult.data;
    }

    return null;
  }

  private async parseSession(req: FastifyRequest): Promise<ParseResult> {
    const token = req.session.get("userToken");
    if (!token) {
      return { parsed: false };
    }
    const userToken = await req.server.db.userToken.findUnique({
      include: { user: true },
      where: {
        expiredAt: { gte: DateTime.now().toJSDate() },
        id: token
      }
    });
    return userToken ? { data: userToken.user, parsed: true } : { data: null, parsed: true };
  }

  private async parseHeader(req: FastifyRequest): Promise<ParseResult> {
    const { authorization = "" } = req.headers;
    const basicResult = await this.parseBasicScheme(req.server, authorization);
    if (basicResult.parsed) {
      return basicResult;
    }

    const bearerResult = await this.parseBearerScheme(req.server, authorization);
    if (bearerResult.parsed) {
      return bearerResult;
    }

    return { parsed: false };
  }

  private async parseBasicScheme(app: FastifyInstance, value: string): Promise<ParseResult> {
    const regex = /^(?:basic) (?<credentials>[\w.~+/-]+=*)$/ui;
    const result = regex.exec(value);
    if (!result?.groups?.credentials) {
      return { parsed: false };
    }
    const credentials = Buffer.from(result.groups.credentials, "base64").toString("utf-8");
    // eslint-disable-next-line no-control-regex
    const controlRegex = /[\x00-\x1F\x7F]/u;
    if (controlRegex.test(credentials)) {
      return { parsed: false };
    }
    const userPassRegex = /^(?<loginName>[^:]*):(?<password>.*)$/u;
    const userPassResult = userPassRegex.exec(value);
    if (!userPassResult?.groups?.loginName || !userPassResult.groups.password) {
      return { parsed: false };
    }
    const { loginName, password } = userPassResult.groups;
    const user = await app.db.user.findUnique({ where: { loginName } });
    if (!user) {
      return { data: null, parsed: true };
    }
    const isPasswordMatch = await app.password.verify(Buffer.from(user.passwordHash), password);
    return isPasswordMatch ? { data: user, parsed: true } : { data: null, parsed: true };
  }

  private async parseBearerScheme(app: FastifyInstance, value: string): Promise<ParseResult> {
    const regex = /^(?:bearer) (?<token>.+)$/ui;
    const result = regex.exec(value);
    if (!result?.groups?.token) {
      return { parsed: false };
    }
    const { token } = result.groups;
    const userToken = await app.db.userToken.findUnique({
      include: { user: true },
      where: { id: token }
    });
    return userToken ? { data: userToken.user, parsed: true } : { data: null, parsed: true };
  }
}

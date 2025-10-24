import { userContextSymbol } from "./symbol.js";
import type { User } from "@pixel/plugin-database/prisma";
import type { FastifyRequest } from "fastify";

export async function getUser(this: FastifyRequest): Promise<User | null> {
  const userCtx = this[userContextSymbol];
  if (userCtx) {
    return userCtx.user;
  }
  const user = await this.server.auth.parseRequest(this);
  const ability = await this.server.ability.defineAbility(user);
  this[userContextSymbol] = { ability, user };
  return user;
}

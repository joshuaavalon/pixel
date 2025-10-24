import { userContextSymbol } from "./symbol.js";
import type { FastifyRequest } from "fastify";
import type { Ability } from "#service/ability";

export async function getAbility(this: FastifyRequest): Promise<Ability> {
  const userCtx = this[userContextSymbol];
  if (userCtx) {
    return userCtx.ability;
  }
  const user = await this.server.auth.parseRequest(this);
  const ability = await this.server.ability.defineAbility(user);
  this[userContextSymbol] = { ability, user };
  return ability;
}

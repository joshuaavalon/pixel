import httpErrors from "http-errors";
import type { preValidationAsyncHookHandler } from "fastify";

const handler: preValidationAsyncHookHandler = async function (req) {
  const { ability = {} } = req.routeOptions.config;
  const { can: canParameters = [] } = ability;
  if (canParameters.length <= 0) {
    return;
  }
  const userAbility = await req.getAbility();
  for (const canParameter of canParameters) {
    if (!userAbility.can(...canParameter)) {
      throw new httpErrors.Forbidden();
    }
  }
};

export default handler;

import type { onRouteHookHandler } from "fastify";
import type { Ability } from "#service/ability";

type CanParameters = Parameters<Ability["can"]>;

function mapPermissionString(can: CanParameters): string {
  const str = can[2] ? `${can[0]}:${can[1] as string}:${can[2]}` : `${can[0]}:${can[1] as string}`;
  return str;
}

const handler: onRouteHookHandler = async function (opts) {
  opts.config ??= {};
  opts.config.ability = opts.ability;
  const { can = [] } = opts.ability ?? {};
  if (can.length <= 0) {
    return;
  }
  opts.schema ??= {};
  if (opts.method === "HEAD" || opts.method === "head") {
    return;
  }
  const description = `Require the following permission(s):${can.map(c => `\n* \`${mapPermissionString(c)}`)}\``;
  if (opts.schema.description) {
    opts.schema.description += `\n\n${description}`;
  } else {
    opts.schema.description = description;
  }
};

export default handler;

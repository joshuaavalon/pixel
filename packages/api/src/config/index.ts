import { Compile } from "typebox/compile";
import { configSchema } from "./schema/index.js";
import type { Static } from "typebox";

export type UserConfig = Static<typeof configSchema>;

export async function readUserConfig(): Promise<UserConfig> {
  const { default: config } = await import("config");
  const validator = Compile(configSchema);
  // config.util.loadFileConfigs(relative(packageDir, configDir));
  const cfg = JSON.parse(JSON.stringify(config, null, 2));
  if (!validator.Check(cfg)) {
    throw new Error(JSON.stringify([...validator.Errors(cfg)], null, 2));
  }
  return cfg;
}

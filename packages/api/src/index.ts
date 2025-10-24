import { createApp } from "#app";
import { readUserConfig } from "#config";

export async function main(): Promise<void> {
  const cfg = await readUserConfig();
  const app = await createApp(cfg);

  app.listen({ port: cfg.network.port }, err => {
    if (err) {
      app.log.error({ err }, "Failed to start server");
      process.exit(1);
    }
  });
}

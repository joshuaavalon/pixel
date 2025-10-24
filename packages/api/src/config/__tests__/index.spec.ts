import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readUserConfig } from "../index.js";

describe("#config", () => {
  it("should work", async () => {
    let cfg;
    try {
      cfg = await readUserConfig();
    } catch (e: unknown) {
      if (e instanceof Error) {
        assert.fail(e.message);
      } else {
        assert.fail("should not fail");
      }
    }
    assert.equal(cfg.network.trustProxy, false);
  });
});

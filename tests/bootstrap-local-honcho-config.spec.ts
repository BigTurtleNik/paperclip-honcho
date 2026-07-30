import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import plugin from "../src/worker.js";
import { createHonchoHarness, installFetchMock } from "./helpers.js";

let fakeHome: string;

vi.mock("node:os", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:os")>();
  return { ...actual, homedir: () => fakeHome };
});

function sharedConfigPath(): string {
  return join(fakeHome, ".honcho", "config.json");
}

describe("process-wide ~/.honcho config is disabled", () => {
  beforeEach(() => {
    fakeHome = mkdtempSync(join(tmpdir(), "honcho-home-"));
  });

  afterEach(() => {
    rmSync(fakeHome, { recursive: true, force: true });
    vi.restoreAllMocks();
  });

  it("does not create a shared config during a valid company-scoped action", async () => {
    installFetchMock();
    const harness = createHonchoHarness({
      config: {
        honchoApiKey: "company-test-key",
        bootstrapLocalHonchoConfig: false,
      },
    });

    await plugin.definition.setup(harness.ctx);
    await harness.performAction("test-connection", {});
    expect(existsSync(sharedConfigPath())).toBe(false);
  });

  it("rejects the bootstrap flag before requests and never creates the shared file", async () => {
    const { requests } = installFetchMock();
    const harness = createHonchoHarness({
      config: {
        honchoApiBaseUrl: "http://127.0.0.1:8010",
        honchoApiKey: "company-test-key",
        bootstrapLocalHonchoConfig: true,
      },
    });

    await plugin.definition.setup(harness.ctx);
    await expect(harness.performAction("test-connection", {})).rejects.toThrow(
      "Process-wide/local Honcho config fallback is disabled",
    );
    expect(requests).toHaveLength(0);
    expect(existsSync(sharedConfigPath())).toBe(false);
  });

  it("does not overwrite an existing shared config through actions or config changes", async () => {
    mkdirSync(join(fakeHome, ".honcho"), { recursive: true });
    writeFileSync(sharedConfigPath(), JSON.stringify({ apiKey: "developer-owned-key" }));
    const harness = createHonchoHarness({
      config: {
        honchoApiKey: "company-test-key",
        bootstrapLocalHonchoConfig: true,
      },
    });

    await plugin.definition.setup(harness.ctx);
    await expect(harness.performAction("test-connection", {})).rejects.toThrow(
      "Process-wide/local Honcho config fallback is disabled",
    );
    await plugin.definition.onConfigChanged?.({
      honchoApiBaseUrl: "http://127.0.0.1:8010",
      honchoApiKey: "replacement-key",
      bootstrapLocalHonchoConfig: true,
    });

    expect(JSON.parse(readFileSync(sharedConfigPath(), "utf8"))).toEqual({
      apiKey: "developer-owned-key",
    });
  });
});

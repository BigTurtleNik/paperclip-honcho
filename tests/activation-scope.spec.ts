import { afterEach, describe, expect, it, vi } from "vitest";
import plugin from "../src/worker.js";
import { BASE_CONFIG, createHonchoHarness, installFetchMock } from "./helpers.js";

afterEach(() => {
  vi.restoreAllMocks();
});

// Regression coverage for the activation failure on invocation-scope-enforcing
// hosts (Paperclip >= 2026.525.0):
//   Plugin "..." is not allowed to perform "companies.list":
//   the worker referenced a missing, expired, or unknown invocation scope
//
// These exercise the exact worker->host bridge calls (`companies.list` /
// `companies.get`) under the current SDK runtime that the host enforces scope on.
describe("activation / invocation-scope bridge path", () => {
  it("setup registers the plugin without reading company-scoped config", async () => {
    const harness = createHonchoHarness();
    harness.ctx.config.get = vi.fn(async () => {
      throw new Error("company-scoped config is unavailable during instance-scoped setup");
    });

    await expect(plugin.definition.setup(harness.ctx)).resolves.toBeUndefined();
    expect(harness.ctx.config.get).not.toHaveBeenCalled();
  });

  it("test-connection performs companies.list + companies.get and returns ok", async () => {
    installFetchMock();
    const harness = createHonchoHarness();

    await plugin.definition.setup(harness.ctx);

    const result = await harness.performAction<Record<string, unknown>>("test-connection", {});

    expect(result.ok).toBe(true);
    expect(result).toHaveProperty("workspaceId");
    expect(result).toHaveProperty("at");
  });

  it("runtime tool reads config for the invocation company explicitly", async () => {
    const harness = createHonchoHarness();
    const getConfig = vi.fn(async (companyId?: string) => ({
      ...BASE_CONFIG,
      enablePeerChat: companyId !== "co_2",
    }));
    harness.ctx.config.get = getConfig as typeof harness.ctx.config.get;

    await plugin.definition.setup(harness.ctx);
    const result = await harness.executeTool(
      "honcho_ask_peer",
      { targetPeerId: "agent_peer", query: "hello" },
      { companyId: "co_2", agentId: "agent_2", runId: "run_2" },
    );

    expect(result).toEqual({ error: "Honcho peer chat is disabled in plugin config" });
    expect(getConfig).toHaveBeenCalledWith("co_2");
    expect(getConfig).not.toHaveBeenCalledWith("co_1");
  });

  it("companies.list bridge call resolves the seeded company through the host", async () => {
    installFetchMock();
    const harness = createHonchoHarness();

    const companies = await harness.ctx.companies.list({ limit: 1, offset: 0 });
    expect(companies[0]?.id).toBe("co_1");

    const company = await harness.ctx.companies.get("co_1");
    expect(company?.id).toBe("co_1");
  });
});

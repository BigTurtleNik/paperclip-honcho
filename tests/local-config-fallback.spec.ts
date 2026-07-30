import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import plugin from "../src/worker.js";
import { createHonchoHarness, installFetchMock, requestsMatching } from "./helpers.js";

describe("local-only company-scoped Honcho configuration", () => {
  beforeEach(() => {
    delete process.env.HONCHO_API_KEY;
    delete process.env.HONCHO_API_BASE_URL;
  });

  afterEach(() => {
    delete process.env.HONCHO_API_KEY;
    delete process.env.HONCHO_API_BASE_URL;
    vi.restoreAllMocks();
  });

  it("rejects process-wide local-config fallback even when a company key is present", async () => {
    const harness = createHonchoHarness({
      config: {
        honchoApiBaseUrl: "http://127.0.0.1:8010",
        honchoApiKey: "company-scoped-test-key",
        useLocalHonchoConfig: true,
      },
    });

    await plugin.definition.setup(harness.ctx);
    await expect(harness.performAction("test-connection")).rejects.toThrow(
      "Process-wide/local Honcho config fallback is disabled",
    );
  });

  it("does not consume process environment credentials when company config is keyless", async () => {
    process.env.HONCHO_API_KEY = "process-key-must-not-be-used";
    process.env.HONCHO_API_BASE_URL = "http://127.0.0.1:8010";
    const { requests } = installFetchMock();
    const harness = createHonchoHarness({
      config: {
        honchoApiBaseUrl: "http://127.0.0.1:8010",
        honchoApiKey: "",
        useLocalHonchoConfig: false,
      },
    });

    await plugin.definition.setup(harness.ctx);
    await expect(harness.performAction("test-connection")).rejects.toThrow(
      "Company-scoped Honcho API key is required",
    );
    expect(requestsMatching(requests, "/v3/workspaces")).toHaveLength(0);
  });

  it("rejects Honcho Cloud before issuing any request", async () => {
    const { requests } = installFetchMock();
    const harness = createHonchoHarness({
      config: {
        honchoApiBaseUrl: "https://api.honcho.dev",
        honchoApiKey: "company-scoped-test-key",
        useLocalHonchoConfig: false,
      },
    });

    await plugin.definition.setup(harness.ctx);
    await expect(harness.performAction("test-connection")).rejects.toThrow(
      "Honcho Cloud is not allowed in this local-only build",
    );
    expect(requestsMatching(requests, "/v3/workspaces")).toHaveLength(0);
  });
});

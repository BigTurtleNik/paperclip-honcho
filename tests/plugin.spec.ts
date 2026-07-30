import { afterEach, describe, expect, it, vi } from "vitest";
import { peerIdForAgent, peerIdForUser, workspaceIdForCompany } from "../src/ids.js";
import plugin from "../src/worker.js";
import { buildDefaultFixtures, companyJobContext, createHonchoHarness, installFetchMock, requestsMatching } from "./helpers.js";

afterEach(() => {
  vi.restoreAllMocks();
});

const firstAgentPeerId = peerIdForAgent("agent_1", "Agent One");

describe("@honcho-ai/paperclip-honcho smoke", () => {
  const executeIssueContext = async (harness: ReturnType<typeof createHonchoHarness>) =>
    await harness.executeTool("honcho_get_issue_context", { issueId: "iss_1" }, {
      companyId: "co_1",
      projectId: "proj_1",
      agentId: "agent_1",
      runId: "run_1",
    });

  it("provisions a missing board-user peer before requesting issue context with that perspective", async () => {
    const { requests } = installFetchMock({ enforcePeerTargets: true });
    const harness = createHonchoHarness();
    await plugin.definition.setup(harness.ctx);

    await expect(executeIssueContext(harness)).resolves.toMatchObject({
      content: expect.stringContaining("Investigating auth regression"),
    });

    const peerId = peerIdForUser("user_1");
    const peerRequestIndex = requests.findIndex((request) =>
      request.url.includes("/peers") && request.body?.id === peerId,
    );
    const contextRequestIndex = requests.findIndex((request) => request.url.includes("/context"));
    expect(peerRequestIndex).toBeGreaterThanOrEqual(0);
    expect(contextRequestIndex).toBeGreaterThan(peerRequestIndex);
    expect(requests[contextRequestIndex]?.url).toContain(`peer_target=${peerId}`);
  });

  it("keeps an existing board-user peer as the issue-context perspective", async () => {
    const workspaceId = workspaceIdForCompany("co_1", "paperclip", "Paperclip");
    const peerId = peerIdForUser("user_1");
    const { requests } = installFetchMock({
      enforcePeerTargets: true,
      existingPeers: { [workspaceId]: [peerId] },
    });
    const harness = createHonchoHarness();
    await plugin.definition.setup(harness.ctx);

    await expect(executeIssueContext(harness)).resolves.toBeDefined();
    expect(requestsMatching(requests, "/context")[0]?.url).toContain(`peer_target=${peerId}`);
  });

  it("omits peer_target when the issue has no board user", async () => {
    const fixtures = buildDefaultFixtures();
    const issue = {
      ...fixtures.issues[0],
      assigneeUserId: null,
      createdByUserId: null,
    };
    const { requests } = installFetchMock({ enforcePeerTargets: true });
    const harness = createHonchoHarness({ seed: { issues: [issue] } });
    await plugin.definition.setup(harness.ctx);

    await expect(executeIssueContext(harness)).resolves.toBeDefined();
    expect(requestsMatching(requests, "/context")[0]?.url).not.toContain("peer_target=");
  });

  it("does not reuse a same-id user peer from another company workspace", async () => {
    const peerId = peerIdForUser("user_1");
    const companyWorkspaceId = workspaceIdForCompany("co_1", "paperclip", "Paperclip");
    const foreignWorkspaceId = workspaceIdForCompany("co_2", "paperclip", "Foreign Company");
    const { requests } = installFetchMock({
      enforcePeerTargets: true,
      existingPeers: { [foreignWorkspaceId]: [peerId] },
    });
    const harness = createHonchoHarness();
    await plugin.definition.setup(harness.ctx);

    await expect(executeIssueContext(harness)).resolves.toBeDefined();

    const peerRequest = requests.find((request) => request.body?.id === peerId);
    expect(peerRequest?.url).toContain(`/workspaces/${companyWorkspaceId}/peers`);
    expect(peerRequest?.url).not.toContain(foreignWorkspaceId);
    expect(requestsMatching(requests, "/context")[0]?.url).toContain(`/workspaces/${companyWorkspaceId}/`);
  });

  it("covers the expected end-to-end plugin pipeline", async () => {
    installFetchMock();
    const harness = createHonchoHarness({
      config: {
        enablePeerChat: true,
      },
    });

    await plugin.definition.setup(harness.ctx);

    await harness.emit("issue.comment.created", { commentId: "c_2" }, {
      entityId: "iss_1",
      entityType: "issue",
      companyId: "co_1",
    });
    await harness.emit("issue.updated", { key: "design" }, {
      entityId: "iss_1",
      entityType: "issue",
      companyId: "co_1",
    });

    const contextResult = await harness.executeTool("honcho_get_issue_context", { issueId: "iss_1" }, {
      companyId: "co_1",
      projectId: "proj_1",
      agentId: "agent_1",
      runId: "run_1",
    });
    const searchResult = await harness.executeTool("honcho_search_memory", { query: "auth regression", issueId: "iss_1" }, {
      companyId: "co_1",
      projectId: "proj_1",
      agentId: "agent_1",
      runId: "run_1",
    });
    const askResult = await harness.executeTool("honcho_ask_peer", {
      targetPeerId: firstAgentPeerId,
      query: "What happened?",
      issueId: "iss_1",
    }, {
      companyId: "co_1",
      projectId: "proj_1",
      agentId: "agent_1",
      runId: "run_1",
    });

    expect(contextResult.content).toContain("Investigating auth regression");
    expect(searchResult.content).toContain("Relevant memory hit");
    expect(askResult.content).toContain("Peer answer");

    const status = await harness.getData<Record<string, unknown>>("issue-memory-status", {
      issueId: "iss_1",
      companyId: "co_1",
    });
    expect(status.issueId).toBe("iss_1");

    await harness.performAction("resync-issue", { issueId: "iss_1", companyId: "co_1" });
    await harness.runJob("initialize-memory", companyJobContext("co_1"));
    const connection = await harness.performAction<Record<string, unknown>>("test-connection");
    expect(connection.ok).toBe(true);

    const memoryStatus = await harness.getData<Record<string, unknown>>("memory-status", {
      companyId: "co_1",
    });
    expect(memoryStatus.companyStatus).toMatchObject({
      initializationStatus: "complete",
    });
  });
});

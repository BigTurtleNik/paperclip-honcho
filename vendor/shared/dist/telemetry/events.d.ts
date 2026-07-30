import type { TelemetryClient } from "./client.js";
import type { EventDimensionsMap } from "./generated/paperclip-telemetry.js";
type RawDimension<T extends string | undefined> = T | (string & {});
export declare function trackInstallStarted(client: TelemetryClient): void;
export declare function trackInstallCompleted(client: TelemetryClient, dims: {
    adapterType: RawDimension<EventDimensionsMap["install.completed"]["adapter_type"]>;
}): void;
export declare function trackCompanyImported(client: TelemetryClient, dims: {
    sourceType: RawDimension<EventDimensionsMap["company.imported"]["source_type"]>;
    sourceRef: string;
    isPrivate: boolean;
}): void;
export declare function trackProjectCreated(client: TelemetryClient): void;
export declare function trackRoutineCreated(client: TelemetryClient): void;
export declare function trackRoutineRun(client: TelemetryClient, dims: {
    source: RawDimension<EventDimensionsMap["routine.run"]["source"]>;
    status: RawDimension<EventDimensionsMap["routine.run"]["status"]>;
}): void;
export declare function trackGoalCreated(client: TelemetryClient, dims?: {
    goalLevel?: RawDimension<EventDimensionsMap["goal.created"]["goal_level"]> | null;
}): void;
export declare function trackAgentCreated(client: TelemetryClient, dims: {
    agentRole: RawDimension<EventDimensionsMap["agent.created"]["agent_role"]>;
    agentId: string;
}): void;
export declare function trackSkillImported(client: TelemetryClient, dims: {
    sourceType: RawDimension<EventDimensionsMap["skill.imported"]["source_type"]>;
    skillRef?: string | null;
}): void;
export declare function trackAgentFirstHeartbeat(client: TelemetryClient, dims: {
    agentRole: RawDimension<EventDimensionsMap["agent.first_heartbeat"]["agent_role"]>;
    agentId: string;
}): void;
export declare function trackAgentTaskCompleted(client: TelemetryClient, dims: {
    agentRole: RawDimension<EventDimensionsMap["agent.task_completed"]["agent_role"]>;
    agentId: string;
    adapterType: RawDimension<EventDimensionsMap["agent.task_completed"]["adapter_type"]>;
    model?: string;
}): void;
export declare function trackErrorHandlerCrash(client: TelemetryClient, dims: {
    errorCode: string;
}): void;
export declare function trackInteractionResolved(client: TelemetryClient, dims: {
    interactionKind: RawDimension<EventDimensionsMap["interaction.resolved"]["interaction_kind"]>;
    status: RawDimension<EventDimensionsMap["interaction.resolved"]["status"]>;
    resolvedByKind: RawDimension<EventDimensionsMap["interaction.resolved"]["resolved_by_kind"]>;
    resolutionReason?: RawDimension<EventDimensionsMap["interaction.resolved"]["resolution_reason"]> | null;
    createdByKind?: RawDimension<EventDimensionsMap["interaction.resolved"]["created_by_kind"]> | null;
    creatorAgentRole?: RawDimension<EventDimensionsMap["interaction.resolved"]["creator_agent_role"]> | null;
    continuationPolicy?: RawDimension<EventDimensionsMap["interaction.resolved"]["continuation_policy"]> | null;
    targetType?: RawDimension<EventDimensionsMap["interaction.resolved"]["target_type"]> | null;
    optionCount?: number;
    selectedOptionCount?: number;
    questionCount?: number;
    answeredQuestionCount?: number;
    createdTaskCount?: number;
    skippedTaskCount?: number;
}): void;
export {};
//# sourceMappingURL=events.d.ts.map
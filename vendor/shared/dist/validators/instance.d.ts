import { z } from "zod";
export declare const backupRetentionPolicySchema: z.ZodObject<{
    dailyDays: z.ZodDefault<z.ZodEffects<z.ZodNumber, 3 | 7 | 14, number>>;
    weeklyWeeks: z.ZodDefault<z.ZodEffects<z.ZodNumber, 2 | 4 | 1, number>>;
    monthlyMonths: z.ZodDefault<z.ZodEffects<z.ZodNumber, 3 | 1 | 6, number>>;
}, "strip", z.ZodTypeAny, {
    dailyDays: 3 | 7 | 14;
    weeklyWeeks: 2 | 4 | 1;
    monthlyMonths: 3 | 1 | 6;
}, {
    dailyDays?: number | undefined;
    weeklyWeeks?: number | undefined;
    monthlyMonths?: number | undefined;
}>;
export declare const instanceGeneralSettingsSchema: z.ZodObject<{
    censorUsernameInLogs: z.ZodDefault<z.ZodBoolean>;
    keyboardShortcuts: z.ZodDefault<z.ZodBoolean>;
    feedbackDataSharingPreference: z.ZodDefault<z.ZodEnum<["allowed", "not_allowed", "prompt"]>>;
    backupRetention: z.ZodDefault<z.ZodObject<{
        dailyDays: z.ZodDefault<z.ZodEffects<z.ZodNumber, 3 | 7 | 14, number>>;
        weeklyWeeks: z.ZodDefault<z.ZodEffects<z.ZodNumber, 2 | 4 | 1, number>>;
        monthlyMonths: z.ZodDefault<z.ZodEffects<z.ZodNumber, 3 | 1 | 6, number>>;
    }, "strip", z.ZodTypeAny, {
        dailyDays: 3 | 7 | 14;
        weeklyWeeks: 2 | 4 | 1;
        monthlyMonths: 3 | 1 | 6;
    }, {
        dailyDays?: number | undefined;
        weeklyWeeks?: number | undefined;
        monthlyMonths?: number | undefined;
    }>>;
    executionMode: z.ZodOptional<z.ZodEnum<["kubernetes", "any"]>>;
}, "strict", z.ZodTypeAny, {
    censorUsernameInLogs: boolean;
    keyboardShortcuts: boolean;
    feedbackDataSharingPreference: "not_allowed" | "prompt" | "allowed";
    backupRetention: {
        dailyDays: 3 | 7 | 14;
        weeklyWeeks: 2 | 4 | 1;
        monthlyMonths: 3 | 1 | 6;
    };
    executionMode?: "any" | "kubernetes" | undefined;
}, {
    censorUsernameInLogs?: boolean | undefined;
    keyboardShortcuts?: boolean | undefined;
    feedbackDataSharingPreference?: "not_allowed" | "prompt" | "allowed" | undefined;
    backupRetention?: {
        dailyDays?: number | undefined;
        weeklyWeeks?: number | undefined;
        monthlyMonths?: number | undefined;
    } | undefined;
    executionMode?: "any" | "kubernetes" | undefined;
}>;
export declare const patchInstanceGeneralSettingsSchema: z.ZodObject<{
    censorUsernameInLogs: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    keyboardShortcuts: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    feedbackDataSharingPreference: z.ZodOptional<z.ZodDefault<z.ZodEnum<["allowed", "not_allowed", "prompt"]>>>;
    backupRetention: z.ZodOptional<z.ZodDefault<z.ZodObject<{
        dailyDays: z.ZodDefault<z.ZodEffects<z.ZodNumber, 3 | 7 | 14, number>>;
        weeklyWeeks: z.ZodDefault<z.ZodEffects<z.ZodNumber, 2 | 4 | 1, number>>;
        monthlyMonths: z.ZodDefault<z.ZodEffects<z.ZodNumber, 3 | 1 | 6, number>>;
    }, "strip", z.ZodTypeAny, {
        dailyDays: 3 | 7 | 14;
        weeklyWeeks: 2 | 4 | 1;
        monthlyMonths: 3 | 1 | 6;
    }, {
        dailyDays?: number | undefined;
        weeklyWeeks?: number | undefined;
        monthlyMonths?: number | undefined;
    }>>>;
    executionMode: z.ZodOptional<z.ZodOptional<z.ZodEnum<["kubernetes", "any"]>>>;
}, "strict", z.ZodTypeAny, {
    censorUsernameInLogs?: boolean | undefined;
    keyboardShortcuts?: boolean | undefined;
    feedbackDataSharingPreference?: "not_allowed" | "prompt" | "allowed" | undefined;
    backupRetention?: {
        dailyDays: 3 | 7 | 14;
        weeklyWeeks: 2 | 4 | 1;
        monthlyMonths: 3 | 1 | 6;
    } | undefined;
    executionMode?: "any" | "kubernetes" | undefined;
}, {
    censorUsernameInLogs?: boolean | undefined;
    keyboardShortcuts?: boolean | undefined;
    feedbackDataSharingPreference?: "not_allowed" | "prompt" | "allowed" | undefined;
    backupRetention?: {
        dailyDays?: number | undefined;
        weeklyWeeks?: number | undefined;
        monthlyMonths?: number | undefined;
    } | undefined;
    executionMode?: "any" | "kubernetes" | undefined;
}>;
export declare const instanceExperimentalSettingsSchema: z.ZodObject<{
    enableEnvironments: z.ZodDefault<z.ZodBoolean>;
    enableIsolatedWorkspaces: z.ZodDefault<z.ZodBoolean>;
    enableStreamlinedLeftNavigation: z.ZodDefault<z.ZodBoolean>;
    enableApps: z.ZodDefault<z.ZodBoolean>;
    enablePipelines: z.ZodDefault<z.ZodBoolean>;
    enableCases: z.ZodDefault<z.ZodBoolean>;
    enableConferenceRoomChat: z.ZodDefault<z.ZodBoolean>;
    enableTaskWatchdogs: z.ZodDefault<z.ZodBoolean>;
    enableIssuePlanDecompositions: z.ZodDefault<z.ZodBoolean>;
    enableExperimentalFileViewer: z.ZodDefault<z.ZodBoolean>;
    enableCloudSync: z.ZodDefault<z.ZodBoolean>;
    enableExternalObjects: z.ZodDefault<z.ZodBoolean>;
    enableSmokeLab: z.ZodDefault<z.ZodBoolean>;
    enableBuiltInAgents: z.ZodDefault<z.ZodBoolean>;
    enableSummaries: z.ZodDefault<z.ZodBoolean>;
    enableDecisions: z.ZodDefault<z.ZodBoolean>;
    enableGoalsSidebarLink: z.ZodDefault<z.ZodBoolean>;
    enableServerInfoDebugView: z.ZodDefault<z.ZodBoolean>;
    autoRestartDevServerWhenIdle: z.ZodDefault<z.ZodBoolean>;
    enableIssueGraphLivenessAutoRecovery: z.ZodDefault<z.ZodBoolean>;
    enableWorkspaceBranchReconcileForward: z.ZodDefault<z.ZodBoolean>;
    enableWorkspaceDirtyQuarantineRepair: z.ZodDefault<z.ZodBoolean>;
    enableWorktreeRunExecution: z.ZodDefault<z.ZodBoolean>;
    worktreeRunExecutionActivatedAt: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    worktreeRunExecutionActivationInstanceId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    issueGraphLivenessAutoRecoveryLookbackHours: z.ZodDefault<z.ZodNumber>;
}, "strict", z.ZodTypeAny, {
    enableEnvironments: boolean;
    enableIsolatedWorkspaces: boolean;
    enableStreamlinedLeftNavigation: boolean;
    enableApps: boolean;
    enablePipelines: boolean;
    enableCases: boolean;
    enableConferenceRoomChat: boolean;
    enableTaskWatchdogs: boolean;
    enableIssuePlanDecompositions: boolean;
    enableExperimentalFileViewer: boolean;
    enableCloudSync: boolean;
    enableExternalObjects: boolean;
    enableSmokeLab: boolean;
    enableBuiltInAgents: boolean;
    enableSummaries: boolean;
    enableDecisions: boolean;
    enableGoalsSidebarLink: boolean;
    enableServerInfoDebugView: boolean;
    autoRestartDevServerWhenIdle: boolean;
    enableIssueGraphLivenessAutoRecovery: boolean;
    enableWorkspaceBranchReconcileForward: boolean;
    enableWorkspaceDirtyQuarantineRepair: boolean;
    enableWorktreeRunExecution: boolean;
    worktreeRunExecutionActivatedAt: string | null;
    worktreeRunExecutionActivationInstanceId: string | null;
    issueGraphLivenessAutoRecoveryLookbackHours: number;
}, {
    enableEnvironments?: boolean | undefined;
    enableIsolatedWorkspaces?: boolean | undefined;
    enableStreamlinedLeftNavigation?: boolean | undefined;
    enableApps?: boolean | undefined;
    enablePipelines?: boolean | undefined;
    enableCases?: boolean | undefined;
    enableConferenceRoomChat?: boolean | undefined;
    enableTaskWatchdogs?: boolean | undefined;
    enableIssuePlanDecompositions?: boolean | undefined;
    enableExperimentalFileViewer?: boolean | undefined;
    enableCloudSync?: boolean | undefined;
    enableExternalObjects?: boolean | undefined;
    enableSmokeLab?: boolean | undefined;
    enableBuiltInAgents?: boolean | undefined;
    enableSummaries?: boolean | undefined;
    enableDecisions?: boolean | undefined;
    enableGoalsSidebarLink?: boolean | undefined;
    enableServerInfoDebugView?: boolean | undefined;
    autoRestartDevServerWhenIdle?: boolean | undefined;
    enableIssueGraphLivenessAutoRecovery?: boolean | undefined;
    enableWorkspaceBranchReconcileForward?: boolean | undefined;
    enableWorkspaceDirtyQuarantineRepair?: boolean | undefined;
    enableWorktreeRunExecution?: boolean | undefined;
    worktreeRunExecutionActivatedAt?: string | null | undefined;
    worktreeRunExecutionActivationInstanceId?: string | null | undefined;
    issueGraphLivenessAutoRecoveryLookbackHours?: number | undefined;
}>;
export declare const patchInstanceExperimentalSettingsSchema: z.ZodObject<{
    enableEnvironments: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableIsolatedWorkspaces: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableStreamlinedLeftNavigation: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableApps: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enablePipelines: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableCases: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableConferenceRoomChat: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableTaskWatchdogs: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableIssuePlanDecompositions: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableExperimentalFileViewer: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableCloudSync: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableExternalObjects: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableSmokeLab: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableBuiltInAgents: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableSummaries: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableDecisions: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableGoalsSidebarLink: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableServerInfoDebugView: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    autoRestartDevServerWhenIdle: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableIssueGraphLivenessAutoRecovery: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableWorkspaceBranchReconcileForward: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableWorkspaceDirtyQuarantineRepair: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    enableWorktreeRunExecution: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    issueGraphLivenessAutoRecoveryLookbackHours: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    enableEnvironments?: boolean | undefined;
    enableIsolatedWorkspaces?: boolean | undefined;
    enableStreamlinedLeftNavigation?: boolean | undefined;
    enableApps?: boolean | undefined;
    enablePipelines?: boolean | undefined;
    enableCases?: boolean | undefined;
    enableConferenceRoomChat?: boolean | undefined;
    enableTaskWatchdogs?: boolean | undefined;
    enableIssuePlanDecompositions?: boolean | undefined;
    enableExperimentalFileViewer?: boolean | undefined;
    enableCloudSync?: boolean | undefined;
    enableExternalObjects?: boolean | undefined;
    enableSmokeLab?: boolean | undefined;
    enableBuiltInAgents?: boolean | undefined;
    enableSummaries?: boolean | undefined;
    enableDecisions?: boolean | undefined;
    enableGoalsSidebarLink?: boolean | undefined;
    enableServerInfoDebugView?: boolean | undefined;
    autoRestartDevServerWhenIdle?: boolean | undefined;
    enableIssueGraphLivenessAutoRecovery?: boolean | undefined;
    enableWorkspaceBranchReconcileForward?: boolean | undefined;
    enableWorkspaceDirtyQuarantineRepair?: boolean | undefined;
    enableWorktreeRunExecution?: boolean | undefined;
    issueGraphLivenessAutoRecoveryLookbackHours?: number | undefined;
}, {
    enableEnvironments?: boolean | undefined;
    enableIsolatedWorkspaces?: boolean | undefined;
    enableStreamlinedLeftNavigation?: boolean | undefined;
    enableApps?: boolean | undefined;
    enablePipelines?: boolean | undefined;
    enableCases?: boolean | undefined;
    enableConferenceRoomChat?: boolean | undefined;
    enableTaskWatchdogs?: boolean | undefined;
    enableIssuePlanDecompositions?: boolean | undefined;
    enableExperimentalFileViewer?: boolean | undefined;
    enableCloudSync?: boolean | undefined;
    enableExternalObjects?: boolean | undefined;
    enableSmokeLab?: boolean | undefined;
    enableBuiltInAgents?: boolean | undefined;
    enableSummaries?: boolean | undefined;
    enableDecisions?: boolean | undefined;
    enableGoalsSidebarLink?: boolean | undefined;
    enableServerInfoDebugView?: boolean | undefined;
    autoRestartDevServerWhenIdle?: boolean | undefined;
    enableIssueGraphLivenessAutoRecovery?: boolean | undefined;
    enableWorkspaceBranchReconcileForward?: boolean | undefined;
    enableWorkspaceDirtyQuarantineRepair?: boolean | undefined;
    enableWorktreeRunExecution?: boolean | undefined;
    issueGraphLivenessAutoRecoveryLookbackHours?: number | undefined;
}>;
export declare const managedSettingMetadataSchema: z.ZodObject<{
    managed: z.ZodLiteral<true>;
    managedBy: z.ZodLiteral<"paperclip-cloud">;
}, "strict", z.ZodTypeAny, {
    managed: true;
    managedBy: "paperclip-cloud";
}, {
    managed: true;
    managedBy: "paperclip-cloud";
}>;
export declare const instanceExperimentalSettingsWithManagedSchema: z.ZodObject<{
    enableEnvironments: z.ZodDefault<z.ZodBoolean>;
    enableIsolatedWorkspaces: z.ZodDefault<z.ZodBoolean>;
    enableStreamlinedLeftNavigation: z.ZodDefault<z.ZodBoolean>;
    enableApps: z.ZodDefault<z.ZodBoolean>;
    enablePipelines: z.ZodDefault<z.ZodBoolean>;
    enableCases: z.ZodDefault<z.ZodBoolean>;
    enableConferenceRoomChat: z.ZodDefault<z.ZodBoolean>;
    enableTaskWatchdogs: z.ZodDefault<z.ZodBoolean>;
    enableIssuePlanDecompositions: z.ZodDefault<z.ZodBoolean>;
    enableExperimentalFileViewer: z.ZodDefault<z.ZodBoolean>;
    enableCloudSync: z.ZodDefault<z.ZodBoolean>;
    enableExternalObjects: z.ZodDefault<z.ZodBoolean>;
    enableSmokeLab: z.ZodDefault<z.ZodBoolean>;
    enableBuiltInAgents: z.ZodDefault<z.ZodBoolean>;
    enableSummaries: z.ZodDefault<z.ZodBoolean>;
    enableDecisions: z.ZodDefault<z.ZodBoolean>;
    enableGoalsSidebarLink: z.ZodDefault<z.ZodBoolean>;
    enableServerInfoDebugView: z.ZodDefault<z.ZodBoolean>;
    autoRestartDevServerWhenIdle: z.ZodDefault<z.ZodBoolean>;
    enableIssueGraphLivenessAutoRecovery: z.ZodDefault<z.ZodBoolean>;
    enableWorkspaceBranchReconcileForward: z.ZodDefault<z.ZodBoolean>;
    enableWorkspaceDirtyQuarantineRepair: z.ZodDefault<z.ZodBoolean>;
    enableWorktreeRunExecution: z.ZodDefault<z.ZodBoolean>;
    worktreeRunExecutionActivatedAt: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    worktreeRunExecutionActivationInstanceId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    issueGraphLivenessAutoRecoveryLookbackHours: z.ZodDefault<z.ZodNumber>;
} & {
    managedKeys: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        managed: z.ZodLiteral<true>;
        managedBy: z.ZodLiteral<"paperclip-cloud">;
    }, "strict", z.ZodTypeAny, {
        managed: true;
        managedBy: "paperclip-cloud";
    }, {
        managed: true;
        managedBy: "paperclip-cloud";
    }>>>;
}, "strict", z.ZodTypeAny, {
    enableEnvironments: boolean;
    enableIsolatedWorkspaces: boolean;
    enableStreamlinedLeftNavigation: boolean;
    enableApps: boolean;
    enablePipelines: boolean;
    enableCases: boolean;
    enableConferenceRoomChat: boolean;
    enableTaskWatchdogs: boolean;
    enableIssuePlanDecompositions: boolean;
    enableExperimentalFileViewer: boolean;
    enableCloudSync: boolean;
    enableExternalObjects: boolean;
    enableSmokeLab: boolean;
    enableBuiltInAgents: boolean;
    enableSummaries: boolean;
    enableDecisions: boolean;
    enableGoalsSidebarLink: boolean;
    enableServerInfoDebugView: boolean;
    autoRestartDevServerWhenIdle: boolean;
    enableIssueGraphLivenessAutoRecovery: boolean;
    enableWorkspaceBranchReconcileForward: boolean;
    enableWorkspaceDirtyQuarantineRepair: boolean;
    enableWorktreeRunExecution: boolean;
    worktreeRunExecutionActivatedAt: string | null;
    worktreeRunExecutionActivationInstanceId: string | null;
    issueGraphLivenessAutoRecoveryLookbackHours: number;
    managedKeys?: Record<string, {
        managed: true;
        managedBy: "paperclip-cloud";
    }> | undefined;
}, {
    enableEnvironments?: boolean | undefined;
    enableIsolatedWorkspaces?: boolean | undefined;
    enableStreamlinedLeftNavigation?: boolean | undefined;
    enableApps?: boolean | undefined;
    enablePipelines?: boolean | undefined;
    enableCases?: boolean | undefined;
    enableConferenceRoomChat?: boolean | undefined;
    enableTaskWatchdogs?: boolean | undefined;
    enableIssuePlanDecompositions?: boolean | undefined;
    enableExperimentalFileViewer?: boolean | undefined;
    enableCloudSync?: boolean | undefined;
    enableExternalObjects?: boolean | undefined;
    enableSmokeLab?: boolean | undefined;
    enableBuiltInAgents?: boolean | undefined;
    enableSummaries?: boolean | undefined;
    enableDecisions?: boolean | undefined;
    enableGoalsSidebarLink?: boolean | undefined;
    enableServerInfoDebugView?: boolean | undefined;
    autoRestartDevServerWhenIdle?: boolean | undefined;
    enableIssueGraphLivenessAutoRecovery?: boolean | undefined;
    enableWorkspaceBranchReconcileForward?: boolean | undefined;
    enableWorkspaceDirtyQuarantineRepair?: boolean | undefined;
    enableWorktreeRunExecution?: boolean | undefined;
    worktreeRunExecutionActivatedAt?: string | null | undefined;
    worktreeRunExecutionActivationInstanceId?: string | null | undefined;
    issueGraphLivenessAutoRecoveryLookbackHours?: number | undefined;
    managedKeys?: Record<string, {
        managed: true;
        managedBy: "paperclip-cloud";
    }> | undefined;
}>;
export declare const patchInstanceSettingsSchema: z.ZodObject<{
    defaultEnvironmentId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    defaultEnvironmentId?: string | null | undefined;
}, {
    defaultEnvironmentId?: string | null | undefined;
}>;
export declare const issueGraphLivenessAutoRecoveryRequestSchema: z.ZodObject<{
    lookbackHours: z.ZodOptional<z.ZodNumber>;
}, "strict", z.ZodTypeAny, {
    lookbackHours?: number | undefined;
}, {
    lookbackHours?: number | undefined;
}>;
export type InstanceGeneralSettings = z.infer<typeof instanceGeneralSettingsSchema>;
export type PatchInstanceGeneralSettings = z.infer<typeof patchInstanceGeneralSettingsSchema>;
export type InstanceExperimentalSettings = z.infer<typeof instanceExperimentalSettingsSchema>;
export type PatchInstanceExperimentalSettings = z.infer<typeof patchInstanceExperimentalSettingsSchema>;
export type PatchInstanceSettings = z.infer<typeof patchInstanceSettingsSchema>;
export type IssueGraphLivenessAutoRecoveryRequest = z.infer<typeof issueGraphLivenessAutoRecoveryRequestSchema>;
export declare const instanceSettingsSchema: z.ZodObject<{
    id: z.ZodString;
    defaultEnvironmentId: z.ZodNullable<z.ZodString>;
    general: z.ZodObject<{
        censorUsernameInLogs: z.ZodDefault<z.ZodBoolean>;
        keyboardShortcuts: z.ZodDefault<z.ZodBoolean>;
        feedbackDataSharingPreference: z.ZodDefault<z.ZodEnum<["allowed", "not_allowed", "prompt"]>>;
        backupRetention: z.ZodDefault<z.ZodObject<{
            dailyDays: z.ZodDefault<z.ZodEffects<z.ZodNumber, 3 | 7 | 14, number>>;
            weeklyWeeks: z.ZodDefault<z.ZodEffects<z.ZodNumber, 2 | 4 | 1, number>>;
            monthlyMonths: z.ZodDefault<z.ZodEffects<z.ZodNumber, 3 | 1 | 6, number>>;
        }, "strip", z.ZodTypeAny, {
            dailyDays: 3 | 7 | 14;
            weeklyWeeks: 2 | 4 | 1;
            monthlyMonths: 3 | 1 | 6;
        }, {
            dailyDays?: number | undefined;
            weeklyWeeks?: number | undefined;
            monthlyMonths?: number | undefined;
        }>>;
        executionMode: z.ZodOptional<z.ZodEnum<["kubernetes", "any"]>>;
    }, "strict", z.ZodTypeAny, {
        censorUsernameInLogs: boolean;
        keyboardShortcuts: boolean;
        feedbackDataSharingPreference: "not_allowed" | "prompt" | "allowed";
        backupRetention: {
            dailyDays: 3 | 7 | 14;
            weeklyWeeks: 2 | 4 | 1;
            monthlyMonths: 3 | 1 | 6;
        };
        executionMode?: "any" | "kubernetes" | undefined;
    }, {
        censorUsernameInLogs?: boolean | undefined;
        keyboardShortcuts?: boolean | undefined;
        feedbackDataSharingPreference?: "not_allowed" | "prompt" | "allowed" | undefined;
        backupRetention?: {
            dailyDays?: number | undefined;
            weeklyWeeks?: number | undefined;
            monthlyMonths?: number | undefined;
        } | undefined;
        executionMode?: "any" | "kubernetes" | undefined;
    }>;
    experimental: z.ZodObject<{
        enableEnvironments: z.ZodDefault<z.ZodBoolean>;
        enableIsolatedWorkspaces: z.ZodDefault<z.ZodBoolean>;
        enableStreamlinedLeftNavigation: z.ZodDefault<z.ZodBoolean>;
        enableApps: z.ZodDefault<z.ZodBoolean>;
        enablePipelines: z.ZodDefault<z.ZodBoolean>;
        enableCases: z.ZodDefault<z.ZodBoolean>;
        enableConferenceRoomChat: z.ZodDefault<z.ZodBoolean>;
        enableTaskWatchdogs: z.ZodDefault<z.ZodBoolean>;
        enableIssuePlanDecompositions: z.ZodDefault<z.ZodBoolean>;
        enableExperimentalFileViewer: z.ZodDefault<z.ZodBoolean>;
        enableCloudSync: z.ZodDefault<z.ZodBoolean>;
        enableExternalObjects: z.ZodDefault<z.ZodBoolean>;
        enableSmokeLab: z.ZodDefault<z.ZodBoolean>;
        enableBuiltInAgents: z.ZodDefault<z.ZodBoolean>;
        enableSummaries: z.ZodDefault<z.ZodBoolean>;
        enableDecisions: z.ZodDefault<z.ZodBoolean>;
        enableGoalsSidebarLink: z.ZodDefault<z.ZodBoolean>;
        enableServerInfoDebugView: z.ZodDefault<z.ZodBoolean>;
        autoRestartDevServerWhenIdle: z.ZodDefault<z.ZodBoolean>;
        enableIssueGraphLivenessAutoRecovery: z.ZodDefault<z.ZodBoolean>;
        enableWorkspaceBranchReconcileForward: z.ZodDefault<z.ZodBoolean>;
        enableWorkspaceDirtyQuarantineRepair: z.ZodDefault<z.ZodBoolean>;
        enableWorktreeRunExecution: z.ZodDefault<z.ZodBoolean>;
        worktreeRunExecutionActivatedAt: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        worktreeRunExecutionActivationInstanceId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
        issueGraphLivenessAutoRecoveryLookbackHours: z.ZodDefault<z.ZodNumber>;
    } & {
        managedKeys: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            managed: z.ZodLiteral<true>;
            managedBy: z.ZodLiteral<"paperclip-cloud">;
        }, "strict", z.ZodTypeAny, {
            managed: true;
            managedBy: "paperclip-cloud";
        }, {
            managed: true;
            managedBy: "paperclip-cloud";
        }>>>;
    }, "strict", z.ZodTypeAny, {
        enableEnvironments: boolean;
        enableIsolatedWorkspaces: boolean;
        enableStreamlinedLeftNavigation: boolean;
        enableApps: boolean;
        enablePipelines: boolean;
        enableCases: boolean;
        enableConferenceRoomChat: boolean;
        enableTaskWatchdogs: boolean;
        enableIssuePlanDecompositions: boolean;
        enableExperimentalFileViewer: boolean;
        enableCloudSync: boolean;
        enableExternalObjects: boolean;
        enableSmokeLab: boolean;
        enableBuiltInAgents: boolean;
        enableSummaries: boolean;
        enableDecisions: boolean;
        enableGoalsSidebarLink: boolean;
        enableServerInfoDebugView: boolean;
        autoRestartDevServerWhenIdle: boolean;
        enableIssueGraphLivenessAutoRecovery: boolean;
        enableWorkspaceBranchReconcileForward: boolean;
        enableWorkspaceDirtyQuarantineRepair: boolean;
        enableWorktreeRunExecution: boolean;
        worktreeRunExecutionActivatedAt: string | null;
        worktreeRunExecutionActivationInstanceId: string | null;
        issueGraphLivenessAutoRecoveryLookbackHours: number;
        managedKeys?: Record<string, {
            managed: true;
            managedBy: "paperclip-cloud";
        }> | undefined;
    }, {
        enableEnvironments?: boolean | undefined;
        enableIsolatedWorkspaces?: boolean | undefined;
        enableStreamlinedLeftNavigation?: boolean | undefined;
        enableApps?: boolean | undefined;
        enablePipelines?: boolean | undefined;
        enableCases?: boolean | undefined;
        enableConferenceRoomChat?: boolean | undefined;
        enableTaskWatchdogs?: boolean | undefined;
        enableIssuePlanDecompositions?: boolean | undefined;
        enableExperimentalFileViewer?: boolean | undefined;
        enableCloudSync?: boolean | undefined;
        enableExternalObjects?: boolean | undefined;
        enableSmokeLab?: boolean | undefined;
        enableBuiltInAgents?: boolean | undefined;
        enableSummaries?: boolean | undefined;
        enableDecisions?: boolean | undefined;
        enableGoalsSidebarLink?: boolean | undefined;
        enableServerInfoDebugView?: boolean | undefined;
        autoRestartDevServerWhenIdle?: boolean | undefined;
        enableIssueGraphLivenessAutoRecovery?: boolean | undefined;
        enableWorkspaceBranchReconcileForward?: boolean | undefined;
        enableWorkspaceDirtyQuarantineRepair?: boolean | undefined;
        enableWorktreeRunExecution?: boolean | undefined;
        worktreeRunExecutionActivatedAt?: string | null | undefined;
        worktreeRunExecutionActivationInstanceId?: string | null | undefined;
        issueGraphLivenessAutoRecoveryLookbackHours?: number | undefined;
        managedKeys?: Record<string, {
            managed: true;
            managedBy: "paperclip-cloud";
        }> | undefined;
    }>;
    createdAt: z.ZodUnion<[z.ZodDate, z.ZodString]>;
    updatedAt: z.ZodUnion<[z.ZodDate, z.ZodString]>;
}, "strict", z.ZodTypeAny, {
    general: {
        censorUsernameInLogs: boolean;
        keyboardShortcuts: boolean;
        feedbackDataSharingPreference: "not_allowed" | "prompt" | "allowed";
        backupRetention: {
            dailyDays: 3 | 7 | 14;
            weeklyWeeks: 2 | 4 | 1;
            monthlyMonths: 3 | 1 | 6;
        };
        executionMode?: "any" | "kubernetes" | undefined;
    };
    id: string;
    createdAt: string | Date;
    updatedAt: string | Date;
    defaultEnvironmentId: string | null;
    experimental: {
        enableEnvironments: boolean;
        enableIsolatedWorkspaces: boolean;
        enableStreamlinedLeftNavigation: boolean;
        enableApps: boolean;
        enablePipelines: boolean;
        enableCases: boolean;
        enableConferenceRoomChat: boolean;
        enableTaskWatchdogs: boolean;
        enableIssuePlanDecompositions: boolean;
        enableExperimentalFileViewer: boolean;
        enableCloudSync: boolean;
        enableExternalObjects: boolean;
        enableSmokeLab: boolean;
        enableBuiltInAgents: boolean;
        enableSummaries: boolean;
        enableDecisions: boolean;
        enableGoalsSidebarLink: boolean;
        enableServerInfoDebugView: boolean;
        autoRestartDevServerWhenIdle: boolean;
        enableIssueGraphLivenessAutoRecovery: boolean;
        enableWorkspaceBranchReconcileForward: boolean;
        enableWorkspaceDirtyQuarantineRepair: boolean;
        enableWorktreeRunExecution: boolean;
        worktreeRunExecutionActivatedAt: string | null;
        worktreeRunExecutionActivationInstanceId: string | null;
        issueGraphLivenessAutoRecoveryLookbackHours: number;
        managedKeys?: Record<string, {
            managed: true;
            managedBy: "paperclip-cloud";
        }> | undefined;
    };
}, {
    general: {
        censorUsernameInLogs?: boolean | undefined;
        keyboardShortcuts?: boolean | undefined;
        feedbackDataSharingPreference?: "not_allowed" | "prompt" | "allowed" | undefined;
        backupRetention?: {
            dailyDays?: number | undefined;
            weeklyWeeks?: number | undefined;
            monthlyMonths?: number | undefined;
        } | undefined;
        executionMode?: "any" | "kubernetes" | undefined;
    };
    id: string;
    createdAt: string | Date;
    updatedAt: string | Date;
    defaultEnvironmentId: string | null;
    experimental: {
        enableEnvironments?: boolean | undefined;
        enableIsolatedWorkspaces?: boolean | undefined;
        enableStreamlinedLeftNavigation?: boolean | undefined;
        enableApps?: boolean | undefined;
        enablePipelines?: boolean | undefined;
        enableCases?: boolean | undefined;
        enableConferenceRoomChat?: boolean | undefined;
        enableTaskWatchdogs?: boolean | undefined;
        enableIssuePlanDecompositions?: boolean | undefined;
        enableExperimentalFileViewer?: boolean | undefined;
        enableCloudSync?: boolean | undefined;
        enableExternalObjects?: boolean | undefined;
        enableSmokeLab?: boolean | undefined;
        enableBuiltInAgents?: boolean | undefined;
        enableSummaries?: boolean | undefined;
        enableDecisions?: boolean | undefined;
        enableGoalsSidebarLink?: boolean | undefined;
        enableServerInfoDebugView?: boolean | undefined;
        autoRestartDevServerWhenIdle?: boolean | undefined;
        enableIssueGraphLivenessAutoRecovery?: boolean | undefined;
        enableWorkspaceBranchReconcileForward?: boolean | undefined;
        enableWorkspaceDirtyQuarantineRepair?: boolean | undefined;
        enableWorktreeRunExecution?: boolean | undefined;
        worktreeRunExecutionActivatedAt?: string | null | undefined;
        worktreeRunExecutionActivationInstanceId?: string | null | undefined;
        issueGraphLivenessAutoRecoveryLookbackHours?: number | undefined;
        managedKeys?: Record<string, {
            managed: true;
            managedBy: "paperclip-cloud";
        }> | undefined;
    };
}>;
//# sourceMappingURL=instance.d.ts.map
import { z } from "zod";
export declare const environmentCustomImageTemplateKindSchema: z.ZodEnum<["snapshot", "image", "provider_template", "unknown"]>;
export declare const environmentCustomImageTemplateStatusSchema: z.ZodEnum<["active", "superseded", "revoked", "failed"]>;
export declare const environmentCustomImageSetupSessionStatusSchema: z.ZodEnum<["starting", "waiting_for_user", "capturing", "promoted", "cancelled", "timed_out", "failed"]>;
export declare const environmentCustomImageSetupConnectionTypeSchema: z.ZodEnum<["ssh", "browser_terminal", "unknown"]>;
export declare const environmentCustomImageSetupConnectionSummarySchema: z.ZodObject<{
    type: z.ZodEnum<["ssh", "browser_terminal", "unknown"]>;
    username: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    hostRedacted: z.ZodDefault<z.ZodOptional<z.ZodLiteral<true>>>;
    portRedacted: z.ZodDefault<z.ZodOptional<z.ZodLiteral<true>>>;
    label: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    instructions: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    type: "unknown" | "ssh" | "browser_terminal";
    hostRedacted: true;
    portRedacted: true;
    label?: string | null | undefined;
    instructions?: string | null | undefined;
    username?: string | null | undefined;
}, {
    type: "unknown" | "ssh" | "browser_terminal";
    label?: string | null | undefined;
    instructions?: string | null | undefined;
    username?: string | null | undefined;
    hostRedacted?: true | undefined;
    portRedacted?: true | undefined;
}>;
export type EnvironmentCustomImageSetupConnectionSummary = z.infer<typeof environmentCustomImageSetupConnectionSummarySchema>;
export declare const environmentCustomImageTemplateSchema: z.ZodObject<{
    id: z.ZodString;
    environmentId: z.ZodString;
    provider: z.ZodString;
    templateKind: z.ZodEnum<["snapshot", "image", "provider_template", "unknown"]>;
    templateRef: z.ZodNullable<z.ZodString>;
    sourceTemplateRef: z.ZodNullable<z.ZodString>;
    sourceEnvironmentConfigFingerprint: z.ZodNullable<z.ZodString>;
    status: z.ZodEnum<["active", "superseded", "revoked", "failed"]>;
    createdByUserId: z.ZodNullable<z.ZodString>;
    createdByAgentId: z.ZodNullable<z.ZodString>;
    capturedAt: z.ZodNullable<z.ZodUnion<[z.ZodDate, z.ZodString]>>;
    lastUsedAt: z.ZodNullable<z.ZodUnion<[z.ZodDate, z.ZodString]>>;
    supersededByTemplateId: z.ZodNullable<z.ZodString>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    createdAt: z.ZodUnion<[z.ZodDate, z.ZodString]>;
    updatedAt: z.ZodUnion<[z.ZodDate, z.ZodString]>;
}, "strict", z.ZodTypeAny, {
    status: "active" | "failed" | "superseded" | "revoked";
    id: string;
    createdByAgentId: string | null;
    createdByUserId: string | null;
    createdAt: string | Date;
    updatedAt: string | Date;
    environmentId: string;
    provider: string;
    lastUsedAt: string | Date | null;
    templateKind: "unknown" | "snapshot" | "image" | "provider_template";
    templateRef: string | null;
    sourceTemplateRef: string | null;
    sourceEnvironmentConfigFingerprint: string | null;
    capturedAt: string | Date | null;
    supersededByTemplateId: string | null;
    metadata?: Record<string, unknown> | null | undefined;
}, {
    status: "active" | "failed" | "superseded" | "revoked";
    id: string;
    createdByAgentId: string | null;
    createdByUserId: string | null;
    createdAt: string | Date;
    updatedAt: string | Date;
    environmentId: string;
    provider: string;
    lastUsedAt: string | Date | null;
    templateKind: "unknown" | "snapshot" | "image" | "provider_template";
    templateRef: string | null;
    sourceTemplateRef: string | null;
    sourceEnvironmentConfigFingerprint: string | null;
    capturedAt: string | Date | null;
    supersededByTemplateId: string | null;
    metadata?: Record<string, unknown> | null | undefined;
}>;
export type EnvironmentCustomImageTemplate = z.infer<typeof environmentCustomImageTemplateSchema>;
export declare const environmentCustomImageSetupSessionSchema: z.ZodObject<{
    id: z.ZodString;
    environmentId: z.ZodString;
    templateId: z.ZodNullable<z.ZodString>;
    promotedTemplateId: z.ZodNullable<z.ZodString>;
    provider: z.ZodString;
    providerLeaseId: z.ZodNullable<z.ZodString>;
    environmentLeaseId: z.ZodNullable<z.ZodString>;
    status: z.ZodEnum<["starting", "waiting_for_user", "capturing", "promoted", "cancelled", "timed_out", "failed"]>;
    startedByUserId: z.ZodNullable<z.ZodString>;
    startedByAgentId: z.ZodNullable<z.ZodString>;
    baseTemplateRef: z.ZodNullable<z.ZodString>;
    expiresAt: z.ZodNullable<z.ZodUnion<[z.ZodDate, z.ZodString]>>;
    finishedAt: z.ZodNullable<z.ZodUnion<[z.ZodDate, z.ZodString]>>;
    failureReason: z.ZodNullable<z.ZodString>;
    connectionSummary: z.ZodNullable<z.ZodObject<{
        type: z.ZodEnum<["ssh", "browser_terminal", "unknown"]>;
        username: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        hostRedacted: z.ZodDefault<z.ZodOptional<z.ZodLiteral<true>>>;
        portRedacted: z.ZodDefault<z.ZodOptional<z.ZodLiteral<true>>>;
        label: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        instructions: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        type: "unknown" | "ssh" | "browser_terminal";
        hostRedacted: true;
        portRedacted: true;
        label?: string | null | undefined;
        instructions?: string | null | undefined;
        username?: string | null | undefined;
    }, {
        type: "unknown" | "ssh" | "browser_terminal";
        label?: string | null | undefined;
        instructions?: string | null | undefined;
        username?: string | null | undefined;
        hostRedacted?: true | undefined;
        portRedacted?: true | undefined;
    }>>;
    connectionSecretRef: z.ZodNullable<z.ZodString>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    createdAt: z.ZodUnion<[z.ZodDate, z.ZodString]>;
    updatedAt: z.ZodUnion<[z.ZodDate, z.ZodString]>;
}, "strict", z.ZodTypeAny, {
    status: "cancelled" | "failed" | "starting" | "waiting_for_user" | "capturing" | "promoted" | "timed_out";
    id: string;
    createdAt: string | Date;
    updatedAt: string | Date;
    environmentId: string;
    expiresAt: string | Date | null;
    provider: string;
    templateId: string | null;
    promotedTemplateId: string | null;
    providerLeaseId: string | null;
    environmentLeaseId: string | null;
    startedByUserId: string | null;
    startedByAgentId: string | null;
    baseTemplateRef: string | null;
    finishedAt: string | Date | null;
    failureReason: string | null;
    connectionSummary: {
        type: "unknown" | "ssh" | "browser_terminal";
        hostRedacted: true;
        portRedacted: true;
        label?: string | null | undefined;
        instructions?: string | null | undefined;
        username?: string | null | undefined;
    } | null;
    connectionSecretRef: string | null;
    metadata?: Record<string, unknown> | null | undefined;
}, {
    status: "cancelled" | "failed" | "starting" | "waiting_for_user" | "capturing" | "promoted" | "timed_out";
    id: string;
    createdAt: string | Date;
    updatedAt: string | Date;
    environmentId: string;
    expiresAt: string | Date | null;
    provider: string;
    templateId: string | null;
    promotedTemplateId: string | null;
    providerLeaseId: string | null;
    environmentLeaseId: string | null;
    startedByUserId: string | null;
    startedByAgentId: string | null;
    baseTemplateRef: string | null;
    finishedAt: string | Date | null;
    failureReason: string | null;
    connectionSummary: {
        type: "unknown" | "ssh" | "browser_terminal";
        label?: string | null | undefined;
        instructions?: string | null | undefined;
        username?: string | null | undefined;
        hostRedacted?: true | undefined;
        portRedacted?: true | undefined;
    } | null;
    connectionSecretRef: string | null;
    metadata?: Record<string, unknown> | null | undefined;
}>;
export type EnvironmentCustomImageSetupSession = z.infer<typeof environmentCustomImageSetupSessionSchema>;
export declare const startEnvironmentCustomImageSetupSessionSchema: z.ZodObject<{
    templateId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    ttlSeconds: z.ZodOptional<z.ZodNumber>;
}, "strict", z.ZodTypeAny, {
    templateId?: string | null | undefined;
    ttlSeconds?: number | undefined;
}, {
    templateId?: string | null | undefined;
    ttlSeconds?: number | undefined;
}>;
export type StartEnvironmentCustomImageSetupSession = z.infer<typeof startEnvironmentCustomImageSetupSessionSchema>;
export declare const finishEnvironmentCustomImageSetupSessionSchema: z.ZodObject<{
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strict", z.ZodTypeAny, {
    metadata?: Record<string, unknown> | undefined;
}, {
    metadata?: Record<string, unknown> | undefined;
}>;
export type FinishEnvironmentCustomImageSetupSession = z.infer<typeof finishEnvironmentCustomImageSetupSessionSchema>;
export declare const cancelEnvironmentCustomImageSetupSessionSchema: z.ZodObject<{
    reason: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    reason?: string | undefined;
}, {
    reason?: string | undefined;
}>;
export type CancelEnvironmentCustomImageSetupSession = z.infer<typeof cancelEnvironmentCustomImageSetupSessionSchema>;
export declare const createEnvironmentCustomImageTerminalSessionTokenSchema: z.ZodDefault<z.ZodObject<{}, "strict", z.ZodTypeAny, {}, {}>>;
export type CreateEnvironmentCustomImageTerminalSessionToken = z.infer<typeof createEnvironmentCustomImageTerminalSessionTokenSchema>;
export declare const environmentCustomImageTerminalSessionTokenSchema: z.ZodObject<{
    id: z.ZodString;
    token: z.ZodString;
    expiresAt: z.ZodUnion<[z.ZodDate, z.ZodString]>;
    setupSessionId: z.ZodString;
    environmentId: z.ZodString;
    connectionType: z.ZodLiteral<"ssh">;
    websocketPath: z.ZodString;
}, "strict", z.ZodTypeAny, {
    id: string;
    environmentId: string;
    expiresAt: string | Date;
    token: string;
    setupSessionId: string;
    connectionType: "ssh";
    websocketPath: string;
}, {
    id: string;
    environmentId: string;
    expiresAt: string | Date;
    token: string;
    setupSessionId: string;
    connectionType: "ssh";
    websocketPath: string;
}>;
export type EnvironmentCustomImageTerminalSessionToken = z.infer<typeof environmentCustomImageTerminalSessionTokenSchema>;
//# sourceMappingURL=environment-custom-images.d.ts.map
import { z } from "zod";
export declare const toolApplicationTypeSchema: z.ZodEnum<["mcp_http", "mcp_stdio", "paperclip_plugin", "a2a"]>;
export declare const toolApplicationStatusSchema: z.ZodEnum<["draft", "active", "disabled", "archived"]>;
export declare const toolConnectionTransportSchema: z.ZodEnum<["mcp_remote", "rest_api", "local_stdio"]>;
export declare const toolConnectionAuthKindSchema: z.ZodEnum<["oauth", "api_key", "none"]>;
export declare const toolConnectionOwnershipSchema: z.ZodEnum<["platform_shared", "platform_provisioned", "customer", "dcr"]>;
export declare const connectionGrantKindSchema: z.ZodEnum<["workspace", "user"]>;
export declare const connectionGrantStatusSchema: z.ZodEnum<["active", "revoked", "expired", "needs_reauthorization"]>;
export declare const toolConnectionStatusSchema: z.ZodEnum<["draft", "active", "disabled", "archived"]>;
export declare const toolConnectionInstallTargetTypeSchema: z.ZodEnum<["company", "agent"]>;
export declare const toolCredentialPlacementSchema: z.ZodEnum<["header", "env"]>;
export declare const toolConnectionKindSchema: z.ZodEnum<["managed"]>;
export declare const toolConnectionHealthStatusSchema: z.ZodEnum<["unknown", "healthy", "degraded", "failed", "unchecked", "ok", "error", "missing_secret"]>;
export declare const toolCatalogEntryKindSchema: z.ZodEnum<["tool", "resource", "prompt"]>;
export declare const toolCatalogEntryStatusSchema: z.ZodEnum<["active", "disabled", "quarantined", "removed"]>;
export declare const toolRiskLevelSchema: z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>;
export declare const toolProfileStatusSchema: z.ZodEnum<["draft", "active", "disabled", "archived"]>;
export declare const toolProfileDefaultActionSchema: z.ZodEnum<["deny", "allow"]>;
export declare const toolProfileEntrySelectorTypeSchema: z.ZodEnum<["application", "connection", "catalog_entry", "tool_name", "risk_level"]>;
export declare const toolProfileEntryEffectSchema: z.ZodEnum<["include", "exclude"]>;
export declare const toolProfileBindingTargetTypeSchema: z.ZodEnum<["company", "agent", "project", "routine", "issue", "gateway"]>;
export declare const toolPolicyTypeSchema: z.ZodEnum<["allow", "block", "require_approval", "trust_rule", "rate_limit"]>;
export declare const toolPolicyDecisionSchema: z.ZodEnum<["allow", "deny", "require_approval", "rate_limited", "defer_runtime"]>;
export declare const toolInvocationStatusSchema: z.ZodEnum<["pending", "authorized", "denied", "awaiting_approval", "executing", "succeeded", "failed", "cancelled", "timed_out", "rate_limited"]>;
export declare const toolInvocationApprovalStateSchema: z.ZodEnum<["not_required", "required", "pending", "approved", "rejected", "expired"]>;
export declare const toolMcpGatewayStatusSchema: z.ZodEnum<["draft", "active", "disabled", "archived"]>;
export declare const toolMcpGatewayDefaultProfileModeSchema: z.ZodEnum<["gateway_only", "inherit_context_then_gateway", "gateway_then_context"]>;
export declare const toolMcpGatewayContextScopeTypeSchema: z.ZodEnum<["none", "company", "project", "routine", "issue", "agent"]>;
export declare const toolMcpGatewayTokenSubjectTypeSchema: z.ZodEnum<["gateway_client", "heartbeat_run", "board_user", "agent"]>;
export declare const toolMcpGatewayTokenActionSchema: z.ZodEnum<["tools/list", "tools/call"]>;
export declare const toolActionRequestStatusSchema: z.ZodEnum<["pending", "approved", "executing", "rejected", "expired", "cancelled", "executed", "failed"]>;
export declare const toolAuditEventTypeSchema: z.ZodEnum<["discovery", "policy_decision", "invocation_created", "call_started", "call_completed", "call_failed", "call_denied", "approval_requested", "approval_resolved", "session_revoked", "trust_rule_created", "trust_rule_revoked", "trust_rule_used", "runtime_started", "runtime_stopped", "rate_limited"]>;
export declare const toolAuditOutcomeSchema: z.ZodEnum<["pending", "success", "failure", "denied", "timeout", "cancelled"]>;
export declare const toolRuntimeKindSchema: z.ZodEnum<["remote_session", "local_stdio"]>;
export declare const toolRuntimeSlotStatusSchema: z.ZodEnum<["starting", "running", "idle", "stopped", "failed", "disabled", "error"]>;
export declare const toolRateLimitWindowKindSchema: z.ZodEnum<["minute", "hour", "day", "month"]>;
export declare const toolCredentialSecretRefSchema: z.ZodObject<{
    secretId: z.ZodString;
    versionSelector: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
    configPath: z.ZodString;
    required: z.ZodOptional<z.ZodBoolean>;
    label: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    projectionClass: z.ZodOptional<z.ZodEnum<["unclassified", "class_3_static_lease"]>>;
    projectionAllowlistKey: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    keyScope: z.ZodOptional<z.ZodString>;
    expiresAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    secretId: string;
    configPath: string;
    required?: boolean | undefined;
    label?: string | null | undefined;
    expiresAt?: string | undefined;
    projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
    projectionAllowlistKey?: string | null | undefined;
    versionSelector?: number | "latest" | undefined;
    keyScope?: string | undefined;
}, {
    secretId: string;
    configPath: string;
    required?: boolean | undefined;
    label?: string | null | undefined;
    expiresAt?: string | undefined;
    projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
    projectionAllowlistKey?: string | null | undefined;
    versionSelector?: number | "latest" | undefined;
    keyScope?: string | undefined;
}>;
export declare const mcpConnectionCredentialRefSchema: z.ZodObject<{
    name: z.ZodString;
    secretId: z.ZodString;
    version: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
    placement: z.ZodEnum<["header", "env"]>;
    key: z.ZodString;
    prefix: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    key: string;
    name: string;
    secretId: string;
    placement: "env" | "header";
    version?: number | "latest" | undefined;
    prefix?: string | null | undefined;
}, {
    key: string;
    name: string;
    secretId: string;
    placement: "env" | "header";
    version?: number | "latest" | undefined;
    prefix?: string | null | undefined;
}>;
export declare const toolTransportConfigSchema: z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>;
export declare const toolRedactedValueSummarySchema: z.ZodObject<{
    summary: z.ZodString;
    sizeBytes: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    sha256: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    redactedFields: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodString, "many">>>;
    artifactId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    summary: string;
    artifactId?: string | null | undefined;
    sizeBytes?: number | null | undefined;
    sha256?: string | null | undefined;
    redactedFields?: string[] | undefined;
}, {
    summary: string;
    artifactId?: string | null | undefined;
    sizeBytes?: number | null | undefined;
    sha256?: string | null | undefined;
    redactedFields?: string[] | undefined;
}>;
export declare const createToolApplicationSchema: z.ZodObject<{
    applicationKey: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    type: z.ZodEnum<["mcp_http", "mcp_stdio", "paperclip_plugin", "a2a"]>;
    status: z.ZodOptional<z.ZodEnum<["draft", "active", "disabled", "archived"]>>;
    pluginId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    ownerAgentId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    ownerUserId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strip", z.ZodTypeAny, {
    type: "mcp_http" | "mcp_stdio" | "paperclip_plugin" | "a2a";
    name: string;
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    ownerAgentId?: string | null | undefined;
    ownerUserId?: string | null | undefined;
    applicationKey?: string | undefined;
    pluginId?: string | null | undefined;
}, {
    type: "mcp_http" | "mcp_stdio" | "paperclip_plugin" | "a2a";
    name: string;
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    ownerAgentId?: string | null | undefined;
    ownerUserId?: string | null | undefined;
    applicationKey?: string | undefined;
    pluginId?: string | null | undefined;
}>;
export type CreateToolApplication = z.infer<typeof createToolApplicationSchema>;
export declare const updateToolApplicationSchema: z.ZodEffects<z.ZodObject<{
    applicationKey: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    type: z.ZodOptional<z.ZodEnum<["mcp_http", "mcp_stdio", "paperclip_plugin", "a2a"]>>;
    status: z.ZodOptional<z.ZodOptional<z.ZodEnum<["draft", "active", "disabled", "archived"]>>>;
    pluginId: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    ownerAgentId: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    ownerUserId: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>>;
}, "strip", z.ZodTypeAny, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    type?: "mcp_http" | "mcp_stdio" | "paperclip_plugin" | "a2a" | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    ownerAgentId?: string | null | undefined;
    ownerUserId?: string | null | undefined;
    applicationKey?: string | undefined;
    pluginId?: string | null | undefined;
}, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    type?: "mcp_http" | "mcp_stdio" | "paperclip_plugin" | "a2a" | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    ownerAgentId?: string | null | undefined;
    ownerUserId?: string | null | undefined;
    applicationKey?: string | undefined;
    pluginId?: string | null | undefined;
}>, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    type?: "mcp_http" | "mcp_stdio" | "paperclip_plugin" | "a2a" | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    ownerAgentId?: string | null | undefined;
    ownerUserId?: string | null | undefined;
    applicationKey?: string | undefined;
    pluginId?: string | null | undefined;
}, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    type?: "mcp_http" | "mcp_stdio" | "paperclip_plugin" | "a2a" | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    ownerAgentId?: string | null | undefined;
    ownerUserId?: string | null | undefined;
    applicationKey?: string | undefined;
    pluginId?: string | null | undefined;
}>;
export type UpdateToolApplication = z.infer<typeof updateToolApplicationSchema>;
export declare const createToolConnectionSchema: z.ZodObject<{
    applicationId: z.ZodOptional<z.ZodString>;
    applicationName: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    transport: z.ZodOptional<z.ZodEnum<["mcp_remote", "rest_api", "local_stdio"]>>;
    authKind: z.ZodDefault<z.ZodEnum<["oauth", "api_key", "none"]>>;
    ownership: z.ZodDefault<z.ZodEnum<["platform_shared", "platform_provisioned", "customer", "dcr"]>>;
    status: z.ZodOptional<z.ZodEnum<["draft", "active", "disabled", "archived"]>>;
    connectionKind: z.ZodDefault<z.ZodEnum<["managed"]>>;
    config: z.ZodOptional<z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>>;
    transportConfig: z.ZodDefault<z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>>;
    credentialRefs: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        secretId: z.ZodString;
        version: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
        placement: z.ZodEnum<["header", "env"]>;
        key: z.ZodString;
        prefix: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        key: string;
        name: string;
        secretId: string;
        placement: "env" | "header";
        version?: number | "latest" | undefined;
        prefix?: string | null | undefined;
    }, {
        key: string;
        name: string;
        secretId: string;
        placement: "env" | "header";
        version?: number | "latest" | undefined;
        prefix?: string | null | undefined;
    }>, "many">>;
    credentialSecretRefs: z.ZodDefault<z.ZodArray<z.ZodObject<{
        secretId: z.ZodString;
        versionSelector: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
        configPath: z.ZodString;
        required: z.ZodOptional<z.ZodBoolean>;
        label: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        projectionClass: z.ZodOptional<z.ZodEnum<["unclassified", "class_3_static_lease"]>>;
        projectionAllowlistKey: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        keyScope: z.ZodOptional<z.ZodString>;
        expiresAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }, {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }>, "many">>;
    enabled: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    name: string;
    authKind: "none" | "oauth" | "api_key";
    ownership: "platform_shared" | "platform_provisioned" | "customer" | "dcr";
    connectionKind: "managed";
    transportConfig: Record<string, unknown>;
    credentialSecretRefs: {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }[];
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    config?: Record<string, unknown> | undefined;
    enabled?: boolean | undefined;
    applicationId?: string | undefined;
    applicationName?: string | undefined;
    transport?: "local_stdio" | "mcp_remote" | "rest_api" | undefined;
    credentialRefs?: {
        key: string;
        name: string;
        secretId: string;
        placement: "env" | "header";
        version?: number | "latest" | undefined;
        prefix?: string | null | undefined;
    }[] | undefined;
}, {
    name: string;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    config?: Record<string, unknown> | undefined;
    enabled?: boolean | undefined;
    applicationId?: string | undefined;
    applicationName?: string | undefined;
    transport?: "local_stdio" | "mcp_remote" | "rest_api" | undefined;
    authKind?: "none" | "oauth" | "api_key" | undefined;
    ownership?: "platform_shared" | "platform_provisioned" | "customer" | "dcr" | undefined;
    connectionKind?: "managed" | undefined;
    transportConfig?: Record<string, unknown> | undefined;
    credentialRefs?: {
        key: string;
        name: string;
        secretId: string;
        placement: "env" | "header";
        version?: number | "latest" | undefined;
        prefix?: string | null | undefined;
    }[] | undefined;
    credentialSecretRefs?: {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }[] | undefined;
}>;
export type CreateToolConnection = z.infer<typeof createToolConnectionSchema>;
export declare const updateToolConnectionSchema: z.ZodEffects<z.ZodObject<{
    status: z.ZodOptional<z.ZodOptional<z.ZodEnum<["draft", "active", "disabled", "archived"]>>>;
    config: z.ZodOptional<z.ZodOptional<z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>>>;
    name: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodOptional<z.ZodBoolean>>;
    applicationName: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    transport: z.ZodOptional<z.ZodOptional<z.ZodEnum<["mcp_remote", "rest_api", "local_stdio"]>>>;
    authKind: z.ZodOptional<z.ZodDefault<z.ZodEnum<["oauth", "api_key", "none"]>>>;
    ownership: z.ZodOptional<z.ZodDefault<z.ZodEnum<["platform_shared", "platform_provisioned", "customer", "dcr"]>>>;
    connectionKind: z.ZodOptional<z.ZodDefault<z.ZodEnum<["managed"]>>>;
    transportConfig: z.ZodOptional<z.ZodDefault<z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>>>;
    credentialRefs: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        secretId: z.ZodString;
        version: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
        placement: z.ZodEnum<["header", "env"]>;
        key: z.ZodString;
        prefix: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        key: string;
        name: string;
        secretId: string;
        placement: "env" | "header";
        version?: number | "latest" | undefined;
        prefix?: string | null | undefined;
    }, {
        key: string;
        name: string;
        secretId: string;
        placement: "env" | "header";
        version?: number | "latest" | undefined;
        prefix?: string | null | undefined;
    }>, "many">>>;
    credentialSecretRefs: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodObject<{
        secretId: z.ZodString;
        versionSelector: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
        configPath: z.ZodString;
        required: z.ZodOptional<z.ZodBoolean>;
        label: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        projectionClass: z.ZodOptional<z.ZodEnum<["unclassified", "class_3_static_lease"]>>;
        projectionAllowlistKey: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        keyScope: z.ZodOptional<z.ZodString>;
        expiresAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }, {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }>, "many">>>;
}, "strip", z.ZodTypeAny, {
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    config?: Record<string, unknown> | undefined;
    name?: string | undefined;
    enabled?: boolean | undefined;
    applicationName?: string | undefined;
    transport?: "local_stdio" | "mcp_remote" | "rest_api" | undefined;
    authKind?: "none" | "oauth" | "api_key" | undefined;
    ownership?: "platform_shared" | "platform_provisioned" | "customer" | "dcr" | undefined;
    connectionKind?: "managed" | undefined;
    transportConfig?: Record<string, unknown> | undefined;
    credentialRefs?: {
        key: string;
        name: string;
        secretId: string;
        placement: "env" | "header";
        version?: number | "latest" | undefined;
        prefix?: string | null | undefined;
    }[] | undefined;
    credentialSecretRefs?: {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }[] | undefined;
}, {
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    config?: Record<string, unknown> | undefined;
    name?: string | undefined;
    enabled?: boolean | undefined;
    applicationName?: string | undefined;
    transport?: "local_stdio" | "mcp_remote" | "rest_api" | undefined;
    authKind?: "none" | "oauth" | "api_key" | undefined;
    ownership?: "platform_shared" | "platform_provisioned" | "customer" | "dcr" | undefined;
    connectionKind?: "managed" | undefined;
    transportConfig?: Record<string, unknown> | undefined;
    credentialRefs?: {
        key: string;
        name: string;
        secretId: string;
        placement: "env" | "header";
        version?: number | "latest" | undefined;
        prefix?: string | null | undefined;
    }[] | undefined;
    credentialSecretRefs?: {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }[] | undefined;
}>, {
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    config?: Record<string, unknown> | undefined;
    name?: string | undefined;
    enabled?: boolean | undefined;
    applicationName?: string | undefined;
    transport?: "local_stdio" | "mcp_remote" | "rest_api" | undefined;
    authKind?: "none" | "oauth" | "api_key" | undefined;
    ownership?: "platform_shared" | "platform_provisioned" | "customer" | "dcr" | undefined;
    connectionKind?: "managed" | undefined;
    transportConfig?: Record<string, unknown> | undefined;
    credentialRefs?: {
        key: string;
        name: string;
        secretId: string;
        placement: "env" | "header";
        version?: number | "latest" | undefined;
        prefix?: string | null | undefined;
    }[] | undefined;
    credentialSecretRefs?: {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }[] | undefined;
}, {
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    config?: Record<string, unknown> | undefined;
    name?: string | undefined;
    enabled?: boolean | undefined;
    applicationName?: string | undefined;
    transport?: "local_stdio" | "mcp_remote" | "rest_api" | undefined;
    authKind?: "none" | "oauth" | "api_key" | undefined;
    ownership?: "platform_shared" | "platform_provisioned" | "customer" | "dcr" | undefined;
    connectionKind?: "managed" | undefined;
    transportConfig?: Record<string, unknown> | undefined;
    credentialRefs?: {
        key: string;
        name: string;
        secretId: string;
        placement: "env" | "header";
        version?: number | "latest" | undefined;
        prefix?: string | null | undefined;
    }[] | undefined;
    credentialSecretRefs?: {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }[] | undefined;
}>;
export type UpdateToolConnection = z.infer<typeof updateToolConnectionSchema>;
export declare const connectionGrantSchema: z.ZodEffects<z.ZodObject<{
    id: z.ZodString;
    companyId: z.ZodString;
    connectionId: z.ZodString;
    kind: z.ZodEnum<["workspace", "user"]>;
    subjectUserId: z.ZodNullable<z.ZodString>;
    providerTenant: z.ZodNullable<z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        externalId: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name?: string | undefined;
        externalId?: string | undefined;
    }, {
        name?: string | undefined;
        externalId?: string | undefined;
    }>>;
    credentialSecretRefs: z.ZodArray<z.ZodObject<{
        secretId: z.ZodString;
        versionSelector: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
        configPath: z.ZodString;
        required: z.ZodOptional<z.ZodBoolean>;
        label: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        projectionClass: z.ZodOptional<z.ZodEnum<["unclassified", "class_3_static_lease"]>>;
        projectionAllowlistKey: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        keyScope: z.ZodOptional<z.ZodString>;
        expiresAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }, {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }>, "many">;
    status: z.ZodEnum<["active", "revoked", "expired", "needs_reauthorization"]>;
    isDefault: z.ZodBoolean;
    createdByAgentId: z.ZodNullable<z.ZodString>;
    createdByUserId: z.ZodNullable<z.ZodString>;
    revokedAt: z.ZodNullable<z.ZodDate>;
    revokedByAgentId: z.ZodNullable<z.ZodString>;
    revokedByUserId: z.ZodNullable<z.ZodString>;
    lastUsedAt: z.ZodNullable<z.ZodDate>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    companyId: string;
    status: "active" | "expired" | "revoked" | "needs_reauthorization";
    kind: "user" | "workspace";
    id: string;
    createdByAgentId: string | null;
    createdByUserId: string | null;
    createdAt: Date;
    updatedAt: Date;
    connectionId: string;
    isDefault: boolean;
    credentialSecretRefs: {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }[];
    subjectUserId: string | null;
    providerTenant: {
        name?: string | undefined;
        externalId?: string | undefined;
    } | null;
    revokedAt: Date | null;
    revokedByAgentId: string | null;
    revokedByUserId: string | null;
    lastUsedAt: Date | null;
}, {
    companyId: string;
    status: "active" | "expired" | "revoked" | "needs_reauthorization";
    kind: "user" | "workspace";
    id: string;
    createdByAgentId: string | null;
    createdByUserId: string | null;
    createdAt: Date;
    updatedAt: Date;
    connectionId: string;
    isDefault: boolean;
    credentialSecretRefs: {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }[];
    subjectUserId: string | null;
    providerTenant: {
        name?: string | undefined;
        externalId?: string | undefined;
    } | null;
    revokedAt: Date | null;
    revokedByAgentId: string | null;
    revokedByUserId: string | null;
    lastUsedAt: Date | null;
}>, {
    companyId: string;
    status: "active" | "expired" | "revoked" | "needs_reauthorization";
    kind: "user" | "workspace";
    id: string;
    createdByAgentId: string | null;
    createdByUserId: string | null;
    createdAt: Date;
    updatedAt: Date;
    connectionId: string;
    isDefault: boolean;
    credentialSecretRefs: {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }[];
    subjectUserId: string | null;
    providerTenant: {
        name?: string | undefined;
        externalId?: string | undefined;
    } | null;
    revokedAt: Date | null;
    revokedByAgentId: string | null;
    revokedByUserId: string | null;
    lastUsedAt: Date | null;
}, {
    companyId: string;
    status: "active" | "expired" | "revoked" | "needs_reauthorization";
    kind: "user" | "workspace";
    id: string;
    createdByAgentId: string | null;
    createdByUserId: string | null;
    createdAt: Date;
    updatedAt: Date;
    connectionId: string;
    isDefault: boolean;
    credentialSecretRefs: {
        secretId: string;
        configPath: string;
        required?: boolean | undefined;
        label?: string | null | undefined;
        expiresAt?: string | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
        versionSelector?: number | "latest" | undefined;
        keyScope?: string | undefined;
    }[];
    subjectUserId: string | null;
    providerTenant: {
        name?: string | undefined;
        externalId?: string | undefined;
    } | null;
    revokedAt: Date | null;
    revokedByAgentId: string | null;
    revokedByUserId: string | null;
    lastUsedAt: Date | null;
}>;
export declare const putToolConnectionInstallsSchema: z.ZodObject<{
    installs: z.ZodArray<z.ZodObject<{
        targetType: z.ZodEnum<["company", "agent"]>;
        targetId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        targetType: "agent" | "company";
        targetId: string;
    }, {
        targetType: "agent" | "company";
        targetId: string;
    }>, "many">;
}, "strict", z.ZodTypeAny, {
    installs: {
        targetType: "agent" | "company";
        targetId: string;
    }[];
}, {
    installs: {
        targetType: "agent" | "company";
        targetId: string;
    }[];
}>;
export type PutToolConnectionInstalls = z.infer<typeof putToolConnectionInstallsSchema>;
export declare const connectionTokenIssuancePathSchema: z.ZodEnum<["exchange", "oauth_access", "static"]>;
export declare const connectionTokenScopeSchema: z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodString, "many">]>;
export declare const connectionTokenSubjectSchema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
    type: z.ZodLiteral<"app">;
}, "strict", z.ZodTypeAny, {
    type: "app";
}, {
    type: "app";
}>, z.ZodObject<{
    type: z.ZodLiteral<"user">;
    userId: z.ZodString;
}, "strict", z.ZodTypeAny, {
    userId: string;
    type: "user";
}, {
    userId: string;
    type: "user";
}>]>;
export declare const connectionTokenRequestSchema: z.ZodObject<{
    subject: z.ZodDefault<z.ZodOptional<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
        type: z.ZodLiteral<"app">;
    }, "strict", z.ZodTypeAny, {
        type: "app";
    }, {
        type: "app";
    }>, z.ZodObject<{
        type: z.ZodLiteral<"user">;
        userId: z.ZodString;
    }, "strict", z.ZodTypeAny, {
        userId: string;
        type: "user";
    }, {
        userId: string;
        type: "user";
    }>]>>>;
    scope: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodString, "many">]>>;
    requestedTtlSeconds: z.ZodOptional<z.ZodNumber>;
    grantId: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    subject: {
        type: "app";
    } | {
        userId: string;
        type: "user";
    };
    scope?: string | string[] | undefined;
    requestedTtlSeconds?: number | undefined;
    grantId?: string | undefined;
}, {
    scope?: string | string[] | undefined;
    subject?: {
        type: "app";
    } | {
        userId: string;
        type: "user";
    } | undefined;
    requestedTtlSeconds?: number | undefined;
    grantId?: string | undefined;
}>;
export declare const startConnectionAuthorizationSchema: z.ZodObject<{
    subjectUserId: z.ZodString;
    scopes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    returnTo: z.ZodOptional<z.ZodString>;
}, "strict", z.ZodTypeAny, {
    subjectUserId: string;
    scopes?: string[] | undefined;
    returnTo?: string | undefined;
}, {
    subjectUserId: string;
    scopes?: string[] | undefined;
    returnTo?: string | undefined;
}>;
export type ConnectionTokenRequestInput = z.infer<typeof connectionTokenRequestSchema>;
export declare const toolStdioTemplateToolSchema: z.ZodObject<{
    name: z.ZodString;
    title: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    inputSchema: z.ZodNullable<z.ZodOptional<z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>>>;
    annotations: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    title?: string | null | undefined;
    description?: string | null | undefined;
    inputSchema?: Record<string, unknown> | null | undefined;
    annotations?: Record<string, unknown> | null | undefined;
}, {
    name: string;
    title?: string | null | undefined;
    description?: string | null | undefined;
    inputSchema?: Record<string, unknown> | null | undefined;
    annotations?: Record<string, unknown> | null | undefined;
}>;
export declare const createToolStdioCommandTemplateSchema: z.ZodObject<{
    templateId: z.ZodString;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    command: z.ZodString;
    args: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    envKeys: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    tools: z.ZodDefault<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        title: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        inputSchema: z.ZodNullable<z.ZodOptional<z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>>>;
        annotations: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        title?: string | null | undefined;
        description?: string | null | undefined;
        inputSchema?: Record<string, unknown> | null | undefined;
        annotations?: Record<string, unknown> | null | undefined;
    }, {
        name: string;
        title?: string | null | undefined;
        description?: string | null | undefined;
        inputSchema?: Record<string, unknown> | null | undefined;
        annotations?: Record<string, unknown> | null | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    name: string;
    tools: {
        name: string;
        title?: string | null | undefined;
        description?: string | null | undefined;
        inputSchema?: Record<string, unknown> | null | undefined;
        annotations?: Record<string, unknown> | null | undefined;
    }[];
    templateId: string;
    command: string;
    args: string[];
    envKeys: string[];
    description?: string | null | undefined;
}, {
    name: string;
    templateId: string;
    command: string;
    description?: string | null | undefined;
    tools?: {
        name: string;
        title?: string | null | undefined;
        description?: string | null | undefined;
        inputSchema?: Record<string, unknown> | null | undefined;
        annotations?: Record<string, unknown> | null | undefined;
    }[] | undefined;
    args?: string[] | undefined;
    envKeys?: string[] | undefined;
}>;
export type CreateToolStdioCommandTemplate = z.infer<typeof createToolStdioCommandTemplateSchema>;
export declare const disableToolStdioCommandTemplateSchema: z.ZodObject<{
    reason: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    reason?: string | null | undefined;
}, {
    reason?: string | null | undefined;
}>;
export type DisableToolStdioCommandTemplate = z.infer<typeof disableToolStdioCommandTemplateSchema>;
export declare const connectToolAppSchema: z.ZodEffects<z.ZodObject<{
    galleryKey: z.ZodOptional<z.ZodString>;
    link: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    credentialValues: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    configValues: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    applicationId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    link?: string | undefined;
    name?: string | undefined;
    applicationId?: string | undefined;
    galleryKey?: string | undefined;
    credentialValues?: Record<string, string> | undefined;
    configValues?: Record<string, unknown> | undefined;
}, {
    link?: string | undefined;
    name?: string | undefined;
    applicationId?: string | undefined;
    galleryKey?: string | undefined;
    credentialValues?: Record<string, string> | undefined;
    configValues?: Record<string, unknown> | undefined;
}>, {
    link?: string | undefined;
    name?: string | undefined;
    applicationId?: string | undefined;
    galleryKey?: string | undefined;
    credentialValues?: Record<string, string> | undefined;
    configValues?: Record<string, unknown> | undefined;
}, {
    link?: string | undefined;
    name?: string | undefined;
    applicationId?: string | undefined;
    galleryKey?: string | undefined;
    credentialValues?: Record<string, string> | undefined;
    configValues?: Record<string, unknown> | undefined;
}>;
export type ConnectToolApp = z.infer<typeof connectToolAppSchema>;
export declare const reconnectToolAppSchema: z.ZodObject<{
    credentialValues: z.ZodRecord<z.ZodString, z.ZodString>;
}, "strip", z.ZodTypeAny, {
    credentialValues: Record<string, string>;
}, {
    credentialValues: Record<string, string>;
}>;
export type ReconnectToolApp = z.infer<typeof reconnectToolAppSchema>;
export declare const finishToolAppSchema: z.ZodObject<{
    enabledCatalogEntryIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    askFirstCatalogEntryIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    access: z.ZodUnion<[z.ZodLiteral<"all_agents">, z.ZodObject<{
        agentIds: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        agentIds: string[];
    }, {
        agentIds: string[];
    }>]>;
}, "strip", z.ZodTypeAny, {
    access: "all_agents" | {
        agentIds: string[];
    };
    enabledCatalogEntryIds: string[];
    askFirstCatalogEntryIds: string[];
}, {
    access: "all_agents" | {
        agentIds: string[];
    };
    enabledCatalogEntryIds?: string[] | undefined;
    askFirstCatalogEntryIds?: string[] | undefined;
}>;
export type FinishToolApp = z.infer<typeof finishToolAppSchema>;
export declare const upsertToolCatalogEntrySchema: z.ZodObject<{
    applicationId: z.ZodString;
    connectionId: z.ZodString;
    entryKind: z.ZodDefault<z.ZodEnum<["tool", "resource", "prompt"]>>;
    toolName: z.ZodString;
    title: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    inputSchema: z.ZodNullable<z.ZodOptional<z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>>>;
    outputSchema: z.ZodNullable<z.ZodOptional<z.ZodEffects<z.ZodRecord<z.ZodString, z.ZodUnknown>, Record<string, unknown>, Record<string, unknown>>>>;
    annotations: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    riskLevel: z.ZodDefault<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>>;
    isReadOnly: z.ZodDefault<z.ZodBoolean>;
    isWrite: z.ZodDefault<z.ZodBoolean>;
    isDestructive: z.ZodDefault<z.ZodBoolean>;
    status: z.ZodDefault<z.ZodEnum<["active", "disabled", "quarantined", "removed"]>>;
    version: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    schemaHash: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    status: "active" | "disabled" | "quarantined" | "removed";
    applicationId: string;
    connectionId: string;
    toolName: string;
    riskLevel: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive";
    entryKind: "tool" | "resource" | "prompt";
    isReadOnly: boolean;
    isWrite: boolean;
    isDestructive: boolean;
    title?: string | null | undefined;
    description?: string | null | undefined;
    version?: string | null | undefined;
    inputSchema?: Record<string, unknown> | null | undefined;
    annotations?: Record<string, unknown> | null | undefined;
    outputSchema?: Record<string, unknown> | null | undefined;
    schemaHash?: string | null | undefined;
}, {
    applicationId: string;
    connectionId: string;
    toolName: string;
    title?: string | null | undefined;
    description?: string | null | undefined;
    status?: "active" | "disabled" | "quarantined" | "removed" | undefined;
    riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
    version?: string | null | undefined;
    inputSchema?: Record<string, unknown> | null | undefined;
    annotations?: Record<string, unknown> | null | undefined;
    entryKind?: "tool" | "resource" | "prompt" | undefined;
    outputSchema?: Record<string, unknown> | null | undefined;
    isReadOnly?: boolean | undefined;
    isWrite?: boolean | undefined;
    isDestructive?: boolean | undefined;
    schemaHash?: string | null | undefined;
}>;
export type UpsertToolCatalogEntry = z.infer<typeof upsertToolCatalogEntrySchema>;
export declare const createToolProfileSchema: z.ZodObject<{
    profileKey: z.ZodString;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    status: z.ZodDefault<z.ZodEnum<["draft", "active", "disabled", "archived"]>>;
    defaultAction: z.ZodDefault<z.ZodEnum<["deny", "allow"]>>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strip", z.ZodTypeAny, {
    status: "active" | "archived" | "disabled" | "draft";
    name: string;
    profileKey: string;
    defaultAction: "deny" | "allow";
    description?: string | null | undefined;
    metadata?: Record<string, unknown> | null | undefined;
}, {
    name: string;
    profileKey: string;
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    defaultAction?: "deny" | "allow" | undefined;
}>;
export type CreateToolProfile = z.infer<typeof createToolProfileSchema>;
export declare const updateToolProfileSchema: z.ZodEffects<z.ZodObject<{
    profileKey: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<["draft", "active", "disabled", "archived"]>>>;
    defaultAction: z.ZodOptional<z.ZodDefault<z.ZodEnum<["deny", "allow"]>>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>>;
}, "strip", z.ZodTypeAny, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileKey?: string | undefined;
    defaultAction?: "deny" | "allow" | undefined;
}, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileKey?: string | undefined;
    defaultAction?: "deny" | "allow" | undefined;
}>, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileKey?: string | undefined;
    defaultAction?: "deny" | "allow" | undefined;
}, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileKey?: string | undefined;
    defaultAction?: "deny" | "allow" | undefined;
}>;
export type UpdateToolProfile = z.infer<typeof updateToolProfileSchema>;
export declare const createToolProfileEntrySchema: z.ZodObject<{
    profileId: z.ZodString;
    selectorType: z.ZodEnum<["application", "connection", "catalog_entry", "tool_name", "risk_level"]>;
    effect: z.ZodDefault<z.ZodEnum<["include", "exclude"]>>;
    applicationId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    connectionId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    catalogEntryId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    toolName: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    riskLevel: z.ZodNullable<z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>>>;
    conditions: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strip", z.ZodTypeAny, {
    profileId: string;
    selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
    effect: "include" | "exclude";
    applicationId?: string | null | undefined;
    connectionId?: string | null | undefined;
    catalogEntryId?: string | null | undefined;
    toolName?: string | null | undefined;
    riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
    conditions?: Record<string, unknown> | null | undefined;
}, {
    profileId: string;
    selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
    applicationId?: string | null | undefined;
    connectionId?: string | null | undefined;
    catalogEntryId?: string | null | undefined;
    toolName?: string | null | undefined;
    riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
    effect?: "include" | "exclude" | undefined;
    conditions?: Record<string, unknown> | null | undefined;
}>;
export type CreateToolProfileEntry = z.infer<typeof createToolProfileEntrySchema>;
export declare const createToolProfileEntryForProfileSchema: z.ZodObject<Omit<{
    profileId: z.ZodString;
    selectorType: z.ZodEnum<["application", "connection", "catalog_entry", "tool_name", "risk_level"]>;
    effect: z.ZodDefault<z.ZodEnum<["include", "exclude"]>>;
    applicationId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    connectionId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    catalogEntryId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    toolName: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    riskLevel: z.ZodNullable<z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>>>;
    conditions: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "profileId">, "strip", z.ZodTypeAny, {
    selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
    effect: "include" | "exclude";
    applicationId?: string | null | undefined;
    connectionId?: string | null | undefined;
    catalogEntryId?: string | null | undefined;
    toolName?: string | null | undefined;
    riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
    conditions?: Record<string, unknown> | null | undefined;
}, {
    selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
    applicationId?: string | null | undefined;
    connectionId?: string | null | undefined;
    catalogEntryId?: string | null | undefined;
    toolName?: string | null | undefined;
    riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
    effect?: "include" | "exclude" | undefined;
    conditions?: Record<string, unknown> | null | undefined;
}>;
export type CreateToolProfileEntryForProfile = z.infer<typeof createToolProfileEntryForProfileSchema>;
export declare const updateToolProfileEntrySchema: z.ZodEffects<z.ZodObject<{
    applicationId: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    connectionId: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    catalogEntryId: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    toolName: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    riskLevel: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>>>>;
    selectorType: z.ZodOptional<z.ZodEnum<["application", "connection", "catalog_entry", "tool_name", "risk_level"]>>;
    effect: z.ZodOptional<z.ZodDefault<z.ZodEnum<["include", "exclude"]>>>;
    conditions: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>>;
}, "strip", z.ZodTypeAny, {
    applicationId?: string | null | undefined;
    connectionId?: string | null | undefined;
    catalogEntryId?: string | null | undefined;
    toolName?: string | null | undefined;
    riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
    selectorType?: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level" | undefined;
    effect?: "include" | "exclude" | undefined;
    conditions?: Record<string, unknown> | null | undefined;
}, {
    applicationId?: string | null | undefined;
    connectionId?: string | null | undefined;
    catalogEntryId?: string | null | undefined;
    toolName?: string | null | undefined;
    riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
    selectorType?: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level" | undefined;
    effect?: "include" | "exclude" | undefined;
    conditions?: Record<string, unknown> | null | undefined;
}>, {
    applicationId?: string | null | undefined;
    connectionId?: string | null | undefined;
    catalogEntryId?: string | null | undefined;
    toolName?: string | null | undefined;
    riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
    selectorType?: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level" | undefined;
    effect?: "include" | "exclude" | undefined;
    conditions?: Record<string, unknown> | null | undefined;
}, {
    applicationId?: string | null | undefined;
    connectionId?: string | null | undefined;
    catalogEntryId?: string | null | undefined;
    toolName?: string | null | undefined;
    riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
    selectorType?: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level" | undefined;
    effect?: "include" | "exclude" | undefined;
    conditions?: Record<string, unknown> | null | undefined;
}>;
export type UpdateToolProfileEntry = z.infer<typeof updateToolProfileEntrySchema>;
export declare const createToolProfileWithEntriesSchema: z.ZodObject<{
    profileKey: z.ZodString;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    status: z.ZodDefault<z.ZodEnum<["draft", "active", "disabled", "archived"]>>;
    defaultAction: z.ZodDefault<z.ZodEnum<["deny", "allow"]>>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
} & {
    entries: z.ZodOptional<z.ZodArray<z.ZodObject<Omit<{
        profileId: z.ZodString;
        selectorType: z.ZodEnum<["application", "connection", "catalog_entry", "tool_name", "risk_level"]>;
        effect: z.ZodDefault<z.ZodEnum<["include", "exclude"]>>;
        applicationId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        connectionId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        catalogEntryId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        toolName: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        riskLevel: z.ZodNullable<z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>>>;
        conditions: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    }, "profileId">, "strip", z.ZodTypeAny, {
        selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
        effect: "include" | "exclude";
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        toolName?: string | null | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
        conditions?: Record<string, unknown> | null | undefined;
    }, {
        selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        toolName?: string | null | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
        effect?: "include" | "exclude" | undefined;
        conditions?: Record<string, unknown> | null | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    status: "active" | "archived" | "disabled" | "draft";
    name: string;
    profileKey: string;
    defaultAction: "deny" | "allow";
    description?: string | null | undefined;
    entries?: {
        selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
        effect: "include" | "exclude";
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        toolName?: string | null | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
        conditions?: Record<string, unknown> | null | undefined;
    }[] | undefined;
    metadata?: Record<string, unknown> | null | undefined;
}, {
    name: string;
    profileKey: string;
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    entries?: {
        selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        toolName?: string | null | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
        effect?: "include" | "exclude" | undefined;
        conditions?: Record<string, unknown> | null | undefined;
    }[] | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    defaultAction?: "deny" | "allow" | undefined;
}>;
export type CreateToolProfileWithEntries = z.infer<typeof createToolProfileWithEntriesSchema>;
export declare const duplicateToolProfileSchema: z.ZodObject<{
    name: z.ZodString;
    includeAssignments: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    name: string;
    includeAssignments: boolean;
}, {
    name: string;
    includeAssignments?: boolean | undefined;
}>;
export type DuplicateToolProfile = z.infer<typeof duplicateToolProfileSchema>;
export declare const updateToolProfileWithEntriesSchema: z.ZodEffects<z.ZodObject<{
    profileKey: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    status: z.ZodOptional<z.ZodDefault<z.ZodEnum<["draft", "active", "disabled", "archived"]>>>;
    defaultAction: z.ZodOptional<z.ZodDefault<z.ZodEnum<["deny", "allow"]>>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>>;
} & {
    entries: z.ZodOptional<z.ZodArray<z.ZodObject<Omit<{
        profileId: z.ZodString;
        selectorType: z.ZodEnum<["application", "connection", "catalog_entry", "tool_name", "risk_level"]>;
        effect: z.ZodDefault<z.ZodEnum<["include", "exclude"]>>;
        applicationId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        connectionId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        catalogEntryId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        toolName: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        riskLevel: z.ZodNullable<z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>>>;
        conditions: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    }, "profileId">, "strip", z.ZodTypeAny, {
        selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
        effect: "include" | "exclude";
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        toolName?: string | null | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
        conditions?: Record<string, unknown> | null | undefined;
    }, {
        selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        toolName?: string | null | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
        effect?: "include" | "exclude" | undefined;
        conditions?: Record<string, unknown> | null | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    entries?: {
        selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
        effect: "include" | "exclude";
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        toolName?: string | null | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
        conditions?: Record<string, unknown> | null | undefined;
    }[] | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileKey?: string | undefined;
    defaultAction?: "deny" | "allow" | undefined;
}, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    entries?: {
        selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        toolName?: string | null | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
        effect?: "include" | "exclude" | undefined;
        conditions?: Record<string, unknown> | null | undefined;
    }[] | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileKey?: string | undefined;
    defaultAction?: "deny" | "allow" | undefined;
}>, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    entries?: {
        selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
        effect: "include" | "exclude";
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        toolName?: string | null | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
        conditions?: Record<string, unknown> | null | undefined;
    }[] | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileKey?: string | undefined;
    defaultAction?: "deny" | "allow" | undefined;
}, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    entries?: {
        selectorType: "application" | "connection" | "catalog_entry" | "tool_name" | "risk_level";
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        toolName?: string | null | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | null | undefined;
        effect?: "include" | "exclude" | undefined;
        conditions?: Record<string, unknown> | null | undefined;
    }[] | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileKey?: string | undefined;
    defaultAction?: "deny" | "allow" | undefined;
}>;
export type UpdateToolProfileWithEntries = z.infer<typeof updateToolProfileWithEntriesSchema>;
export declare const reviewToolProfileNewToolsSchema: z.ZodObject<{
    decisions: z.ZodArray<z.ZodObject<{
        catalogEntryId: z.ZodString;
        decision: z.ZodEnum<["allow", "keep_blocked"]>;
    }, "strip", z.ZodTypeAny, {
        catalogEntryId: string;
        decision: "allow" | "keep_blocked";
    }, {
        catalogEntryId: string;
        decision: "allow" | "keep_blocked";
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    decisions: {
        catalogEntryId: string;
        decision: "allow" | "keep_blocked";
    }[];
}, {
    decisions: {
        catalogEntryId: string;
        decision: "allow" | "keep_blocked";
    }[];
}>;
export type ReviewToolProfileNewTools = z.infer<typeof reviewToolProfileNewToolsSchema>;
export declare const deleteToolProfileSchema: z.ZodDefault<z.ZodObject<{
    force: z.ZodDefault<z.ZodBoolean>;
    reassignToProfileId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    force: boolean;
    reassignToProfileId?: string | undefined;
}, {
    force?: boolean | undefined;
    reassignToProfileId?: string | undefined;
}>>;
export type DeleteToolProfile = z.infer<typeof deleteToolProfileSchema>;
export declare const createToolProfileBindingSchema: z.ZodObject<{
    profileId: z.ZodString;
    targetType: z.ZodEnum<["company", "agent", "project", "routine", "issue", "gateway"]>;
    targetId: z.ZodString;
    priority: z.ZodDefault<z.ZodNumber>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strip", z.ZodTypeAny, {
    priority: number;
    targetType: "project" | "agent" | "company" | "routine" | "issue" | "gateway";
    targetId: string;
    profileId: string;
    metadata?: Record<string, unknown> | null | undefined;
}, {
    targetType: "project" | "agent" | "company" | "routine" | "issue" | "gateway";
    targetId: string;
    profileId: string;
    priority?: number | undefined;
    metadata?: Record<string, unknown> | null | undefined;
}>;
export type CreateToolProfileBinding = z.infer<typeof createToolProfileBindingSchema>;
export declare const createToolProfileBindingForProfileSchema: z.ZodObject<Omit<{
    profileId: z.ZodString;
    targetType: z.ZodEnum<["company", "agent", "project", "routine", "issue", "gateway"]>;
    targetId: z.ZodString;
    priority: z.ZodDefault<z.ZodNumber>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "profileId">, "strip", z.ZodTypeAny, {
    priority: number;
    targetType: "project" | "agent" | "company" | "routine" | "issue" | "gateway";
    targetId: string;
    metadata?: Record<string, unknown> | null | undefined;
}, {
    targetType: "project" | "agent" | "company" | "routine" | "issue" | "gateway";
    targetId: string;
    priority?: number | undefined;
    metadata?: Record<string, unknown> | null | undefined;
}>;
export type CreateToolProfileBindingForProfile = z.infer<typeof createToolProfileBindingForProfileSchema>;
export declare const unbindToolProfileBindingSchema: z.ZodObject<Pick<Omit<{
    profileId: z.ZodString;
    targetType: z.ZodEnum<["company", "agent", "project", "routine", "issue", "gateway"]>;
    targetId: z.ZodString;
    priority: z.ZodDefault<z.ZodNumber>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "profileId">, "targetType" | "targetId">, "strip", z.ZodTypeAny, {
    targetType: "project" | "agent" | "company" | "routine" | "issue" | "gateway";
    targetId: string;
}, {
    targetType: "project" | "agent" | "company" | "routine" | "issue" | "gateway";
    targetId: string;
}>;
export type UnbindToolProfileBinding = z.infer<typeof unbindToolProfileBindingSchema>;
export declare const toolMcpGatewayAuthConfigSchema: z.ZodObject<{
    version: z.ZodDefault<z.ZodLiteral<1>>;
    bearer: z.ZodDefault<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        tokenPrefix: z.ZodDefault<z.ZodLiteral<"pcgw">>;
        defaultTtlSeconds: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
        requireFiniteExpiry: z.ZodDefault<z.ZodBoolean>;
        longLivedTokenRequiresOverride: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        defaultTtlSeconds: number | null;
        tokenPrefix: "pcgw";
        requireFiniteExpiry: boolean;
        longLivedTokenRequiresOverride: boolean;
    }, {
        enabled?: boolean | undefined;
        defaultTtlSeconds?: number | null | undefined;
        tokenPrefix?: "pcgw" | undefined;
        requireFiniteExpiry?: boolean | undefined;
        longLivedTokenRequiresOverride?: boolean | undefined;
    }>>;
    oauth: z.ZodDefault<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodLiteral<false>>;
        reservedFor: z.ZodDefault<z.ZodLiteral<"v1_5">>;
        protectedResourceMetadataPath: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        dynamicClientRegistration: z.ZodOptional<z.ZodLiteral<false>>;
        authorizationCodePkce: z.ZodOptional<z.ZodLiteral<false>>;
    }, "strip", z.ZodTypeAny, {
        enabled: false;
        reservedFor: "v1_5";
        protectedResourceMetadataPath?: string | null | undefined;
        dynamicClientRegistration?: false | undefined;
        authorizationCodePkce?: false | undefined;
    }, {
        enabled?: false | undefined;
        reservedFor?: "v1_5" | undefined;
        protectedResourceMetadataPath?: string | null | undefined;
        dynamicClientRegistration?: false | undefined;
        authorizationCodePkce?: false | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    bearer: {
        enabled: boolean;
        defaultTtlSeconds: number | null;
        tokenPrefix: "pcgw";
        requireFiniteExpiry: boolean;
        longLivedTokenRequiresOverride: boolean;
    };
    oauth: {
        enabled: false;
        reservedFor: "v1_5";
        protectedResourceMetadataPath?: string | null | undefined;
        dynamicClientRegistration?: false | undefined;
        authorizationCodePkce?: false | undefined;
    };
    version: 1;
}, {
    bearer?: {
        enabled?: boolean | undefined;
        defaultTtlSeconds?: number | null | undefined;
        tokenPrefix?: "pcgw" | undefined;
        requireFiniteExpiry?: boolean | undefined;
        longLivedTokenRequiresOverride?: boolean | undefined;
    } | undefined;
    oauth?: {
        enabled?: false | undefined;
        reservedFor?: "v1_5" | undefined;
        protectedResourceMetadataPath?: string | null | undefined;
        dynamicClientRegistration?: false | undefined;
        authorizationCodePkce?: false | undefined;
    } | undefined;
    version?: 1 | undefined;
}>;
export declare const toolMcpGatewayHeaderPolicySchema: z.ZodObject<{
    version: z.ZodDefault<z.ZodLiteral<1>>;
    callerPassthrough: z.ZodDefault<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        allowedHeaders: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        allowedHeaders: string[];
    }, {
        enabled?: boolean | undefined;
        allowedHeaders?: string[] | undefined;
    }>>;
    staticHeaders: z.ZodDefault<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        valueRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        value: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        value?: string | null | undefined;
        valueRef?: string | null | undefined;
    }, {
        name: string;
        value?: string | null | undefined;
        valueRef?: string | null | undefined;
    }>, "many">>;
    generatedMetadata: z.ZodDefault<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        allowedHeaders: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        allowedHeaders: string[];
    }, {
        enabled?: boolean | undefined;
        allowedHeaders?: string[] | undefined;
    }>>;
    responseHeaders: z.ZodDefault<z.ZodObject<{
        forwardMcpRequiredHeaders: z.ZodDefault<z.ZodBoolean>;
        forwardSafeCacheHeaders: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        forwardMcpRequiredHeaders: boolean;
        forwardSafeCacheHeaders: boolean;
    }, {
        forwardMcpRequiredHeaders?: boolean | undefined;
        forwardSafeCacheHeaders?: boolean | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    version: 1;
    callerPassthrough: {
        enabled: boolean;
        allowedHeaders: string[];
    };
    staticHeaders: {
        name: string;
        value?: string | null | undefined;
        valueRef?: string | null | undefined;
    }[];
    generatedMetadata: {
        enabled: boolean;
        allowedHeaders: string[];
    };
    responseHeaders: {
        forwardMcpRequiredHeaders: boolean;
        forwardSafeCacheHeaders: boolean;
    };
}, {
    version?: 1 | undefined;
    callerPassthrough?: {
        enabled?: boolean | undefined;
        allowedHeaders?: string[] | undefined;
    } | undefined;
    staticHeaders?: {
        name: string;
        value?: string | null | undefined;
        valueRef?: string | null | undefined;
    }[] | undefined;
    generatedMetadata?: {
        enabled?: boolean | undefined;
        allowedHeaders?: string[] | undefined;
    } | undefined;
    responseHeaders?: {
        forwardMcpRequiredHeaders?: boolean | undefined;
        forwardSafeCacheHeaders?: boolean | undefined;
    } | undefined;
}>;
export declare const toolMcpGatewayMetadataPolicySchema: z.ZodObject<{
    version: z.ZodDefault<z.ZodLiteral<1>>;
    forwardCompanyId: z.ZodDefault<z.ZodBoolean>;
    forwardGatewayId: z.ZodDefault<z.ZodBoolean>;
    forwardProjectId: z.ZodDefault<z.ZodBoolean>;
    forwardIssueId: z.ZodDefault<z.ZodBoolean>;
    forwardAgentId: z.ZodDefault<z.ZodBoolean>;
    forwardRunId: z.ZodDefault<z.ZodBoolean>;
    forwardCorrelationId: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    version: 1;
    forwardCompanyId: boolean;
    forwardGatewayId: boolean;
    forwardProjectId: boolean;
    forwardIssueId: boolean;
    forwardAgentId: boolean;
    forwardRunId: boolean;
    forwardCorrelationId: boolean;
}, {
    version?: 1 | undefined;
    forwardCompanyId?: boolean | undefined;
    forwardGatewayId?: boolean | undefined;
    forwardProjectId?: boolean | undefined;
    forwardIssueId?: boolean | undefined;
    forwardAgentId?: boolean | undefined;
    forwardRunId?: boolean | undefined;
    forwardCorrelationId?: boolean | undefined;
}>;
export declare const toolMcpGatewayOnDemandToolsConfigSchema: z.ZodObject<{
    enabled: z.ZodDefault<z.ZodBoolean>;
    searchToolName: z.ZodDefault<z.ZodLiteral<"search_tools">>;
    runToolName: z.ZodDefault<z.ZodLiteral<"run_tool">>;
}, "strip", z.ZodTypeAny, {
    enabled: boolean;
    searchToolName: "search_tools";
    runToolName: "run_tool";
}, {
    enabled?: boolean | undefined;
    searchToolName?: "search_tools" | undefined;
    runToolName?: "run_tool" | undefined;
}>;
export declare const createToolMcpGatewaySchema: z.ZodObject<{
    name: z.ZodString;
    slug: z.ZodOptional<z.ZodString>;
    displaySlug: z.ZodOptional<z.ZodString>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    profileId: z.ZodString;
    defaultProfileMode: z.ZodOptional<z.ZodDefault<z.ZodEnum<["gateway_only", "inherit_context_then_gateway", "gateway_then_context"]>>>;
    contextScopeType: z.ZodOptional<z.ZodDefault<z.ZodEnum<["none", "company", "project", "routine", "issue", "agent"]>>>;
    contextScopeId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    agentId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    projectId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    issueId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    approvalIssueId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    authConfig: z.ZodOptional<z.ZodObject<{
        version: z.ZodDefault<z.ZodLiteral<1>>;
        bearer: z.ZodDefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            tokenPrefix: z.ZodDefault<z.ZodLiteral<"pcgw">>;
            defaultTtlSeconds: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
            requireFiniteExpiry: z.ZodDefault<z.ZodBoolean>;
            longLivedTokenRequiresOverride: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            enabled: boolean;
            defaultTtlSeconds: number | null;
            tokenPrefix: "pcgw";
            requireFiniteExpiry: boolean;
            longLivedTokenRequiresOverride: boolean;
        }, {
            enabled?: boolean | undefined;
            defaultTtlSeconds?: number | null | undefined;
            tokenPrefix?: "pcgw" | undefined;
            requireFiniteExpiry?: boolean | undefined;
            longLivedTokenRequiresOverride?: boolean | undefined;
        }>>;
        oauth: z.ZodDefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodLiteral<false>>;
            reservedFor: z.ZodDefault<z.ZodLiteral<"v1_5">>;
            protectedResourceMetadataPath: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            dynamicClientRegistration: z.ZodOptional<z.ZodLiteral<false>>;
            authorizationCodePkce: z.ZodOptional<z.ZodLiteral<false>>;
        }, "strip", z.ZodTypeAny, {
            enabled: false;
            reservedFor: "v1_5";
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        }, {
            enabled?: false | undefined;
            reservedFor?: "v1_5" | undefined;
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        bearer: {
            enabled: boolean;
            defaultTtlSeconds: number | null;
            tokenPrefix: "pcgw";
            requireFiniteExpiry: boolean;
            longLivedTokenRequiresOverride: boolean;
        };
        oauth: {
            enabled: false;
            reservedFor: "v1_5";
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        };
        version: 1;
    }, {
        bearer?: {
            enabled?: boolean | undefined;
            defaultTtlSeconds?: number | null | undefined;
            tokenPrefix?: "pcgw" | undefined;
            requireFiniteExpiry?: boolean | undefined;
            longLivedTokenRequiresOverride?: boolean | undefined;
        } | undefined;
        oauth?: {
            enabled?: false | undefined;
            reservedFor?: "v1_5" | undefined;
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        } | undefined;
        version?: 1 | undefined;
    }>>;
    headerPolicy: z.ZodOptional<z.ZodObject<{
        version: z.ZodDefault<z.ZodLiteral<1>>;
        callerPassthrough: z.ZodDefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            allowedHeaders: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            enabled: boolean;
            allowedHeaders: string[];
        }, {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        }>>;
        staticHeaders: z.ZodDefault<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            valueRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            value: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }, {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }>, "many">>;
        generatedMetadata: z.ZodDefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            allowedHeaders: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            enabled: boolean;
            allowedHeaders: string[];
        }, {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        }>>;
        responseHeaders: z.ZodDefault<z.ZodObject<{
            forwardMcpRequiredHeaders: z.ZodDefault<z.ZodBoolean>;
            forwardSafeCacheHeaders: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            forwardMcpRequiredHeaders: boolean;
            forwardSafeCacheHeaders: boolean;
        }, {
            forwardMcpRequiredHeaders?: boolean | undefined;
            forwardSafeCacheHeaders?: boolean | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        version: 1;
        callerPassthrough: {
            enabled: boolean;
            allowedHeaders: string[];
        };
        staticHeaders: {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }[];
        generatedMetadata: {
            enabled: boolean;
            allowedHeaders: string[];
        };
        responseHeaders: {
            forwardMcpRequiredHeaders: boolean;
            forwardSafeCacheHeaders: boolean;
        };
    }, {
        version?: 1 | undefined;
        callerPassthrough?: {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        } | undefined;
        staticHeaders?: {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }[] | undefined;
        generatedMetadata?: {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        } | undefined;
        responseHeaders?: {
            forwardMcpRequiredHeaders?: boolean | undefined;
            forwardSafeCacheHeaders?: boolean | undefined;
        } | undefined;
    }>>;
    metadataPolicy: z.ZodOptional<z.ZodObject<{
        version: z.ZodDefault<z.ZodLiteral<1>>;
        forwardCompanyId: z.ZodDefault<z.ZodBoolean>;
        forwardGatewayId: z.ZodDefault<z.ZodBoolean>;
        forwardProjectId: z.ZodDefault<z.ZodBoolean>;
        forwardIssueId: z.ZodDefault<z.ZodBoolean>;
        forwardAgentId: z.ZodDefault<z.ZodBoolean>;
        forwardRunId: z.ZodDefault<z.ZodBoolean>;
        forwardCorrelationId: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        version: 1;
        forwardCompanyId: boolean;
        forwardGatewayId: boolean;
        forwardProjectId: boolean;
        forwardIssueId: boolean;
        forwardAgentId: boolean;
        forwardRunId: boolean;
        forwardCorrelationId: boolean;
    }, {
        version?: 1 | undefined;
        forwardCompanyId?: boolean | undefined;
        forwardGatewayId?: boolean | undefined;
        forwardProjectId?: boolean | undefined;
        forwardIssueId?: boolean | undefined;
        forwardAgentId?: boolean | undefined;
        forwardRunId?: boolean | undefined;
        forwardCorrelationId?: boolean | undefined;
    }>>;
    onDemandToolsConfig: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        searchToolName: z.ZodDefault<z.ZodLiteral<"search_tools">>;
        runToolName: z.ZodDefault<z.ZodLiteral<"run_tool">>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        searchToolName: "search_tools";
        runToolName: "run_tool";
    }, {
        enabled?: boolean | undefined;
        searchToolName?: "search_tools" | undefined;
        runToolName?: "run_tool" | undefined;
    }>>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    profileId: string;
    description?: string | null | undefined;
    projectId?: string | null | undefined;
    agentId?: string | null | undefined;
    slug?: string | undefined;
    issueId?: string | null | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    displaySlug?: string | undefined;
    defaultProfileMode?: "gateway_only" | "inherit_context_then_gateway" | "gateway_then_context" | undefined;
    contextScopeType?: "project" | "agent" | "none" | "company" | "routine" | "issue" | undefined;
    contextScopeId?: string | null | undefined;
    approvalIssueId?: string | null | undefined;
    authConfig?: {
        bearer: {
            enabled: boolean;
            defaultTtlSeconds: number | null;
            tokenPrefix: "pcgw";
            requireFiniteExpiry: boolean;
            longLivedTokenRequiresOverride: boolean;
        };
        oauth: {
            enabled: false;
            reservedFor: "v1_5";
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        };
        version: 1;
    } | undefined;
    headerPolicy?: {
        version: 1;
        callerPassthrough: {
            enabled: boolean;
            allowedHeaders: string[];
        };
        staticHeaders: {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }[];
        generatedMetadata: {
            enabled: boolean;
            allowedHeaders: string[];
        };
        responseHeaders: {
            forwardMcpRequiredHeaders: boolean;
            forwardSafeCacheHeaders: boolean;
        };
    } | undefined;
    metadataPolicy?: {
        version: 1;
        forwardCompanyId: boolean;
        forwardGatewayId: boolean;
        forwardProjectId: boolean;
        forwardIssueId: boolean;
        forwardAgentId: boolean;
        forwardRunId: boolean;
        forwardCorrelationId: boolean;
    } | undefined;
    onDemandToolsConfig?: {
        enabled: boolean;
        searchToolName: "search_tools";
        runToolName: "run_tool";
    } | undefined;
}, {
    name: string;
    profileId: string;
    description?: string | null | undefined;
    projectId?: string | null | undefined;
    agentId?: string | null | undefined;
    slug?: string | undefined;
    issueId?: string | null | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    displaySlug?: string | undefined;
    defaultProfileMode?: "gateway_only" | "inherit_context_then_gateway" | "gateway_then_context" | undefined;
    contextScopeType?: "project" | "agent" | "none" | "company" | "routine" | "issue" | undefined;
    contextScopeId?: string | null | undefined;
    approvalIssueId?: string | null | undefined;
    authConfig?: {
        bearer?: {
            enabled?: boolean | undefined;
            defaultTtlSeconds?: number | null | undefined;
            tokenPrefix?: "pcgw" | undefined;
            requireFiniteExpiry?: boolean | undefined;
            longLivedTokenRequiresOverride?: boolean | undefined;
        } | undefined;
        oauth?: {
            enabled?: false | undefined;
            reservedFor?: "v1_5" | undefined;
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        } | undefined;
        version?: 1 | undefined;
    } | undefined;
    headerPolicy?: {
        version?: 1 | undefined;
        callerPassthrough?: {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        } | undefined;
        staticHeaders?: {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }[] | undefined;
        generatedMetadata?: {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        } | undefined;
        responseHeaders?: {
            forwardMcpRequiredHeaders?: boolean | undefined;
            forwardSafeCacheHeaders?: boolean | undefined;
        } | undefined;
    } | undefined;
    metadataPolicy?: {
        version?: 1 | undefined;
        forwardCompanyId?: boolean | undefined;
        forwardGatewayId?: boolean | undefined;
        forwardProjectId?: boolean | undefined;
        forwardIssueId?: boolean | undefined;
        forwardAgentId?: boolean | undefined;
        forwardRunId?: boolean | undefined;
        forwardCorrelationId?: boolean | undefined;
    } | undefined;
    onDemandToolsConfig?: {
        enabled?: boolean | undefined;
        searchToolName?: "search_tools" | undefined;
        runToolName?: "run_tool" | undefined;
    } | undefined;
}>;
export type CreateToolMcpGateway = z.infer<typeof createToolMcpGatewaySchema>;
export declare const updateToolMcpGatewaySchema: z.ZodEffects<z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    displaySlug: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    profileId: z.ZodOptional<z.ZodString>;
    defaultProfileMode: z.ZodOptional<z.ZodOptional<z.ZodDefault<z.ZodEnum<["gateway_only", "inherit_context_then_gateway", "gateway_then_context"]>>>>;
    contextScopeType: z.ZodOptional<z.ZodOptional<z.ZodDefault<z.ZodEnum<["none", "company", "project", "routine", "issue", "agent"]>>>>;
    contextScopeId: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    agentId: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    projectId: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    issueId: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    approvalIssueId: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    authConfig: z.ZodOptional<z.ZodOptional<z.ZodObject<{
        version: z.ZodDefault<z.ZodLiteral<1>>;
        bearer: z.ZodDefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            tokenPrefix: z.ZodDefault<z.ZodLiteral<"pcgw">>;
            defaultTtlSeconds: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
            requireFiniteExpiry: z.ZodDefault<z.ZodBoolean>;
            longLivedTokenRequiresOverride: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            enabled: boolean;
            defaultTtlSeconds: number | null;
            tokenPrefix: "pcgw";
            requireFiniteExpiry: boolean;
            longLivedTokenRequiresOverride: boolean;
        }, {
            enabled?: boolean | undefined;
            defaultTtlSeconds?: number | null | undefined;
            tokenPrefix?: "pcgw" | undefined;
            requireFiniteExpiry?: boolean | undefined;
            longLivedTokenRequiresOverride?: boolean | undefined;
        }>>;
        oauth: z.ZodDefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodLiteral<false>>;
            reservedFor: z.ZodDefault<z.ZodLiteral<"v1_5">>;
            protectedResourceMetadataPath: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            dynamicClientRegistration: z.ZodOptional<z.ZodLiteral<false>>;
            authorizationCodePkce: z.ZodOptional<z.ZodLiteral<false>>;
        }, "strip", z.ZodTypeAny, {
            enabled: false;
            reservedFor: "v1_5";
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        }, {
            enabled?: false | undefined;
            reservedFor?: "v1_5" | undefined;
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        bearer: {
            enabled: boolean;
            defaultTtlSeconds: number | null;
            tokenPrefix: "pcgw";
            requireFiniteExpiry: boolean;
            longLivedTokenRequiresOverride: boolean;
        };
        oauth: {
            enabled: false;
            reservedFor: "v1_5";
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        };
        version: 1;
    }, {
        bearer?: {
            enabled?: boolean | undefined;
            defaultTtlSeconds?: number | null | undefined;
            tokenPrefix?: "pcgw" | undefined;
            requireFiniteExpiry?: boolean | undefined;
            longLivedTokenRequiresOverride?: boolean | undefined;
        } | undefined;
        oauth?: {
            enabled?: false | undefined;
            reservedFor?: "v1_5" | undefined;
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        } | undefined;
        version?: 1 | undefined;
    }>>>;
    headerPolicy: z.ZodOptional<z.ZodOptional<z.ZodObject<{
        version: z.ZodDefault<z.ZodLiteral<1>>;
        callerPassthrough: z.ZodDefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            allowedHeaders: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            enabled: boolean;
            allowedHeaders: string[];
        }, {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        }>>;
        staticHeaders: z.ZodDefault<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            valueRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
            value: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }, {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }>, "many">>;
        generatedMetadata: z.ZodDefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            allowedHeaders: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            enabled: boolean;
            allowedHeaders: string[];
        }, {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        }>>;
        responseHeaders: z.ZodDefault<z.ZodObject<{
            forwardMcpRequiredHeaders: z.ZodDefault<z.ZodBoolean>;
            forwardSafeCacheHeaders: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            forwardMcpRequiredHeaders: boolean;
            forwardSafeCacheHeaders: boolean;
        }, {
            forwardMcpRequiredHeaders?: boolean | undefined;
            forwardSafeCacheHeaders?: boolean | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        version: 1;
        callerPassthrough: {
            enabled: boolean;
            allowedHeaders: string[];
        };
        staticHeaders: {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }[];
        generatedMetadata: {
            enabled: boolean;
            allowedHeaders: string[];
        };
        responseHeaders: {
            forwardMcpRequiredHeaders: boolean;
            forwardSafeCacheHeaders: boolean;
        };
    }, {
        version?: 1 | undefined;
        callerPassthrough?: {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        } | undefined;
        staticHeaders?: {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }[] | undefined;
        generatedMetadata?: {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        } | undefined;
        responseHeaders?: {
            forwardMcpRequiredHeaders?: boolean | undefined;
            forwardSafeCacheHeaders?: boolean | undefined;
        } | undefined;
    }>>>;
    metadataPolicy: z.ZodOptional<z.ZodOptional<z.ZodObject<{
        version: z.ZodDefault<z.ZodLiteral<1>>;
        forwardCompanyId: z.ZodDefault<z.ZodBoolean>;
        forwardGatewayId: z.ZodDefault<z.ZodBoolean>;
        forwardProjectId: z.ZodDefault<z.ZodBoolean>;
        forwardIssueId: z.ZodDefault<z.ZodBoolean>;
        forwardAgentId: z.ZodDefault<z.ZodBoolean>;
        forwardRunId: z.ZodDefault<z.ZodBoolean>;
        forwardCorrelationId: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        version: 1;
        forwardCompanyId: boolean;
        forwardGatewayId: boolean;
        forwardProjectId: boolean;
        forwardIssueId: boolean;
        forwardAgentId: boolean;
        forwardRunId: boolean;
        forwardCorrelationId: boolean;
    }, {
        version?: 1 | undefined;
        forwardCompanyId?: boolean | undefined;
        forwardGatewayId?: boolean | undefined;
        forwardProjectId?: boolean | undefined;
        forwardIssueId?: boolean | undefined;
        forwardAgentId?: boolean | undefined;
        forwardRunId?: boolean | undefined;
        forwardCorrelationId?: boolean | undefined;
    }>>>;
    onDemandToolsConfig: z.ZodOptional<z.ZodOptional<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        searchToolName: z.ZodDefault<z.ZodLiteral<"search_tools">>;
        runToolName: z.ZodDefault<z.ZodLiteral<"run_tool">>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        searchToolName: "search_tools";
        runToolName: "run_tool";
    }, {
        enabled?: boolean | undefined;
        searchToolName?: "search_tools" | undefined;
        runToolName?: "run_tool" | undefined;
    }>>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>>;
} & {
    status: z.ZodOptional<z.ZodEnum<["draft", "active", "disabled", "archived"]>>;
}, "strip", z.ZodTypeAny, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    projectId?: string | null | undefined;
    agentId?: string | null | undefined;
    slug?: string | undefined;
    name?: string | undefined;
    issueId?: string | null | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileId?: string | undefined;
    displaySlug?: string | undefined;
    defaultProfileMode?: "gateway_only" | "inherit_context_then_gateway" | "gateway_then_context" | undefined;
    contextScopeType?: "project" | "agent" | "none" | "company" | "routine" | "issue" | undefined;
    contextScopeId?: string | null | undefined;
    approvalIssueId?: string | null | undefined;
    authConfig?: {
        bearer: {
            enabled: boolean;
            defaultTtlSeconds: number | null;
            tokenPrefix: "pcgw";
            requireFiniteExpiry: boolean;
            longLivedTokenRequiresOverride: boolean;
        };
        oauth: {
            enabled: false;
            reservedFor: "v1_5";
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        };
        version: 1;
    } | undefined;
    headerPolicy?: {
        version: 1;
        callerPassthrough: {
            enabled: boolean;
            allowedHeaders: string[];
        };
        staticHeaders: {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }[];
        generatedMetadata: {
            enabled: boolean;
            allowedHeaders: string[];
        };
        responseHeaders: {
            forwardMcpRequiredHeaders: boolean;
            forwardSafeCacheHeaders: boolean;
        };
    } | undefined;
    metadataPolicy?: {
        version: 1;
        forwardCompanyId: boolean;
        forwardGatewayId: boolean;
        forwardProjectId: boolean;
        forwardIssueId: boolean;
        forwardAgentId: boolean;
        forwardRunId: boolean;
        forwardCorrelationId: boolean;
    } | undefined;
    onDemandToolsConfig?: {
        enabled: boolean;
        searchToolName: "search_tools";
        runToolName: "run_tool";
    } | undefined;
}, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    projectId?: string | null | undefined;
    agentId?: string | null | undefined;
    slug?: string | undefined;
    name?: string | undefined;
    issueId?: string | null | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileId?: string | undefined;
    displaySlug?: string | undefined;
    defaultProfileMode?: "gateway_only" | "inherit_context_then_gateway" | "gateway_then_context" | undefined;
    contextScopeType?: "project" | "agent" | "none" | "company" | "routine" | "issue" | undefined;
    contextScopeId?: string | null | undefined;
    approvalIssueId?: string | null | undefined;
    authConfig?: {
        bearer?: {
            enabled?: boolean | undefined;
            defaultTtlSeconds?: number | null | undefined;
            tokenPrefix?: "pcgw" | undefined;
            requireFiniteExpiry?: boolean | undefined;
            longLivedTokenRequiresOverride?: boolean | undefined;
        } | undefined;
        oauth?: {
            enabled?: false | undefined;
            reservedFor?: "v1_5" | undefined;
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        } | undefined;
        version?: 1 | undefined;
    } | undefined;
    headerPolicy?: {
        version?: 1 | undefined;
        callerPassthrough?: {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        } | undefined;
        staticHeaders?: {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }[] | undefined;
        generatedMetadata?: {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        } | undefined;
        responseHeaders?: {
            forwardMcpRequiredHeaders?: boolean | undefined;
            forwardSafeCacheHeaders?: boolean | undefined;
        } | undefined;
    } | undefined;
    metadataPolicy?: {
        version?: 1 | undefined;
        forwardCompanyId?: boolean | undefined;
        forwardGatewayId?: boolean | undefined;
        forwardProjectId?: boolean | undefined;
        forwardIssueId?: boolean | undefined;
        forwardAgentId?: boolean | undefined;
        forwardRunId?: boolean | undefined;
        forwardCorrelationId?: boolean | undefined;
    } | undefined;
    onDemandToolsConfig?: {
        enabled?: boolean | undefined;
        searchToolName?: "search_tools" | undefined;
        runToolName?: "run_tool" | undefined;
    } | undefined;
}>, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    projectId?: string | null | undefined;
    agentId?: string | null | undefined;
    slug?: string | undefined;
    name?: string | undefined;
    issueId?: string | null | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileId?: string | undefined;
    displaySlug?: string | undefined;
    defaultProfileMode?: "gateway_only" | "inherit_context_then_gateway" | "gateway_then_context" | undefined;
    contextScopeType?: "project" | "agent" | "none" | "company" | "routine" | "issue" | undefined;
    contextScopeId?: string | null | undefined;
    approvalIssueId?: string | null | undefined;
    authConfig?: {
        bearer: {
            enabled: boolean;
            defaultTtlSeconds: number | null;
            tokenPrefix: "pcgw";
            requireFiniteExpiry: boolean;
            longLivedTokenRequiresOverride: boolean;
        };
        oauth: {
            enabled: false;
            reservedFor: "v1_5";
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        };
        version: 1;
    } | undefined;
    headerPolicy?: {
        version: 1;
        callerPassthrough: {
            enabled: boolean;
            allowedHeaders: string[];
        };
        staticHeaders: {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }[];
        generatedMetadata: {
            enabled: boolean;
            allowedHeaders: string[];
        };
        responseHeaders: {
            forwardMcpRequiredHeaders: boolean;
            forwardSafeCacheHeaders: boolean;
        };
    } | undefined;
    metadataPolicy?: {
        version: 1;
        forwardCompanyId: boolean;
        forwardGatewayId: boolean;
        forwardProjectId: boolean;
        forwardIssueId: boolean;
        forwardAgentId: boolean;
        forwardRunId: boolean;
        forwardCorrelationId: boolean;
    } | undefined;
    onDemandToolsConfig?: {
        enabled: boolean;
        searchToolName: "search_tools";
        runToolName: "run_tool";
    } | undefined;
}, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "draft" | undefined;
    projectId?: string | null | undefined;
    agentId?: string | null | undefined;
    slug?: string | undefined;
    name?: string | undefined;
    issueId?: string | null | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    profileId?: string | undefined;
    displaySlug?: string | undefined;
    defaultProfileMode?: "gateway_only" | "inherit_context_then_gateway" | "gateway_then_context" | undefined;
    contextScopeType?: "project" | "agent" | "none" | "company" | "routine" | "issue" | undefined;
    contextScopeId?: string | null | undefined;
    approvalIssueId?: string | null | undefined;
    authConfig?: {
        bearer?: {
            enabled?: boolean | undefined;
            defaultTtlSeconds?: number | null | undefined;
            tokenPrefix?: "pcgw" | undefined;
            requireFiniteExpiry?: boolean | undefined;
            longLivedTokenRequiresOverride?: boolean | undefined;
        } | undefined;
        oauth?: {
            enabled?: false | undefined;
            reservedFor?: "v1_5" | undefined;
            protectedResourceMetadataPath?: string | null | undefined;
            dynamicClientRegistration?: false | undefined;
            authorizationCodePkce?: false | undefined;
        } | undefined;
        version?: 1 | undefined;
    } | undefined;
    headerPolicy?: {
        version?: 1 | undefined;
        callerPassthrough?: {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        } | undefined;
        staticHeaders?: {
            name: string;
            value?: string | null | undefined;
            valueRef?: string | null | undefined;
        }[] | undefined;
        generatedMetadata?: {
            enabled?: boolean | undefined;
            allowedHeaders?: string[] | undefined;
        } | undefined;
        responseHeaders?: {
            forwardMcpRequiredHeaders?: boolean | undefined;
            forwardSafeCacheHeaders?: boolean | undefined;
        } | undefined;
    } | undefined;
    metadataPolicy?: {
        version?: 1 | undefined;
        forwardCompanyId?: boolean | undefined;
        forwardGatewayId?: boolean | undefined;
        forwardProjectId?: boolean | undefined;
        forwardIssueId?: boolean | undefined;
        forwardAgentId?: boolean | undefined;
        forwardRunId?: boolean | undefined;
        forwardCorrelationId?: boolean | undefined;
    } | undefined;
    onDemandToolsConfig?: {
        enabled?: boolean | undefined;
        searchToolName?: "search_tools" | undefined;
        runToolName?: "run_tool" | undefined;
    } | undefined;
}>;
export type UpdateToolMcpGateway = z.infer<typeof updateToolMcpGatewaySchema>;
export declare const createToolMcpGatewayTokenSchema: z.ZodEffects<z.ZodObject<{
    name: z.ZodString;
    subjectType: z.ZodOptional<z.ZodDefault<z.ZodEnum<["gateway_client", "heartbeat_run", "board_user", "agent"]>>>;
    subjectId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    clientLabel: z.ZodString;
    ownerNote: z.ZodString;
    allowedActions: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodEnum<["tools/list", "tools/call"]>, "many">>>;
    expiresAt: z.ZodNullable<z.ZodOptional<z.ZodDate>>;
    expiryOverrideReason: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    clientLabel: string;
    ownerNote: string;
    expiresAt?: Date | null | undefined;
    subjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | undefined;
    subjectId?: string | null | undefined;
    allowedActions?: ("tools/list" | "tools/call")[] | undefined;
    expiryOverrideReason?: string | null | undefined;
}, {
    name: string;
    clientLabel: string;
    ownerNote: string;
    expiresAt?: Date | null | undefined;
    subjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | undefined;
    subjectId?: string | null | undefined;
    allowedActions?: ("tools/list" | "tools/call")[] | undefined;
    expiryOverrideReason?: string | null | undefined;
}>, {
    name: string;
    clientLabel: string;
    ownerNote: string;
    expiresAt?: Date | null | undefined;
    subjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | undefined;
    subjectId?: string | null | undefined;
    allowedActions?: ("tools/list" | "tools/call")[] | undefined;
    expiryOverrideReason?: string | null | undefined;
}, {
    name: string;
    clientLabel: string;
    ownerNote: string;
    expiresAt?: Date | null | undefined;
    subjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | undefined;
    subjectId?: string | null | undefined;
    allowedActions?: ("tools/list" | "tools/call")[] | undefined;
    expiryOverrideReason?: string | null | undefined;
}>;
export type CreateToolMcpGatewayToken = z.infer<typeof createToolMcpGatewayTokenSchema>;
export declare const toolPolicyConditionsSchema: z.ZodEffects<z.ZodObject<{
    arguments: z.ZodOptional<z.ZodEffects<z.ZodObject<{
        fieldEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        fieldNotEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        fieldIn: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnknown, "many">>>;
        fieldMatches: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        fieldExists: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        fieldAbsent: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strict", z.ZodTypeAny, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    }, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    }>, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    }, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    }>>;
    args: z.ZodOptional<z.ZodEffects<z.ZodObject<{
        fieldEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        fieldNotEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        fieldIn: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnknown, "many">>>;
        fieldMatches: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        fieldExists: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        fieldAbsent: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strict", z.ZodTypeAny, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    }, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    }>, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    }, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    }>>;
    actor: z.ZodOptional<z.ZodObject<{
        actorType: z.ZodOptional<z.ZodEnum<["agent", "user", "system", "plugin"]>>;
        actorTypes: z.ZodOptional<z.ZodArray<z.ZodEnum<["agent", "user", "system", "plugin"]>, "many">>;
        agentId: z.ZodOptional<z.ZodString>;
        agentIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strict", z.ZodTypeAny, {
        agentId?: string | undefined;
        actorType?: "user" | "agent" | "system" | "plugin" | undefined;
        actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
        agentIds?: string[] | undefined;
    }, {
        agentId?: string | undefined;
        actorType?: "user" | "agent" | "system" | "plugin" | undefined;
        actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
        agentIds?: string[] | undefined;
    }>>;
    context: z.ZodOptional<z.ZodObject<{
        projectId: z.ZodOptional<z.ZodString>;
        projectIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        routineId: z.ZodOptional<z.ZodString>;
        routineIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        issueId: z.ZodOptional<z.ZodString>;
        issueIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        requireIssue: z.ZodOptional<z.ZodBoolean>;
        requireProject: z.ZodOptional<z.ZodBoolean>;
        requireRoutine: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        projectId?: string | undefined;
        routineId?: string | undefined;
        issueId?: string | undefined;
        projectIds?: string[] | undefined;
        routineIds?: string[] | undefined;
        issueIds?: string[] | undefined;
        requireIssue?: boolean | undefined;
        requireProject?: boolean | undefined;
        requireRoutine?: boolean | undefined;
    }, {
        projectId?: string | undefined;
        routineId?: string | undefined;
        issueId?: string | undefined;
        projectIds?: string[] | undefined;
        routineIds?: string[] | undefined;
        issueIds?: string[] | undefined;
        requireIssue?: boolean | undefined;
        requireProject?: boolean | undefined;
        requireRoutine?: boolean | undefined;
    }>>;
    risk: z.ZodOptional<z.ZodObject<{
        levels: z.ZodOptional<z.ZodArray<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>, "many">>;
        max: z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>>;
        isWrite: z.ZodOptional<z.ZodBoolean>;
        isDestructive: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
        isWrite?: boolean | undefined;
        isDestructive?: boolean | undefined;
        levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
    }, {
        max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
        isWrite?: boolean | undefined;
        isDestructive?: boolean | undefined;
        levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
    }>>;
    credentialScope: z.ZodOptional<z.ZodObject<{
        applicationId: z.ZodOptional<z.ZodString>;
        applicationIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        connectionId: z.ZodOptional<z.ZodString>;
        connectionIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        catalogEntryId: z.ZodOptional<z.ZodString>;
        catalogEntryIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        applicationKey: z.ZodOptional<z.ZodString>;
        applicationKeys: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        providerType: z.ZodOptional<z.ZodString>;
        providerTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strict", z.ZodTypeAny, {
        applicationId?: string | undefined;
        applicationIds?: string[] | undefined;
        connectionId?: string | undefined;
        connectionIds?: string[] | undefined;
        catalogEntryId?: string | undefined;
        catalogEntryIds?: string[] | undefined;
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
    }, {
        applicationId?: string | undefined;
        applicationIds?: string[] | undefined;
        connectionId?: string | undefined;
        connectionIds?: string[] | undefined;
        catalogEntryId?: string | undefined;
        catalogEntryIds?: string[] | undefined;
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
    }>>;
    trustBoundary: z.ZodOptional<z.ZodObject<{
        providerType: z.ZodOptional<z.ZodString>;
        providerTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        applicationKey: z.ZodOptional<z.ZodString>;
        applicationKeys: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        remoteHttpOnly: z.ZodOptional<z.ZodBoolean>;
        paperclipSelfOnly: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
        remoteHttpOnly?: boolean | undefined;
        paperclipSelfOnly?: boolean | undefined;
    }, {
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
        remoteHttpOnly?: boolean | undefined;
        paperclipSelfOnly?: boolean | undefined;
    }>>;
    timeWindow: z.ZodOptional<z.ZodEffects<z.ZodObject<{
        startAt: z.ZodOptional<z.ZodString>;
        endAt: z.ZodOptional<z.ZodString>;
        daysOfWeekUtc: z.ZodOptional<z.ZodArray<z.ZodNumber, "many">>;
        startHourUtc: z.ZodOptional<z.ZodNumber>;
        endHourUtc: z.ZodOptional<z.ZodNumber>;
    }, "strict", z.ZodTypeAny, {
        startAt?: string | undefined;
        endAt?: string | undefined;
        daysOfWeekUtc?: number[] | undefined;
        startHourUtc?: number | undefined;
        endHourUtc?: number | undefined;
    }, {
        startAt?: string | undefined;
        endAt?: string | undefined;
        daysOfWeekUtc?: number[] | undefined;
        startHourUtc?: number | undefined;
        endHourUtc?: number | undefined;
    }>, {
        startAt?: string | undefined;
        endAt?: string | undefined;
        daysOfWeekUtc?: number[] | undefined;
        startHourUtc?: number | undefined;
        endHourUtc?: number | undefined;
    }, {
        startAt?: string | undefined;
        endAt?: string | undefined;
        daysOfWeekUtc?: number[] | undefined;
        startHourUtc?: number | undefined;
        endHourUtc?: number | undefined;
    }>>;
}, "strict", z.ZodTypeAny, {
    arguments?: {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    } | undefined;
    trustBoundary?: {
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
        remoteHttpOnly?: boolean | undefined;
        paperclipSelfOnly?: boolean | undefined;
    } | undefined;
    risk?: {
        max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
        isWrite?: boolean | undefined;
        isDestructive?: boolean | undefined;
        levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
    } | undefined;
    args?: {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    } | undefined;
    actor?: {
        agentId?: string | undefined;
        actorType?: "user" | "agent" | "system" | "plugin" | undefined;
        actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
        agentIds?: string[] | undefined;
    } | undefined;
    context?: {
        projectId?: string | undefined;
        routineId?: string | undefined;
        issueId?: string | undefined;
        projectIds?: string[] | undefined;
        routineIds?: string[] | undefined;
        issueIds?: string[] | undefined;
        requireIssue?: boolean | undefined;
        requireProject?: boolean | undefined;
        requireRoutine?: boolean | undefined;
    } | undefined;
    credentialScope?: {
        applicationId?: string | undefined;
        applicationIds?: string[] | undefined;
        connectionId?: string | undefined;
        connectionIds?: string[] | undefined;
        catalogEntryId?: string | undefined;
        catalogEntryIds?: string[] | undefined;
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
    } | undefined;
    timeWindow?: {
        startAt?: string | undefined;
        endAt?: string | undefined;
        daysOfWeekUtc?: number[] | undefined;
        startHourUtc?: number | undefined;
        endHourUtc?: number | undefined;
    } | undefined;
}, {
    arguments?: {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    } | undefined;
    trustBoundary?: {
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
        remoteHttpOnly?: boolean | undefined;
        paperclipSelfOnly?: boolean | undefined;
    } | undefined;
    risk?: {
        max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
        isWrite?: boolean | undefined;
        isDestructive?: boolean | undefined;
        levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
    } | undefined;
    args?: {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    } | undefined;
    actor?: {
        agentId?: string | undefined;
        actorType?: "user" | "agent" | "system" | "plugin" | undefined;
        actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
        agentIds?: string[] | undefined;
    } | undefined;
    context?: {
        projectId?: string | undefined;
        routineId?: string | undefined;
        issueId?: string | undefined;
        projectIds?: string[] | undefined;
        routineIds?: string[] | undefined;
        issueIds?: string[] | undefined;
        requireIssue?: boolean | undefined;
        requireProject?: boolean | undefined;
        requireRoutine?: boolean | undefined;
    } | undefined;
    credentialScope?: {
        applicationId?: string | undefined;
        applicationIds?: string[] | undefined;
        connectionId?: string | undefined;
        connectionIds?: string[] | undefined;
        catalogEntryId?: string | undefined;
        catalogEntryIds?: string[] | undefined;
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
    } | undefined;
    timeWindow?: {
        startAt?: string | undefined;
        endAt?: string | undefined;
        daysOfWeekUtc?: number[] | undefined;
        startHourUtc?: number | undefined;
        endHourUtc?: number | undefined;
    } | undefined;
}>, {
    arguments?: {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    } | undefined;
    trustBoundary?: {
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
        remoteHttpOnly?: boolean | undefined;
        paperclipSelfOnly?: boolean | undefined;
    } | undefined;
    risk?: {
        max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
        isWrite?: boolean | undefined;
        isDestructive?: boolean | undefined;
        levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
    } | undefined;
    args?: {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    } | undefined;
    actor?: {
        agentId?: string | undefined;
        actorType?: "user" | "agent" | "system" | "plugin" | undefined;
        actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
        agentIds?: string[] | undefined;
    } | undefined;
    context?: {
        projectId?: string | undefined;
        routineId?: string | undefined;
        issueId?: string | undefined;
        projectIds?: string[] | undefined;
        routineIds?: string[] | undefined;
        issueIds?: string[] | undefined;
        requireIssue?: boolean | undefined;
        requireProject?: boolean | undefined;
        requireRoutine?: boolean | undefined;
    } | undefined;
    credentialScope?: {
        applicationId?: string | undefined;
        applicationIds?: string[] | undefined;
        connectionId?: string | undefined;
        connectionIds?: string[] | undefined;
        catalogEntryId?: string | undefined;
        catalogEntryIds?: string[] | undefined;
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
    } | undefined;
    timeWindow?: {
        startAt?: string | undefined;
        endAt?: string | undefined;
        daysOfWeekUtc?: number[] | undefined;
        startHourUtc?: number | undefined;
        endHourUtc?: number | undefined;
    } | undefined;
}, {
    arguments?: {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    } | undefined;
    trustBoundary?: {
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
        remoteHttpOnly?: boolean | undefined;
        paperclipSelfOnly?: boolean | undefined;
    } | undefined;
    risk?: {
        max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
        isWrite?: boolean | undefined;
        isDestructive?: boolean | undefined;
        levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
    } | undefined;
    args?: {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
    } | undefined;
    actor?: {
        agentId?: string | undefined;
        actorType?: "user" | "agent" | "system" | "plugin" | undefined;
        actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
        agentIds?: string[] | undefined;
    } | undefined;
    context?: {
        projectId?: string | undefined;
        routineId?: string | undefined;
        issueId?: string | undefined;
        projectIds?: string[] | undefined;
        routineIds?: string[] | undefined;
        issueIds?: string[] | undefined;
        requireIssue?: boolean | undefined;
        requireProject?: boolean | undefined;
        requireRoutine?: boolean | undefined;
    } | undefined;
    credentialScope?: {
        applicationId?: string | undefined;
        applicationIds?: string[] | undefined;
        connectionId?: string | undefined;
        connectionIds?: string[] | undefined;
        catalogEntryId?: string | undefined;
        catalogEntryIds?: string[] | undefined;
        applicationKey?: string | undefined;
        applicationKeys?: string[] | undefined;
        providerType?: string | undefined;
        providerTypes?: string[] | undefined;
    } | undefined;
    timeWindow?: {
        startAt?: string | undefined;
        endAt?: string | undefined;
        daysOfWeekUtc?: number[] | undefined;
        startHourUtc?: number | undefined;
        endHourUtc?: number | undefined;
    } | undefined;
}>;
export declare const createToolPolicySchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    policyType: z.ZodEnum<["allow", "block", "require_approval", "trust_rule", "rate_limit"]>;
    priority: z.ZodDefault<z.ZodNumber>;
    enabled: z.ZodDefault<z.ZodBoolean>;
    selectors: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    conditions: z.ZodNullable<z.ZodOptional<z.ZodEffects<z.ZodObject<{
        arguments: z.ZodOptional<z.ZodEffects<z.ZodObject<{
            fieldEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            fieldNotEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            fieldIn: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnknown, "many">>>;
            fieldMatches: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            fieldExists: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            fieldAbsent: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strict", z.ZodTypeAny, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }>, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }>>;
        args: z.ZodOptional<z.ZodEffects<z.ZodObject<{
            fieldEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            fieldNotEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            fieldIn: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnknown, "many">>>;
            fieldMatches: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            fieldExists: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            fieldAbsent: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strict", z.ZodTypeAny, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }>, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }>>;
        actor: z.ZodOptional<z.ZodObject<{
            actorType: z.ZodOptional<z.ZodEnum<["agent", "user", "system", "plugin"]>>;
            actorTypes: z.ZodOptional<z.ZodArray<z.ZodEnum<["agent", "user", "system", "plugin"]>, "many">>;
            agentId: z.ZodOptional<z.ZodString>;
            agentIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strict", z.ZodTypeAny, {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        }, {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        }>>;
        context: z.ZodOptional<z.ZodObject<{
            projectId: z.ZodOptional<z.ZodString>;
            projectIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            routineId: z.ZodOptional<z.ZodString>;
            routineIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            issueId: z.ZodOptional<z.ZodString>;
            issueIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            requireIssue: z.ZodOptional<z.ZodBoolean>;
            requireProject: z.ZodOptional<z.ZodBoolean>;
            requireRoutine: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        }, {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        }>>;
        risk: z.ZodOptional<z.ZodObject<{
            levels: z.ZodOptional<z.ZodArray<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>, "many">>;
            max: z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>>;
            isWrite: z.ZodOptional<z.ZodBoolean>;
            isDestructive: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        }, {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        }>>;
        credentialScope: z.ZodOptional<z.ZodObject<{
            applicationId: z.ZodOptional<z.ZodString>;
            applicationIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            connectionId: z.ZodOptional<z.ZodString>;
            connectionIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            catalogEntryId: z.ZodOptional<z.ZodString>;
            catalogEntryIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            applicationKey: z.ZodOptional<z.ZodString>;
            applicationKeys: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            providerType: z.ZodOptional<z.ZodString>;
            providerTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strict", z.ZodTypeAny, {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        }, {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        }>>;
        trustBoundary: z.ZodOptional<z.ZodObject<{
            providerType: z.ZodOptional<z.ZodString>;
            providerTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            applicationKey: z.ZodOptional<z.ZodString>;
            applicationKeys: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            remoteHttpOnly: z.ZodOptional<z.ZodBoolean>;
            paperclipSelfOnly: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        }, {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        }>>;
        timeWindow: z.ZodOptional<z.ZodEffects<z.ZodObject<{
            startAt: z.ZodOptional<z.ZodString>;
            endAt: z.ZodOptional<z.ZodString>;
            daysOfWeekUtc: z.ZodOptional<z.ZodArray<z.ZodNumber, "many">>;
            startHourUtc: z.ZodOptional<z.ZodNumber>;
            endHourUtc: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        }, {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        }>, {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        }, {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        }>>;
    }, "strict", z.ZodTypeAny, {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    }, {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    }>, {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    }, {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    }>>>;
    config: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    priority: number;
    enabled: boolean;
    policyType: "allow" | "block" | "require_approval" | "trust_rule" | "rate_limit";
    selectors: Record<string, unknown>;
    description?: string | null | undefined;
    config?: Record<string, unknown> | null | undefined;
    conditions?: {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    } | null | undefined;
}, {
    name: string;
    policyType: "allow" | "block" | "require_approval" | "trust_rule" | "rate_limit";
    description?: string | null | undefined;
    config?: Record<string, unknown> | null | undefined;
    priority?: number | undefined;
    enabled?: boolean | undefined;
    conditions?: {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    } | null | undefined;
    selectors?: Record<string, unknown> | undefined;
}>;
export type CreateToolPolicy = z.infer<typeof createToolPolicySchema>;
export declare const updateToolPolicySchema: z.ZodEffects<z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    policyType: z.ZodOptional<z.ZodEnum<["allow", "block", "require_approval", "trust_rule", "rate_limit"]>>;
    priority: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    enabled: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    selectors: z.ZodOptional<z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    conditions: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodEffects<z.ZodObject<{
        arguments: z.ZodOptional<z.ZodEffects<z.ZodObject<{
            fieldEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            fieldNotEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            fieldIn: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnknown, "many">>>;
            fieldMatches: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            fieldExists: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            fieldAbsent: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strict", z.ZodTypeAny, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }>, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }>>;
        args: z.ZodOptional<z.ZodEffects<z.ZodObject<{
            fieldEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            fieldNotEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            fieldIn: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnknown, "many">>>;
            fieldMatches: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            fieldExists: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            fieldAbsent: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strict", z.ZodTypeAny, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }>, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }, {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        }>>;
        actor: z.ZodOptional<z.ZodObject<{
            actorType: z.ZodOptional<z.ZodEnum<["agent", "user", "system", "plugin"]>>;
            actorTypes: z.ZodOptional<z.ZodArray<z.ZodEnum<["agent", "user", "system", "plugin"]>, "many">>;
            agentId: z.ZodOptional<z.ZodString>;
            agentIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strict", z.ZodTypeAny, {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        }, {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        }>>;
        context: z.ZodOptional<z.ZodObject<{
            projectId: z.ZodOptional<z.ZodString>;
            projectIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            routineId: z.ZodOptional<z.ZodString>;
            routineIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            issueId: z.ZodOptional<z.ZodString>;
            issueIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            requireIssue: z.ZodOptional<z.ZodBoolean>;
            requireProject: z.ZodOptional<z.ZodBoolean>;
            requireRoutine: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        }, {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        }>>;
        risk: z.ZodOptional<z.ZodObject<{
            levels: z.ZodOptional<z.ZodArray<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>, "many">>;
            max: z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>>;
            isWrite: z.ZodOptional<z.ZodBoolean>;
            isDestructive: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        }, {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        }>>;
        credentialScope: z.ZodOptional<z.ZodObject<{
            applicationId: z.ZodOptional<z.ZodString>;
            applicationIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            connectionId: z.ZodOptional<z.ZodString>;
            connectionIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            catalogEntryId: z.ZodOptional<z.ZodString>;
            catalogEntryIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            applicationKey: z.ZodOptional<z.ZodString>;
            applicationKeys: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            providerType: z.ZodOptional<z.ZodString>;
            providerTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strict", z.ZodTypeAny, {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        }, {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        }>>;
        trustBoundary: z.ZodOptional<z.ZodObject<{
            providerType: z.ZodOptional<z.ZodString>;
            providerTypes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            applicationKey: z.ZodOptional<z.ZodString>;
            applicationKeys: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            remoteHttpOnly: z.ZodOptional<z.ZodBoolean>;
            paperclipSelfOnly: z.ZodOptional<z.ZodBoolean>;
        }, "strict", z.ZodTypeAny, {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        }, {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        }>>;
        timeWindow: z.ZodOptional<z.ZodEffects<z.ZodObject<{
            startAt: z.ZodOptional<z.ZodString>;
            endAt: z.ZodOptional<z.ZodString>;
            daysOfWeekUtc: z.ZodOptional<z.ZodArray<z.ZodNumber, "many">>;
            startHourUtc: z.ZodOptional<z.ZodNumber>;
            endHourUtc: z.ZodOptional<z.ZodNumber>;
        }, "strict", z.ZodTypeAny, {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        }, {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        }>, {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        }, {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        }>>;
    }, "strict", z.ZodTypeAny, {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    }, {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    }>, {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    }, {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    }>>>>;
    config: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>>;
}, "strip", z.ZodTypeAny, {
    description?: string | null | undefined;
    config?: Record<string, unknown> | null | undefined;
    name?: string | undefined;
    priority?: number | undefined;
    enabled?: boolean | undefined;
    conditions?: {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    } | null | undefined;
    policyType?: "allow" | "block" | "require_approval" | "trust_rule" | "rate_limit" | undefined;
    selectors?: Record<string, unknown> | undefined;
}, {
    description?: string | null | undefined;
    config?: Record<string, unknown> | null | undefined;
    name?: string | undefined;
    priority?: number | undefined;
    enabled?: boolean | undefined;
    conditions?: {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    } | null | undefined;
    policyType?: "allow" | "block" | "require_approval" | "trust_rule" | "rate_limit" | undefined;
    selectors?: Record<string, unknown> | undefined;
}>, {
    description?: string | null | undefined;
    config?: Record<string, unknown> | null | undefined;
    name?: string | undefined;
    priority?: number | undefined;
    enabled?: boolean | undefined;
    conditions?: {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    } | null | undefined;
    policyType?: "allow" | "block" | "require_approval" | "trust_rule" | "rate_limit" | undefined;
    selectors?: Record<string, unknown> | undefined;
}, {
    description?: string | null | undefined;
    config?: Record<string, unknown> | null | undefined;
    name?: string | undefined;
    priority?: number | undefined;
    enabled?: boolean | undefined;
    conditions?: {
        arguments?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        trustBoundary?: {
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
            remoteHttpOnly?: boolean | undefined;
            paperclipSelfOnly?: boolean | undefined;
        } | undefined;
        risk?: {
            max?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
            isWrite?: boolean | undefined;
            isDestructive?: boolean | undefined;
            levels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
        } | undefined;
        args?: {
            fieldEquals?: Record<string, unknown> | undefined;
            fieldNotEquals?: Record<string, unknown> | undefined;
            fieldIn?: Record<string, unknown[]> | undefined;
            fieldMatches?: Record<string, string> | undefined;
            fieldExists?: string[] | undefined;
            fieldAbsent?: string[] | undefined;
        } | undefined;
        actor?: {
            agentId?: string | undefined;
            actorType?: "user" | "agent" | "system" | "plugin" | undefined;
            actorTypes?: ("user" | "agent" | "system" | "plugin")[] | undefined;
            agentIds?: string[] | undefined;
        } | undefined;
        context?: {
            projectId?: string | undefined;
            routineId?: string | undefined;
            issueId?: string | undefined;
            projectIds?: string[] | undefined;
            routineIds?: string[] | undefined;
            issueIds?: string[] | undefined;
            requireIssue?: boolean | undefined;
            requireProject?: boolean | undefined;
            requireRoutine?: boolean | undefined;
        } | undefined;
        credentialScope?: {
            applicationId?: string | undefined;
            applicationIds?: string[] | undefined;
            connectionId?: string | undefined;
            connectionIds?: string[] | undefined;
            catalogEntryId?: string | undefined;
            catalogEntryIds?: string[] | undefined;
            applicationKey?: string | undefined;
            applicationKeys?: string[] | undefined;
            providerType?: string | undefined;
            providerTypes?: string[] | undefined;
        } | undefined;
        timeWindow?: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            daysOfWeekUtc?: number[] | undefined;
            startHourUtc?: number | undefined;
            endHourUtc?: number | undefined;
        } | undefined;
    } | null | undefined;
    policyType?: "allow" | "block" | "require_approval" | "trust_rule" | "rate_limit" | undefined;
    selectors?: Record<string, unknown> | undefined;
}>;
export type UpdateToolPolicy = z.infer<typeof updateToolPolicySchema>;
export declare const reorderToolPoliciesSchema: z.ZodObject<{
    policyIds: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    policyIds: string[];
}, {
    policyIds: string[];
}>;
export type ReorderToolPolicies = z.infer<typeof reorderToolPoliciesSchema>;
export declare const duplicateToolPolicySchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
}, {
    name?: string | undefined;
}>;
export type DuplicateToolPolicy = z.infer<typeof duplicateToolPolicySchema>;
export declare const createToolInvocationSchema: z.ZodObject<{
    idempotencyKey: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    issueId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    runId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    applicationId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    connectionId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    catalogEntryId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    toolName: z.ZodString;
    argumentsHash: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    argumentsSummary: z.ZodNullable<z.ZodOptional<z.ZodObject<{
        summary: z.ZodString;
        sizeBytes: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
        sha256: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        redactedFields: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodString, "many">>>;
        artifactId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        summary: string;
        artifactId?: string | null | undefined;
        sizeBytes?: number | null | undefined;
        sha256?: string | null | undefined;
        redactedFields?: string[] | undefined;
    }, {
        summary: string;
        artifactId?: string | null | undefined;
        sizeBytes?: number | null | undefined;
        sha256?: string | null | undefined;
        redactedFields?: string[] | undefined;
    }>>>;
}, "strip", z.ZodTypeAny, {
    toolName: string;
    issueId?: string | null | undefined;
    idempotencyKey?: string | null | undefined;
    applicationId?: string | null | undefined;
    connectionId?: string | null | undefined;
    catalogEntryId?: string | null | undefined;
    runId?: string | null | undefined;
    argumentsHash?: string | null | undefined;
    argumentsSummary?: {
        summary: string;
        artifactId?: string | null | undefined;
        sizeBytes?: number | null | undefined;
        sha256?: string | null | undefined;
        redactedFields?: string[] | undefined;
    } | null | undefined;
}, {
    toolName: string;
    issueId?: string | null | undefined;
    idempotencyKey?: string | null | undefined;
    applicationId?: string | null | undefined;
    connectionId?: string | null | undefined;
    catalogEntryId?: string | null | undefined;
    runId?: string | null | undefined;
    argumentsHash?: string | null | undefined;
    argumentsSummary?: {
        summary: string;
        artifactId?: string | null | undefined;
        sizeBytes?: number | null | undefined;
        sha256?: string | null | undefined;
        redactedFields?: string[] | undefined;
    } | null | undefined;
}>;
export type CreateToolInvocation = z.infer<typeof createToolInvocationSchema>;
export declare const createToolActionRequestSchema: z.ZodObject<{
    invocationId: z.ZodString;
    issueId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    canonicalArgumentsHash: z.ZodString;
    canonicalArgumentsSummary: z.ZodObject<{
        summary: z.ZodString;
        sizeBytes: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
        sha256: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        redactedFields: z.ZodOptional<z.ZodDefault<z.ZodArray<z.ZodString, "many">>>;
        artifactId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        summary: string;
        artifactId?: string | null | undefined;
        sizeBytes?: number | null | undefined;
        sha256?: string | null | undefined;
        redactedFields?: string[] | undefined;
    }, {
        summary: string;
        artifactId?: string | null | undefined;
        sizeBytes?: number | null | undefined;
        sha256?: string | null | undefined;
        redactedFields?: string[] | undefined;
    }>;
    signedArguments: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    previewMarkdown: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    expiresAt: z.ZodNullable<z.ZodOptional<z.ZodDate>>;
}, "strip", z.ZodTypeAny, {
    invocationId: string;
    canonicalArgumentsHash: string;
    canonicalArgumentsSummary: {
        summary: string;
        artifactId?: string | null | undefined;
        sizeBytes?: number | null | undefined;
        sha256?: string | null | undefined;
        redactedFields?: string[] | undefined;
    };
    issueId?: string | null | undefined;
    previewMarkdown?: string | null | undefined;
    expiresAt?: Date | null | undefined;
    signedArguments?: string | null | undefined;
}, {
    invocationId: string;
    canonicalArgumentsHash: string;
    canonicalArgumentsSummary: {
        summary: string;
        artifactId?: string | null | undefined;
        sizeBytes?: number | null | undefined;
        sha256?: string | null | undefined;
        redactedFields?: string[] | undefined;
    };
    issueId?: string | null | undefined;
    previewMarkdown?: string | null | undefined;
    expiresAt?: Date | null | undefined;
    signedArguments?: string | null | undefined;
}>;
export type CreateToolActionRequest = z.infer<typeof createToolActionRequestSchema>;
export declare const toolConnectionTestCallSchema: z.ZodObject<{
    agentId: z.ZodString;
    toolName: z.ZodString;
    parameters: z.ZodOptional<z.ZodUnknown>;
}, "strip", z.ZodTypeAny, {
    agentId: string;
    toolName: string;
    parameters?: unknown;
}, {
    agentId: string;
    toolName: string;
    parameters?: unknown;
}>;
export type ToolConnectionTestCallInput = z.infer<typeof toolConnectionTestCallSchema>;
export declare const importMcpJsonSchema: z.ZodObject<{
    mcpJson: z.ZodUnion<[z.ZodString, z.ZodRecord<z.ZodString, z.ZodUnknown>]>;
}, "strip", z.ZodTypeAny, {
    mcpJson: string | Record<string, unknown>;
}, {
    mcpJson: string | Record<string, unknown>;
}>;
export type ImportMcpJson = z.infer<typeof importMcpJsonSchema>;
export declare const toolAccessSelectorSchema: z.ZodObject<{
    actorType: z.ZodOptional<z.ZodEnum<["agent", "user", "system", "plugin"]>>;
    agentId: z.ZodOptional<z.ZodString>;
    agentIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    projectId: z.ZodOptional<z.ZodString>;
    projectIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    routineId: z.ZodOptional<z.ZodString>;
    routineIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    issueId: z.ZodOptional<z.ZodString>;
    issueIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    gatewayId: z.ZodOptional<z.ZodString>;
    gatewayIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    gatewayPublicId: z.ZodOptional<z.ZodString>;
    gatewayPublicIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    gatewayTokenId: z.ZodOptional<z.ZodString>;
    gatewayTokenIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    clientSubjectType: z.ZodOptional<z.ZodEnum<["gateway_client", "heartbeat_run", "board_user", "agent"]>>;
    clientSubjectTypes: z.ZodOptional<z.ZodArray<z.ZodEnum<["gateway_client", "heartbeat_run", "board_user", "agent"]>, "many">>;
    clientName: z.ZodOptional<z.ZodString>;
    clientNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    externalClient: z.ZodOptional<z.ZodBoolean>;
    applicationId: z.ZodOptional<z.ZodString>;
    applicationIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    connectionId: z.ZodOptional<z.ZodString>;
    connectionIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    catalogEntryId: z.ZodOptional<z.ZodString>;
    catalogEntryIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    toolName: z.ZodOptional<z.ZodString>;
    toolNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    riskLevel: z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>>;
    riskLevels: z.ZodOptional<z.ZodArray<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>, "many">>;
}, "strip", z.ZodTypeAny, {
    projectId?: string | undefined;
    agentId?: string | undefined;
    routineId?: string | undefined;
    issueId?: string | undefined;
    applicationId?: string | undefined;
    applicationIds?: string[] | undefined;
    connectionId?: string | undefined;
    connectionIds?: string[] | undefined;
    catalogEntryId?: string | undefined;
    catalogEntryIds?: string[] | undefined;
    actorType?: "user" | "agent" | "system" | "plugin" | undefined;
    agentIds?: string[] | undefined;
    projectIds?: string[] | undefined;
    routineIds?: string[] | undefined;
    issueIds?: string[] | undefined;
    gatewayId?: string | undefined;
    gatewayIds?: string[] | undefined;
    gatewayPublicId?: string | undefined;
    gatewayPublicIds?: string[] | undefined;
    gatewayTokenId?: string | undefined;
    gatewayTokenIds?: string[] | undefined;
    clientSubjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | undefined;
    clientSubjectTypes?: ("agent" | "gateway_client" | "heartbeat_run" | "board_user")[] | undefined;
    clientName?: string | undefined;
    clientNames?: string[] | undefined;
    externalClient?: boolean | undefined;
    toolName?: string | undefined;
    toolNames?: string[] | undefined;
    riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
    riskLevels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
}, {
    projectId?: string | undefined;
    agentId?: string | undefined;
    routineId?: string | undefined;
    issueId?: string | undefined;
    applicationId?: string | undefined;
    applicationIds?: string[] | undefined;
    connectionId?: string | undefined;
    connectionIds?: string[] | undefined;
    catalogEntryId?: string | undefined;
    catalogEntryIds?: string[] | undefined;
    actorType?: "user" | "agent" | "system" | "plugin" | undefined;
    agentIds?: string[] | undefined;
    projectIds?: string[] | undefined;
    routineIds?: string[] | undefined;
    issueIds?: string[] | undefined;
    gatewayId?: string | undefined;
    gatewayIds?: string[] | undefined;
    gatewayPublicId?: string | undefined;
    gatewayPublicIds?: string[] | undefined;
    gatewayTokenId?: string | undefined;
    gatewayTokenIds?: string[] | undefined;
    clientSubjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | undefined;
    clientSubjectTypes?: ("agent" | "gateway_client" | "heartbeat_run" | "board_user")[] | undefined;
    clientName?: string | undefined;
    clientNames?: string[] | undefined;
    externalClient?: boolean | undefined;
    toolName?: string | undefined;
    toolNames?: string[] | undefined;
    riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
    riskLevels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
}>;
export declare const toolRateLimitRuleSchema: z.ZodObject<{
    limit: z.ZodNumber;
    windowSeconds: z.ZodNumber;
    keyBy: z.ZodOptional<z.ZodArray<z.ZodEnum<["company", "agent", "application", "connection", "tool"]>, "many">>;
}, "strip", z.ZodTypeAny, {
    limit: number;
    windowSeconds: number;
    keyBy?: ("agent" | "company" | "tool" | "application" | "connection")[] | undefined;
}, {
    limit: number;
    windowSeconds: number;
    keyBy?: ("agent" | "company" | "tool" | "application" | "connection")[] | undefined;
}>;
export declare const toolTrustRuleArgumentFiltersSchema: z.ZodEffects<z.ZodObject<{
    allowAny: z.ZodOptional<z.ZodBoolean>;
    exactHash: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    allowedHashes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    fieldEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    fieldNotEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    fieldIn: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnknown, "many">>>;
    fieldMatches: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    fieldExists: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    fieldAbsent: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    fieldEquals?: Record<string, unknown> | undefined;
    fieldNotEquals?: Record<string, unknown> | undefined;
    fieldIn?: Record<string, unknown[]> | undefined;
    fieldMatches?: Record<string, string> | undefined;
    fieldExists?: string[] | undefined;
    fieldAbsent?: string[] | undefined;
    allowAny?: boolean | undefined;
    exactHash?: string | null | undefined;
    allowedHashes?: string[] | undefined;
}, {
    fieldEquals?: Record<string, unknown> | undefined;
    fieldNotEquals?: Record<string, unknown> | undefined;
    fieldIn?: Record<string, unknown[]> | undefined;
    fieldMatches?: Record<string, string> | undefined;
    fieldExists?: string[] | undefined;
    fieldAbsent?: string[] | undefined;
    allowAny?: boolean | undefined;
    exactHash?: string | null | undefined;
    allowedHashes?: string[] | undefined;
}>, {
    fieldEquals?: Record<string, unknown> | undefined;
    fieldNotEquals?: Record<string, unknown> | undefined;
    fieldIn?: Record<string, unknown[]> | undefined;
    fieldMatches?: Record<string, string> | undefined;
    fieldExists?: string[] | undefined;
    fieldAbsent?: string[] | undefined;
    allowAny?: boolean | undefined;
    exactHash?: string | null | undefined;
    allowedHashes?: string[] | undefined;
}, {
    fieldEquals?: Record<string, unknown> | undefined;
    fieldNotEquals?: Record<string, unknown> | undefined;
    fieldIn?: Record<string, unknown[]> | undefined;
    fieldMatches?: Record<string, string> | undefined;
    fieldExists?: string[] | undefined;
    fieldAbsent?: string[] | undefined;
    allowAny?: boolean | undefined;
    exactHash?: string | null | undefined;
    allowedHashes?: string[] | undefined;
}>;
export declare const toolTrustRuleScopeSchema: z.ZodObject<{
    includeAgent: z.ZodOptional<z.ZodBoolean>;
    includeProject: z.ZodOptional<z.ZodBoolean>;
    includeIssue: z.ZodOptional<z.ZodBoolean>;
    includeApplication: z.ZodOptional<z.ZodBoolean>;
    includeConnection: z.ZodOptional<z.ZodBoolean>;
    includeCatalogEntry: z.ZodOptional<z.ZodBoolean>;
    includeTool: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    includeAgent?: boolean | undefined;
    includeProject?: boolean | undefined;
    includeIssue?: boolean | undefined;
    includeApplication?: boolean | undefined;
    includeConnection?: boolean | undefined;
    includeCatalogEntry?: boolean | undefined;
    includeTool?: boolean | undefined;
}, {
    includeAgent?: boolean | undefined;
    includeProject?: boolean | undefined;
    includeIssue?: boolean | undefined;
    includeApplication?: boolean | undefined;
    includeConnection?: boolean | undefined;
    includeCatalogEntry?: boolean | undefined;
    includeTool?: boolean | undefined;
}>;
export declare const toolTrustRuleBatchApprovalSchema: z.ZodObject<{
    enabled: z.ZodOptional<z.ZodBoolean>;
    maxBatchSize: z.ZodOptional<z.ZodNumber>;
    windowSeconds: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    enabled?: boolean | undefined;
    windowSeconds?: number | undefined;
    maxBatchSize?: number | undefined;
}, {
    enabled?: boolean | undefined;
    windowSeconds?: number | undefined;
    maxBatchSize?: number | undefined;
}>;
export declare const createToolTrustRuleFromActionRequestSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    priority: z.ZodDefault<z.ZodNumber>;
    approvalThreshold: z.ZodDefault<z.ZodNumber>;
    selectors: z.ZodOptional<z.ZodObject<{
        actorType: z.ZodOptional<z.ZodEnum<["agent", "user", "system", "plugin"]>>;
        agentId: z.ZodOptional<z.ZodString>;
        agentIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        projectId: z.ZodOptional<z.ZodString>;
        projectIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        routineId: z.ZodOptional<z.ZodString>;
        routineIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        issueId: z.ZodOptional<z.ZodString>;
        issueIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        gatewayId: z.ZodOptional<z.ZodString>;
        gatewayIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        gatewayPublicId: z.ZodOptional<z.ZodString>;
        gatewayPublicIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        gatewayTokenId: z.ZodOptional<z.ZodString>;
        gatewayTokenIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        clientSubjectType: z.ZodOptional<z.ZodEnum<["gateway_client", "heartbeat_run", "board_user", "agent"]>>;
        clientSubjectTypes: z.ZodOptional<z.ZodArray<z.ZodEnum<["gateway_client", "heartbeat_run", "board_user", "agent"]>, "many">>;
        clientName: z.ZodOptional<z.ZodString>;
        clientNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        externalClient: z.ZodOptional<z.ZodBoolean>;
        applicationId: z.ZodOptional<z.ZodString>;
        applicationIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        connectionId: z.ZodOptional<z.ZodString>;
        connectionIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        catalogEntryId: z.ZodOptional<z.ZodString>;
        catalogEntryIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        toolName: z.ZodOptional<z.ZodString>;
        toolNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        riskLevel: z.ZodOptional<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>>;
        riskLevels: z.ZodOptional<z.ZodArray<z.ZodEnum<["low", "medium", "high", "critical", "read", "write", "destructive"]>, "many">>;
    }, "strip", z.ZodTypeAny, {
        projectId?: string | undefined;
        agentId?: string | undefined;
        routineId?: string | undefined;
        issueId?: string | undefined;
        applicationId?: string | undefined;
        applicationIds?: string[] | undefined;
        connectionId?: string | undefined;
        connectionIds?: string[] | undefined;
        catalogEntryId?: string | undefined;
        catalogEntryIds?: string[] | undefined;
        actorType?: "user" | "agent" | "system" | "plugin" | undefined;
        agentIds?: string[] | undefined;
        projectIds?: string[] | undefined;
        routineIds?: string[] | undefined;
        issueIds?: string[] | undefined;
        gatewayId?: string | undefined;
        gatewayIds?: string[] | undefined;
        gatewayPublicId?: string | undefined;
        gatewayPublicIds?: string[] | undefined;
        gatewayTokenId?: string | undefined;
        gatewayTokenIds?: string[] | undefined;
        clientSubjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | undefined;
        clientSubjectTypes?: ("agent" | "gateway_client" | "heartbeat_run" | "board_user")[] | undefined;
        clientName?: string | undefined;
        clientNames?: string[] | undefined;
        externalClient?: boolean | undefined;
        toolName?: string | undefined;
        toolNames?: string[] | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
        riskLevels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
    }, {
        projectId?: string | undefined;
        agentId?: string | undefined;
        routineId?: string | undefined;
        issueId?: string | undefined;
        applicationId?: string | undefined;
        applicationIds?: string[] | undefined;
        connectionId?: string | undefined;
        connectionIds?: string[] | undefined;
        catalogEntryId?: string | undefined;
        catalogEntryIds?: string[] | undefined;
        actorType?: "user" | "agent" | "system" | "plugin" | undefined;
        agentIds?: string[] | undefined;
        projectIds?: string[] | undefined;
        routineIds?: string[] | undefined;
        issueIds?: string[] | undefined;
        gatewayId?: string | undefined;
        gatewayIds?: string[] | undefined;
        gatewayPublicId?: string | undefined;
        gatewayPublicIds?: string[] | undefined;
        gatewayTokenId?: string | undefined;
        gatewayTokenIds?: string[] | undefined;
        clientSubjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | undefined;
        clientSubjectTypes?: ("agent" | "gateway_client" | "heartbeat_run" | "board_user")[] | undefined;
        clientName?: string | undefined;
        clientNames?: string[] | undefined;
        externalClient?: boolean | undefined;
        toolName?: string | undefined;
        toolNames?: string[] | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
        riskLevels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
    }>>;
    scope: z.ZodOptional<z.ZodObject<{
        includeAgent: z.ZodOptional<z.ZodBoolean>;
        includeProject: z.ZodOptional<z.ZodBoolean>;
        includeIssue: z.ZodOptional<z.ZodBoolean>;
        includeApplication: z.ZodOptional<z.ZodBoolean>;
        includeConnection: z.ZodOptional<z.ZodBoolean>;
        includeCatalogEntry: z.ZodOptional<z.ZodBoolean>;
        includeTool: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        includeAgent?: boolean | undefined;
        includeProject?: boolean | undefined;
        includeIssue?: boolean | undefined;
        includeApplication?: boolean | undefined;
        includeConnection?: boolean | undefined;
        includeCatalogEntry?: boolean | undefined;
        includeTool?: boolean | undefined;
    }, {
        includeAgent?: boolean | undefined;
        includeProject?: boolean | undefined;
        includeIssue?: boolean | undefined;
        includeApplication?: boolean | undefined;
        includeConnection?: boolean | undefined;
        includeCatalogEntry?: boolean | undefined;
        includeTool?: boolean | undefined;
    }>>;
    argumentFilters: z.ZodOptional<z.ZodEffects<z.ZodObject<{
        allowAny: z.ZodOptional<z.ZodBoolean>;
        exactHash: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        allowedHashes: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        fieldEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        fieldNotEquals: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        fieldIn: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodUnknown, "many">>>;
        fieldMatches: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        fieldExists: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        fieldAbsent: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
        allowAny?: boolean | undefined;
        exactHash?: string | null | undefined;
        allowedHashes?: string[] | undefined;
    }, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
        allowAny?: boolean | undefined;
        exactHash?: string | null | undefined;
        allowedHashes?: string[] | undefined;
    }>, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
        allowAny?: boolean | undefined;
        exactHash?: string | null | undefined;
        allowedHashes?: string[] | undefined;
    }, {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
        allowAny?: boolean | undefined;
        exactHash?: string | null | undefined;
        allowedHashes?: string[] | undefined;
    }>>;
    expiresAt: z.ZodNullable<z.ZodOptional<z.ZodDate>>;
    batchApproval: z.ZodNullable<z.ZodOptional<z.ZodObject<{
        enabled: z.ZodOptional<z.ZodBoolean>;
        maxBatchSize: z.ZodOptional<z.ZodNumber>;
        windowSeconds: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        enabled?: boolean | undefined;
        windowSeconds?: number | undefined;
        maxBatchSize?: number | undefined;
    }, {
        enabled?: boolean | undefined;
        windowSeconds?: number | undefined;
        maxBatchSize?: number | undefined;
    }>>>;
}, "strip", z.ZodTypeAny, {
    priority: number;
    approvalThreshold: number;
    description?: string | null | undefined;
    name?: string | undefined;
    expiresAt?: Date | null | undefined;
    scope?: {
        includeAgent?: boolean | undefined;
        includeProject?: boolean | undefined;
        includeIssue?: boolean | undefined;
        includeApplication?: boolean | undefined;
        includeConnection?: boolean | undefined;
        includeCatalogEntry?: boolean | undefined;
        includeTool?: boolean | undefined;
    } | undefined;
    selectors?: {
        projectId?: string | undefined;
        agentId?: string | undefined;
        routineId?: string | undefined;
        issueId?: string | undefined;
        applicationId?: string | undefined;
        applicationIds?: string[] | undefined;
        connectionId?: string | undefined;
        connectionIds?: string[] | undefined;
        catalogEntryId?: string | undefined;
        catalogEntryIds?: string[] | undefined;
        actorType?: "user" | "agent" | "system" | "plugin" | undefined;
        agentIds?: string[] | undefined;
        projectIds?: string[] | undefined;
        routineIds?: string[] | undefined;
        issueIds?: string[] | undefined;
        gatewayId?: string | undefined;
        gatewayIds?: string[] | undefined;
        gatewayPublicId?: string | undefined;
        gatewayPublicIds?: string[] | undefined;
        gatewayTokenId?: string | undefined;
        gatewayTokenIds?: string[] | undefined;
        clientSubjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | undefined;
        clientSubjectTypes?: ("agent" | "gateway_client" | "heartbeat_run" | "board_user")[] | undefined;
        clientName?: string | undefined;
        clientNames?: string[] | undefined;
        externalClient?: boolean | undefined;
        toolName?: string | undefined;
        toolNames?: string[] | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
        riskLevels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
    } | undefined;
    argumentFilters?: {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
        allowAny?: boolean | undefined;
        exactHash?: string | null | undefined;
        allowedHashes?: string[] | undefined;
    } | undefined;
    batchApproval?: {
        enabled?: boolean | undefined;
        windowSeconds?: number | undefined;
        maxBatchSize?: number | undefined;
    } | null | undefined;
}, {
    description?: string | null | undefined;
    name?: string | undefined;
    priority?: number | undefined;
    expiresAt?: Date | null | undefined;
    scope?: {
        includeAgent?: boolean | undefined;
        includeProject?: boolean | undefined;
        includeIssue?: boolean | undefined;
        includeApplication?: boolean | undefined;
        includeConnection?: boolean | undefined;
        includeCatalogEntry?: boolean | undefined;
        includeTool?: boolean | undefined;
    } | undefined;
    selectors?: {
        projectId?: string | undefined;
        agentId?: string | undefined;
        routineId?: string | undefined;
        issueId?: string | undefined;
        applicationId?: string | undefined;
        applicationIds?: string[] | undefined;
        connectionId?: string | undefined;
        connectionIds?: string[] | undefined;
        catalogEntryId?: string | undefined;
        catalogEntryIds?: string[] | undefined;
        actorType?: "user" | "agent" | "system" | "plugin" | undefined;
        agentIds?: string[] | undefined;
        projectIds?: string[] | undefined;
        routineIds?: string[] | undefined;
        issueIds?: string[] | undefined;
        gatewayId?: string | undefined;
        gatewayIds?: string[] | undefined;
        gatewayPublicId?: string | undefined;
        gatewayPublicIds?: string[] | undefined;
        gatewayTokenId?: string | undefined;
        gatewayTokenIds?: string[] | undefined;
        clientSubjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | undefined;
        clientSubjectTypes?: ("agent" | "gateway_client" | "heartbeat_run" | "board_user")[] | undefined;
        clientName?: string | undefined;
        clientNames?: string[] | undefined;
        externalClient?: boolean | undefined;
        toolName?: string | undefined;
        toolNames?: string[] | undefined;
        riskLevel?: "critical" | "high" | "medium" | "low" | "read" | "write" | "destructive" | undefined;
        riskLevels?: ("critical" | "high" | "medium" | "low" | "read" | "write" | "destructive")[] | undefined;
    } | undefined;
    approvalThreshold?: number | undefined;
    argumentFilters?: {
        fieldEquals?: Record<string, unknown> | undefined;
        fieldNotEquals?: Record<string, unknown> | undefined;
        fieldIn?: Record<string, unknown[]> | undefined;
        fieldMatches?: Record<string, string> | undefined;
        fieldExists?: string[] | undefined;
        fieldAbsent?: string[] | undefined;
        allowAny?: boolean | undefined;
        exactHash?: string | null | undefined;
        allowedHashes?: string[] | undefined;
    } | undefined;
    batchApproval?: {
        enabled?: boolean | undefined;
        windowSeconds?: number | undefined;
        maxBatchSize?: number | undefined;
    } | null | undefined;
}>;
export type CreateToolTrustRuleFromActionRequest = z.infer<typeof createToolTrustRuleFromActionRequestSchema>;
export declare const revokeToolTrustRuleSchema: z.ZodObject<{
    reason: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    reason?: string | null | undefined;
}, {
    reason?: string | null | undefined;
}>;
export type RevokeToolTrustRule = z.infer<typeof revokeToolTrustRuleSchema>;
export declare const toolPolicyTestRequestSchema: z.ZodObject<{
    companyId: z.ZodString;
    actor: z.ZodObject<{
        actorType: z.ZodEnum<["agent", "user", "system", "plugin"]>;
        actorId: z.ZodString;
        agentId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        actorType: "user" | "agent" | "system" | "plugin";
        actorId: string;
        agentId?: string | null | undefined;
    }, {
        actorType: "user" | "agent" | "system" | "plugin";
        actorId: string;
        agentId?: string | null | undefined;
    }>;
    runContext: z.ZodNullable<z.ZodOptional<z.ZodObject<{
        heartbeatRunId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        issueId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        projectId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        routineId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        gatewayId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        gatewayPublicId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        gatewayTokenId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        clientSubjectType: z.ZodNullable<z.ZodOptional<z.ZodEnum<["gateway_client", "heartbeat_run", "board_user", "agent"]>>>;
        clientSubjectId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        clientName: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        externalClient: z.ZodNullable<z.ZodOptional<z.ZodBoolean>>;
    }, "strip", z.ZodTypeAny, {
        projectId?: string | null | undefined;
        routineId?: string | null | undefined;
        issueId?: string | null | undefined;
        gatewayId?: string | null | undefined;
        gatewayPublicId?: string | null | undefined;
        gatewayTokenId?: string | null | undefined;
        clientSubjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | null | undefined;
        clientName?: string | null | undefined;
        externalClient?: boolean | null | undefined;
        heartbeatRunId?: string | null | undefined;
        clientSubjectId?: string | null | undefined;
    }, {
        projectId?: string | null | undefined;
        routineId?: string | null | undefined;
        issueId?: string | null | undefined;
        gatewayId?: string | null | undefined;
        gatewayPublicId?: string | null | undefined;
        gatewayTokenId?: string | null | undefined;
        clientSubjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | null | undefined;
        clientName?: string | null | undefined;
        externalClient?: boolean | null | undefined;
        heartbeatRunId?: string | null | undefined;
        clientSubjectId?: string | null | undefined;
    }>>>;
    request: z.ZodObject<{
        applicationId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        connectionId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        catalogEntryId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        toolName: z.ZodString;
        arguments: z.ZodOptional<z.ZodUnknown>;
        idempotencyKey: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        sideEffecting: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        toolName: string;
        arguments?: unknown;
        idempotencyKey?: string | null | undefined;
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        sideEffecting?: boolean | undefined;
    }, {
        toolName: string;
        arguments?: unknown;
        idempotencyKey?: string | null | undefined;
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        sideEffecting?: boolean | undefined;
    }>;
    consumeRateLimit: z.ZodOptional<z.ZodBoolean>;
    writeAuditEvent: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    request: {
        toolName: string;
        arguments?: unknown;
        idempotencyKey?: string | null | undefined;
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        sideEffecting?: boolean | undefined;
    };
    companyId: string;
    actor: {
        actorType: "user" | "agent" | "system" | "plugin";
        actorId: string;
        agentId?: string | null | undefined;
    };
    runContext?: {
        projectId?: string | null | undefined;
        routineId?: string | null | undefined;
        issueId?: string | null | undefined;
        gatewayId?: string | null | undefined;
        gatewayPublicId?: string | null | undefined;
        gatewayTokenId?: string | null | undefined;
        clientSubjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | null | undefined;
        clientName?: string | null | undefined;
        externalClient?: boolean | null | undefined;
        heartbeatRunId?: string | null | undefined;
        clientSubjectId?: string | null | undefined;
    } | null | undefined;
    consumeRateLimit?: boolean | undefined;
    writeAuditEvent?: boolean | undefined;
}, {
    request: {
        toolName: string;
        arguments?: unknown;
        idempotencyKey?: string | null | undefined;
        applicationId?: string | null | undefined;
        connectionId?: string | null | undefined;
        catalogEntryId?: string | null | undefined;
        sideEffecting?: boolean | undefined;
    };
    companyId: string;
    actor: {
        actorType: "user" | "agent" | "system" | "plugin";
        actorId: string;
        agentId?: string | null | undefined;
    };
    runContext?: {
        projectId?: string | null | undefined;
        routineId?: string | null | undefined;
        issueId?: string | null | undefined;
        gatewayId?: string | null | undefined;
        gatewayPublicId?: string | null | undefined;
        gatewayTokenId?: string | null | undefined;
        clientSubjectType?: "agent" | "gateway_client" | "heartbeat_run" | "board_user" | null | undefined;
        clientName?: string | null | undefined;
        externalClient?: boolean | null | undefined;
        heartbeatRunId?: string | null | undefined;
        clientSubjectId?: string | null | undefined;
    } | null | undefined;
    consumeRateLimit?: boolean | undefined;
    writeAuditEvent?: boolean | undefined;
}>;
export type ToolPolicyTestRequestInput = z.infer<typeof toolPolicyTestRequestSchema>;
//# sourceMappingURL=tool-access.d.ts.map
import { z } from "zod";
export declare const envBindingPlainSchema: z.ZodObject<{
    type: z.ZodLiteral<"plain">;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: "plain";
    value: string;
}, {
    type: "plain";
    value: string;
}>;
export declare const envBindingSecretRefSchema: z.ZodObject<{
    type: z.ZodLiteral<"secret_ref">;
    secretId: z.ZodString;
    version: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
    projectionClass: z.ZodOptional<z.ZodEnum<["unclassified", "class_3_static_lease"]>>;
    projectionAllowlistKey: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    type: "secret_ref";
    secretId: string;
    version?: number | "latest" | undefined;
    projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
    projectionAllowlistKey?: string | null | undefined;
}, {
    type: "secret_ref";
    secretId: string;
    version?: number | "latest" | undefined;
    projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
    projectionAllowlistKey?: string | null | undefined;
}>;
export declare const envBindingUserSecretRefSchema: z.ZodObject<{
    type: z.ZodLiteral<"user_secret_ref">;
    key: z.ZodString;
    version: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
    required: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    allowMissingOverride: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    key: string;
    required: boolean;
    type: "user_secret_ref";
    allowMissingOverride: boolean;
    version?: number | "latest" | undefined;
}, {
    key: string;
    type: "user_secret_ref";
    required?: boolean | undefined;
    version?: number | "latest" | undefined;
    allowMissingOverride?: boolean | undefined;
}>;
export declare const envBindingSchema: z.ZodUnion<[z.ZodString, z.ZodObject<{
    type: z.ZodLiteral<"plain">;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: "plain";
    value: string;
}, {
    type: "plain";
    value: string;
}>, z.ZodObject<{
    type: z.ZodLiteral<"secret_ref">;
    secretId: z.ZodString;
    version: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
    projectionClass: z.ZodOptional<z.ZodEnum<["unclassified", "class_3_static_lease"]>>;
    projectionAllowlistKey: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    type: "secret_ref";
    secretId: string;
    version?: number | "latest" | undefined;
    projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
    projectionAllowlistKey?: string | null | undefined;
}, {
    type: "secret_ref";
    secretId: string;
    version?: number | "latest" | undefined;
    projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
    projectionAllowlistKey?: string | null | undefined;
}>, z.ZodObject<{
    type: z.ZodLiteral<"user_secret_ref">;
    key: z.ZodString;
    version: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
    required: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    allowMissingOverride: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    key: string;
    required: boolean;
    type: "user_secret_ref";
    allowMissingOverride: boolean;
    version?: number | "latest" | undefined;
}, {
    key: string;
    type: "user_secret_ref";
    required?: boolean | undefined;
    version?: number | "latest" | undefined;
    allowMissingOverride?: boolean | undefined;
}>]>;
export declare const envConfigSchema: z.ZodRecord<z.ZodString, z.ZodUnion<[z.ZodString, z.ZodObject<{
    type: z.ZodLiteral<"plain">;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: "plain";
    value: string;
}, {
    type: "plain";
    value: string;
}>, z.ZodObject<{
    type: z.ZodLiteral<"secret_ref">;
    secretId: z.ZodString;
    version: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
    projectionClass: z.ZodOptional<z.ZodEnum<["unclassified", "class_3_static_lease"]>>;
    projectionAllowlistKey: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    type: "secret_ref";
    secretId: string;
    version?: number | "latest" | undefined;
    projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
    projectionAllowlistKey?: string | null | undefined;
}, {
    type: "secret_ref";
    secretId: string;
    version?: number | "latest" | undefined;
    projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
    projectionAllowlistKey?: string | null | undefined;
}>, z.ZodObject<{
    type: z.ZodLiteral<"user_secret_ref">;
    key: z.ZodString;
    version: z.ZodOptional<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
    required: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    allowMissingOverride: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    key: string;
    required: boolean;
    type: "user_secret_ref";
    allowMissingOverride: boolean;
    version?: number | "latest" | undefined;
}, {
    key: string;
    type: "user_secret_ref";
    required?: boolean | undefined;
    version?: number | "latest" | undefined;
    allowMissingOverride?: boolean | undefined;
}>]>>;
export declare const createSecretSchema: z.ZodEffects<z.ZodObject<{
    name: z.ZodString;
    key: z.ZodOptional<z.ZodString>;
    provider: z.ZodOptional<z.ZodEnum<["local_encrypted", "aws_secrets_manager", "gcp_secret_manager", "vault"]>>;
    providerConfigId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    managedMode: z.ZodOptional<z.ZodEnum<["paperclip_managed", "external_reference"]>>;
    value: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    externalRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerMetadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    providerVersionRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    description?: string | null | undefined;
    key?: string | undefined;
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    provider?: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault" | undefined;
    providerConfigId?: string | null | undefined;
    managedMode?: "paperclip_managed" | "external_reference" | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
    providerVersionRef?: string | null | undefined;
}, {
    name: string;
    description?: string | null | undefined;
    key?: string | undefined;
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    provider?: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault" | undefined;
    providerConfigId?: string | null | undefined;
    managedMode?: "paperclip_managed" | "external_reference" | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
    providerVersionRef?: string | null | undefined;
}>, {
    name: string;
    description?: string | null | undefined;
    key?: string | undefined;
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    provider?: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault" | undefined;
    providerConfigId?: string | null | undefined;
    managedMode?: "paperclip_managed" | "external_reference" | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
    providerVersionRef?: string | null | undefined;
}, {
    name: string;
    description?: string | null | undefined;
    key?: string | undefined;
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    provider?: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault" | undefined;
    providerConfigId?: string | null | undefined;
    managedMode?: "paperclip_managed" | "external_reference" | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
    providerVersionRef?: string | null | undefined;
}>;
export type CreateSecret = z.infer<typeof createSecretSchema>;
export declare const rotateSecretSchema: z.ZodEffects<z.ZodObject<{
    value: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    externalRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerVersionRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerConfigId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
}, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
}>, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
}, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
}>;
export type RotateSecret = z.infer<typeof rotateSecretSchema>;
export declare const updateSecretSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    key: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<["active", "disabled", "archived", "deleted"]>>;
    providerConfigId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    externalRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerMetadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strip", z.ZodTypeAny, {
    description?: string | null | undefined;
    key?: string | undefined;
    status?: "active" | "archived" | "disabled" | "deleted" | undefined;
    name?: string | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
}, {
    description?: string | null | undefined;
    key?: string | undefined;
    status?: "active" | "archived" | "disabled" | "deleted" | undefined;
    name?: string | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
}>;
export type UpdateSecret = z.infer<typeof updateSecretSchema>;
export declare const secretBindingTargetSchema: z.ZodObject<{
    targetType: z.ZodEnum<["agent", "project", "environment", "routine", "plugin", "issue", "run", "tool_connection", "system"]>;
    targetId: z.ZodString;
    configPath: z.ZodString;
}, "strip", z.ZodTypeAny, {
    targetType: "project" | "agent" | "system" | "plugin" | "environment" | "routine" | "issue" | "run" | "tool_connection";
    targetId: string;
    configPath: string;
}, {
    targetType: "project" | "agent" | "system" | "plugin" | "environment" | "routine" | "issue" | "run" | "tool_connection";
    targetId: string;
    configPath: string;
}>;
export declare const createSecretBindingSchema: z.ZodObject<{
    targetType: z.ZodEnum<["agent", "project", "environment", "routine", "plugin", "issue", "run", "tool_connection", "system"]>;
    targetId: z.ZodString;
    configPath: z.ZodString;
} & {
    secretId: z.ZodString;
    versionSelector: z.ZodDefault<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
    required: z.ZodDefault<z.ZodBoolean>;
    label: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    projectionClass: z.ZodOptional<z.ZodEnum<["unclassified", "class_3_static_lease"]>>;
    projectionAllowlistKey: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    required: boolean;
    secretId: string;
    targetType: "project" | "agent" | "system" | "plugin" | "environment" | "routine" | "issue" | "run" | "tool_connection";
    targetId: string;
    configPath: string;
    versionSelector: number | "latest";
    label?: string | null | undefined;
    projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
    projectionAllowlistKey?: string | null | undefined;
}, {
    secretId: string;
    targetType: "project" | "agent" | "system" | "plugin" | "environment" | "routine" | "issue" | "run" | "tool_connection";
    targetId: string;
    configPath: string;
    required?: boolean | undefined;
    label?: string | null | undefined;
    projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
    projectionAllowlistKey?: string | null | undefined;
    versionSelector?: number | "latest" | undefined;
}>;
export type CreateSecretBinding = z.infer<typeof createSecretBindingSchema>;
export declare const createUserSecretDefinitionSchema: z.ZodObject<{
    key: z.ZodString;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    status: z.ZodOptional<z.ZodEnum<["active", "disabled", "archived"]>>;
    provider: z.ZodOptional<z.ZodEnum<["local_encrypted", "aws_secrets_manager", "gcp_secret_manager", "vault"]>>;
    providerConfigId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    managedMode: z.ZodOptional<z.ZodEnum<["paperclip_managed", "external_reference"]>>;
    providerMetadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    usageGuidance: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    key: string;
    name: string;
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | undefined;
    provider?: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault" | undefined;
    providerConfigId?: string | null | undefined;
    managedMode?: "paperclip_managed" | "external_reference" | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
    usageGuidance?: string | null | undefined;
}, {
    key: string;
    name: string;
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | undefined;
    provider?: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault" | undefined;
    providerConfigId?: string | null | undefined;
    managedMode?: "paperclip_managed" | "external_reference" | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
    usageGuidance?: string | null | undefined;
}>;
export type CreateUserSecretDefinition = z.infer<typeof createUserSecretDefinitionSchema>;
export declare const updateUserSecretDefinitionSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    status: z.ZodOptional<z.ZodEnum<["active", "disabled", "archived", "deleted"]>>;
    providerConfigId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerMetadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    usageGuidance: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "deleted" | undefined;
    name?: string | undefined;
    providerConfigId?: string | null | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
    usageGuidance?: string | null | undefined;
}, {
    description?: string | null | undefined;
    status?: "active" | "archived" | "disabled" | "deleted" | undefined;
    name?: string | undefined;
    providerConfigId?: string | null | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
    usageGuidance?: string | null | undefined;
}>;
export type UpdateUserSecretDefinition = z.infer<typeof updateUserSecretDefinitionSchema>;
export declare const createUserSecretValueSchema: z.ZodEffects<z.ZodObject<{
    definitionKey: z.ZodOptional<z.ZodString>;
    definitionId: z.ZodOptional<z.ZodString>;
    value: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    externalRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerVersionRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerConfigId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
    definitionKey?: string | undefined;
    definitionId?: string | undefined;
}, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
    definitionKey?: string | undefined;
    definitionId?: string | undefined;
}>, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
    definitionKey?: string | undefined;
    definitionId?: string | undefined;
}, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
    definitionKey?: string | undefined;
    definitionId?: string | undefined;
}>;
export type CreateUserSecretValue = z.infer<typeof createUserSecretValueSchema>;
export declare const updateUserSecretValueSchema: z.ZodObject<{
    status: z.ZodOptional<z.ZodEnum<["active", "disabled", "archived", "deleted"]>>;
    value: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    externalRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerVersionRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerConfigId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    status?: "active" | "archived" | "disabled" | "deleted" | undefined;
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
}, {
    status?: "active" | "archived" | "disabled" | "deleted" | undefined;
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
}>;
export type UpdateUserSecretValue = z.infer<typeof updateUserSecretValueSchema>;
export declare const rotateUserSecretValueSchema: z.ZodEffects<z.ZodObject<{
    value: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    externalRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerVersionRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerConfigId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
}, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
}>, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
}, {
    value?: string | null | undefined;
    externalRef?: string | null | undefined;
    providerConfigId?: string | null | undefined;
    providerVersionRef?: string | null | undefined;
}>;
export type RotateUserSecretValue = z.infer<typeof rotateUserSecretValueSchema>;
export declare const createUserSecretDeclarationSchema: z.ZodObject<{
    targetType: z.ZodEnum<["agent", "project", "environment", "routine", "plugin", "issue", "run", "tool_connection", "system"]>;
    targetId: z.ZodString;
    configPath: z.ZodString;
} & {
    definitionKey: z.ZodString;
    envKey: z.ZodString;
    versionSelector: z.ZodDefault<z.ZodUnion<[z.ZodLiteral<"latest">, z.ZodNumber]>>;
    required: z.ZodDefault<z.ZodBoolean>;
    allowMissingOverride: z.ZodDefault<z.ZodBoolean>;
    label: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    required: boolean;
    allowMissingOverride: boolean;
    targetType: "project" | "agent" | "system" | "plugin" | "environment" | "routine" | "issue" | "run" | "tool_connection";
    targetId: string;
    configPath: string;
    versionSelector: number | "latest";
    definitionKey: string;
    envKey: string;
    label?: string | null | undefined;
}, {
    targetType: "project" | "agent" | "system" | "plugin" | "environment" | "routine" | "issue" | "run" | "tool_connection";
    targetId: string;
    configPath: string;
    definitionKey: string;
    envKey: string;
    required?: boolean | undefined;
    label?: string | null | undefined;
    allowMissingOverride?: boolean | undefined;
    versionSelector?: number | "latest" | undefined;
}>;
export type CreateUserSecretDeclaration = z.infer<typeof createUserSecretDeclarationSchema>;
export declare const localEncryptedProviderConfigSchema: z.ZodObject<{
    backupReminderAcknowledged: z.ZodOptional<z.ZodBoolean>;
}, "strict", z.ZodTypeAny, {
    backupReminderAcknowledged?: boolean | undefined;
}, {
    backupReminderAcknowledged?: boolean | undefined;
}>;
export declare const awsSecretsManagerProviderConfigSchema: z.ZodObject<{
    region: z.ZodString;
    namespace: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    secretNamePrefix: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    kmsKeyId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    ownerTag: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    environmentTag: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    region: string;
    namespace?: string | null | undefined;
    secretNamePrefix?: string | null | undefined;
    kmsKeyId?: string | null | undefined;
    ownerTag?: string | null | undefined;
    environmentTag?: string | null | undefined;
}, {
    region: string;
    namespace?: string | null | undefined;
    secretNamePrefix?: string | null | undefined;
    kmsKeyId?: string | null | undefined;
    ownerTag?: string | null | undefined;
    environmentTag?: string | null | undefined;
}>;
export declare const gcpSecretManagerProviderConfigSchema: z.ZodObject<{
    projectId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    location: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    namespace: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    secretNamePrefix: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    projectId?: string | null | undefined;
    namespace?: string | null | undefined;
    secretNamePrefix?: string | null | undefined;
    location?: string | null | undefined;
}, {
    projectId?: string | null | undefined;
    namespace?: string | null | undefined;
    secretNamePrefix?: string | null | undefined;
    location?: string | null | undefined;
}>;
export declare const vaultProviderConfigSchema: z.ZodObject<{
    address: z.ZodNullable<z.ZodOptional<z.ZodEffects<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>, string, unknown>>>;
    namespace: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    mountPath: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    secretPathPrefix: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    namespace?: string | null | undefined;
    address?: string | null | undefined;
    mountPath?: string | null | undefined;
    secretPathPrefix?: string | null | undefined;
}, {
    namespace?: string | null | undefined;
    address?: unknown;
    mountPath?: string | null | undefined;
    secretPathPrefix?: string | null | undefined;
}>;
export declare const secretProviderConfigPayloadSchema: z.ZodDiscriminatedUnion<"provider", [z.ZodObject<{
    provider: z.ZodLiteral<"local_encrypted">;
    config: z.ZodObject<{
        backupReminderAcknowledged: z.ZodOptional<z.ZodBoolean>;
    }, "strict", z.ZodTypeAny, {
        backupReminderAcknowledged?: boolean | undefined;
    }, {
        backupReminderAcknowledged?: boolean | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    config: {
        backupReminderAcknowledged?: boolean | undefined;
    };
    provider: "local_encrypted";
}, {
    config: {
        backupReminderAcknowledged?: boolean | undefined;
    };
    provider: "local_encrypted";
}>, z.ZodObject<{
    provider: z.ZodLiteral<"aws_secrets_manager">;
    config: z.ZodObject<{
        region: z.ZodString;
        namespace: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        secretNamePrefix: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        kmsKeyId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        ownerTag: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        environmentTag: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        region: string;
        namespace?: string | null | undefined;
        secretNamePrefix?: string | null | undefined;
        kmsKeyId?: string | null | undefined;
        ownerTag?: string | null | undefined;
        environmentTag?: string | null | undefined;
    }, {
        region: string;
        namespace?: string | null | undefined;
        secretNamePrefix?: string | null | undefined;
        kmsKeyId?: string | null | undefined;
        ownerTag?: string | null | undefined;
        environmentTag?: string | null | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    config: {
        region: string;
        namespace?: string | null | undefined;
        secretNamePrefix?: string | null | undefined;
        kmsKeyId?: string | null | undefined;
        ownerTag?: string | null | undefined;
        environmentTag?: string | null | undefined;
    };
    provider: "aws_secrets_manager";
}, {
    config: {
        region: string;
        namespace?: string | null | undefined;
        secretNamePrefix?: string | null | undefined;
        kmsKeyId?: string | null | undefined;
        ownerTag?: string | null | undefined;
        environmentTag?: string | null | undefined;
    };
    provider: "aws_secrets_manager";
}>, z.ZodObject<{
    provider: z.ZodLiteral<"gcp_secret_manager">;
    config: z.ZodObject<{
        projectId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        location: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        namespace: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        secretNamePrefix: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        projectId?: string | null | undefined;
        namespace?: string | null | undefined;
        secretNamePrefix?: string | null | undefined;
        location?: string | null | undefined;
    }, {
        projectId?: string | null | undefined;
        namespace?: string | null | undefined;
        secretNamePrefix?: string | null | undefined;
        location?: string | null | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    config: {
        projectId?: string | null | undefined;
        namespace?: string | null | undefined;
        secretNamePrefix?: string | null | undefined;
        location?: string | null | undefined;
    };
    provider: "gcp_secret_manager";
}, {
    config: {
        projectId?: string | null | undefined;
        namespace?: string | null | undefined;
        secretNamePrefix?: string | null | undefined;
        location?: string | null | undefined;
    };
    provider: "gcp_secret_manager";
}>, z.ZodObject<{
    provider: z.ZodLiteral<"vault">;
    config: z.ZodObject<{
        address: z.ZodNullable<z.ZodOptional<z.ZodEffects<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>, string, unknown>>>;
        namespace: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        mountPath: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        secretPathPrefix: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, "strict", z.ZodTypeAny, {
        namespace?: string | null | undefined;
        address?: string | null | undefined;
        mountPath?: string | null | undefined;
        secretPathPrefix?: string | null | undefined;
    }, {
        namespace?: string | null | undefined;
        address?: unknown;
        mountPath?: string | null | undefined;
        secretPathPrefix?: string | null | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    config: {
        namespace?: string | null | undefined;
        address?: string | null | undefined;
        mountPath?: string | null | undefined;
        secretPathPrefix?: string | null | undefined;
    };
    provider: "vault";
}, {
    config: {
        namespace?: string | null | undefined;
        address?: unknown;
        mountPath?: string | null | undefined;
        secretPathPrefix?: string | null | undefined;
    };
    provider: "vault";
}>]>;
export declare const createSecretProviderConfigSchema: z.ZodEffects<z.ZodObject<{
    provider: z.ZodEnum<["local_encrypted", "aws_secrets_manager", "gcp_secret_manager", "vault"]>;
    displayName: z.ZodString;
    status: z.ZodOptional<z.ZodEnum<["ready", "warning", "coming_soon", "disabled"]>>;
    isDefault: z.ZodOptional<z.ZodBoolean>;
    config: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    config: Record<string, unknown>;
    provider: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault";
    displayName: string;
    status?: "warning" | "ready" | "coming_soon" | "disabled" | undefined;
    isDefault?: boolean | undefined;
}, {
    provider: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault";
    displayName: string;
    status?: "warning" | "ready" | "coming_soon" | "disabled" | undefined;
    config?: Record<string, unknown> | undefined;
    isDefault?: boolean | undefined;
}>, {
    config: Record<string, unknown>;
    provider: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault";
    displayName: string;
    status?: "warning" | "ready" | "coming_soon" | "disabled" | undefined;
    isDefault?: boolean | undefined;
}, {
    provider: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault";
    displayName: string;
    status?: "warning" | "ready" | "coming_soon" | "disabled" | undefined;
    config?: Record<string, unknown> | undefined;
    isDefault?: boolean | undefined;
}>;
export type CreateSecretProviderConfig = z.infer<typeof createSecretProviderConfigSchema>;
export declare const updateSecretProviderConfigSchema: z.ZodEffects<z.ZodObject<{
    displayName: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<["ready", "warning", "coming_soon", "disabled"]>>;
    isDefault: z.ZodOptional<z.ZodBoolean>;
    config: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    status?: "warning" | "ready" | "coming_soon" | "disabled" | undefined;
    config?: Record<string, unknown> | undefined;
    displayName?: string | undefined;
    isDefault?: boolean | undefined;
}, {
    status?: "warning" | "ready" | "coming_soon" | "disabled" | undefined;
    config?: Record<string, unknown> | undefined;
    displayName?: string | undefined;
    isDefault?: boolean | undefined;
}>, {
    status?: "warning" | "ready" | "coming_soon" | "disabled" | undefined;
    config?: Record<string, unknown> | undefined;
    displayName?: string | undefined;
    isDefault?: boolean | undefined;
}, {
    status?: "warning" | "ready" | "coming_soon" | "disabled" | undefined;
    config?: Record<string, unknown> | undefined;
    displayName?: string | undefined;
    isDefault?: boolean | undefined;
}>;
export type UpdateSecretProviderConfig = z.infer<typeof updateSecretProviderConfigSchema>;
export declare const remoteSecretImportPreviewSchema: z.ZodObject<{
    providerConfigId: z.ZodString;
    query: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    nextToken: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    pageSize: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    providerConfigId: string;
    query?: string | null | undefined;
    nextToken?: string | null | undefined;
    pageSize?: number | undefined;
}, {
    providerConfigId: string;
    query?: string | null | undefined;
    nextToken?: string | null | undefined;
    pageSize?: number | undefined;
}>;
export type RemoteSecretImportPreview = z.infer<typeof remoteSecretImportPreviewSchema>;
export declare const secretProviderConfigDiscoveryPreviewSchema: z.ZodEffects<z.ZodObject<{
    provider: z.ZodEnum<["local_encrypted", "aws_secrets_manager", "gcp_secret_manager", "vault"]>;
    config: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    query: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    nextToken: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    pageSize: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    config: Record<string, unknown>;
    provider: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault";
    query?: string | null | undefined;
    nextToken?: string | null | undefined;
    pageSize?: number | undefined;
}, {
    provider: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault";
    config?: Record<string, unknown> | undefined;
    query?: string | null | undefined;
    nextToken?: string | null | undefined;
    pageSize?: number | undefined;
}>, {
    config: Record<string, unknown>;
    provider: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault";
    query?: string | null | undefined;
    nextToken?: string | null | undefined;
    pageSize?: number | undefined;
}, {
    provider: "local_encrypted" | "aws_secrets_manager" | "gcp_secret_manager" | "vault";
    config?: Record<string, unknown> | undefined;
    query?: string | null | undefined;
    nextToken?: string | null | undefined;
    pageSize?: number | undefined;
}>;
export type SecretProviderConfigDiscoveryPreview = z.infer<typeof secretProviderConfigDiscoveryPreviewSchema>;
export declare const remoteSecretImportSelectionSchema: z.ZodObject<{
    externalRef: z.ZodString;
    name: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    key: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerVersionRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    providerMetadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strip", z.ZodTypeAny, {
    externalRef: string;
    description?: string | null | undefined;
    key?: string | null | undefined;
    name?: string | null | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
    providerVersionRef?: string | null | undefined;
}, {
    externalRef: string;
    description?: string | null | undefined;
    key?: string | null | undefined;
    name?: string | null | undefined;
    providerMetadata?: Record<string, unknown> | null | undefined;
    providerVersionRef?: string | null | undefined;
}>;
export declare const remoteSecretImportSchema: z.ZodObject<{
    providerConfigId: z.ZodString;
    secrets: z.ZodArray<z.ZodObject<{
        externalRef: z.ZodString;
        name: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        key: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        providerVersionRef: z.ZodNullable<z.ZodOptional<z.ZodString>>;
        providerMetadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    }, "strip", z.ZodTypeAny, {
        externalRef: string;
        description?: string | null | undefined;
        key?: string | null | undefined;
        name?: string | null | undefined;
        providerMetadata?: Record<string, unknown> | null | undefined;
        providerVersionRef?: string | null | undefined;
    }, {
        externalRef: string;
        description?: string | null | undefined;
        key?: string | null | undefined;
        name?: string | null | undefined;
        providerMetadata?: Record<string, unknown> | null | undefined;
        providerVersionRef?: string | null | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    secrets: {
        externalRef: string;
        description?: string | null | undefined;
        key?: string | null | undefined;
        name?: string | null | undefined;
        providerMetadata?: Record<string, unknown> | null | undefined;
        providerVersionRef?: string | null | undefined;
    }[];
    providerConfigId: string;
}, {
    secrets: {
        externalRef: string;
        description?: string | null | undefined;
        key?: string | null | undefined;
        name?: string | null | undefined;
        providerMetadata?: Record<string, unknown> | null | undefined;
        providerVersionRef?: string | null | undefined;
    }[];
    providerConfigId: string;
}>;
export type RemoteSecretImportSelection = z.infer<typeof remoteSecretImportSelectionSchema>;
export type RemoteSecretImport = z.infer<typeof remoteSecretImportSchema>;
//# sourceMappingURL=secret.d.ts.map
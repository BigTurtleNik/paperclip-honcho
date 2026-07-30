import { z } from "zod";
export declare const environmentDriverSchema: z.ZodEnum<["local", "ssh", "sandbox", "plugin"]>;
export declare const environmentStatusSchema: z.ZodEnum<["active", "archived"]>;
export declare const environmentLeaseStatusSchema: z.ZodEnum<["active", "released", "expired", "failed", "retained", "pending_cleanup"]>;
export declare const environmentLeaseCleanupStatusSchema: z.ZodEnum<["pending", "success", "failed"]>;
export declare const createEnvironmentSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    driver: z.ZodEnum<["local", "ssh", "sandbox", "plugin"]>;
    status: z.ZodDefault<z.ZodOptional<z.ZodEnum<["active", "archived"]>>>;
    config: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    envVars: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<[z.ZodString, z.ZodObject<{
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
    }>]>>>>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strict", z.ZodTypeAny, {
    status: "active" | "archived";
    config: Record<string, unknown>;
    name: string;
    driver: "plugin" | "local" | "ssh" | "sandbox";
    envVars: Record<string, string | {
        type: "plain";
        value: string;
    } | {
        type: "secret_ref";
        secretId: string;
        version?: number | "latest" | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
    } | {
        key: string;
        required: boolean;
        type: "user_secret_ref";
        allowMissingOverride: boolean;
        version?: number | "latest" | undefined;
    }>;
    description?: string | null | undefined;
    metadata?: Record<string, unknown> | null | undefined;
}, {
    name: string;
    driver: "plugin" | "local" | "ssh" | "sandbox";
    description?: string | null | undefined;
    status?: "active" | "archived" | undefined;
    config?: Record<string, unknown> | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    envVars?: Record<string, string | {
        type: "plain";
        value: string;
    } | {
        type: "secret_ref";
        secretId: string;
        version?: number | "latest" | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
    } | {
        key: string;
        type: "user_secret_ref";
        required?: boolean | undefined;
        version?: number | "latest" | undefined;
        allowMissingOverride?: boolean | undefined;
    }> | undefined;
}>;
export type CreateEnvironment = z.infer<typeof createEnvironmentSchema>;
export declare const updateEnvironmentSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    driver: z.ZodOptional<z.ZodEnum<["local", "ssh", "sandbox", "plugin"]>>;
    status: z.ZodOptional<z.ZodEnum<["active", "archived"]>>;
    config: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    envVars: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<[z.ZodString, z.ZodObject<{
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
    }>]>>>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strict", z.ZodTypeAny, {
    description?: string | null | undefined;
    status?: "active" | "archived" | undefined;
    config?: Record<string, unknown> | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    driver?: "plugin" | "local" | "ssh" | "sandbox" | undefined;
    envVars?: Record<string, string | {
        type: "plain";
        value: string;
    } | {
        type: "secret_ref";
        secretId: string;
        version?: number | "latest" | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
    } | {
        key: string;
        required: boolean;
        type: "user_secret_ref";
        allowMissingOverride: boolean;
        version?: number | "latest" | undefined;
    }> | undefined;
}, {
    description?: string | null | undefined;
    status?: "active" | "archived" | undefined;
    config?: Record<string, unknown> | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    driver?: "plugin" | "local" | "ssh" | "sandbox" | undefined;
    envVars?: Record<string, string | {
        type: "plain";
        value: string;
    } | {
        type: "secret_ref";
        secretId: string;
        version?: number | "latest" | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
    } | {
        key: string;
        type: "user_secret_ref";
        required?: boolean | undefined;
        version?: number | "latest" | undefined;
        allowMissingOverride?: boolean | undefined;
    }> | undefined;
}>;
export type UpdateEnvironment = z.infer<typeof updateEnvironmentSchema>;
export declare const probeEnvironmentConfigSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    driver: z.ZodEnum<["local", "ssh", "sandbox", "plugin"]>;
    config: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    envVars: z.ZodDefault<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<[z.ZodString, z.ZodObject<{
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
    }>]>>>>;
    metadata: z.ZodNullable<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "strict", z.ZodTypeAny, {
    config: Record<string, unknown>;
    driver: "plugin" | "local" | "ssh" | "sandbox";
    envVars: Record<string, string | {
        type: "plain";
        value: string;
    } | {
        type: "secret_ref";
        secretId: string;
        version?: number | "latest" | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
    } | {
        key: string;
        required: boolean;
        type: "user_secret_ref";
        allowMissingOverride: boolean;
        version?: number | "latest" | undefined;
    }>;
    description?: string | null | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
}, {
    driver: "plugin" | "local" | "ssh" | "sandbox";
    description?: string | null | undefined;
    config?: Record<string, unknown> | undefined;
    name?: string | undefined;
    metadata?: Record<string, unknown> | null | undefined;
    envVars?: Record<string, string | {
        type: "plain";
        value: string;
    } | {
        type: "secret_ref";
        secretId: string;
        version?: number | "latest" | undefined;
        projectionClass?: "unclassified" | "class_3_static_lease" | undefined;
        projectionAllowlistKey?: string | null | undefined;
    } | {
        key: string;
        type: "user_secret_ref";
        required?: boolean | undefined;
        version?: number | "latest" | undefined;
        allowMissingOverride?: boolean | undefined;
    }> | undefined;
}>;
export type ProbeEnvironmentConfig = z.infer<typeof probeEnvironmentConfigSchema>;
//# sourceMappingURL=environment.d.ts.map
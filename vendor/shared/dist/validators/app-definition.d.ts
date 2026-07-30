import { z } from "zod";
export declare const connectionMethodDefSchema: z.ZodEffects<z.ZodObject<{
    key: z.ZodString;
    transport: z.ZodEnum<["mcp_remote", "rest_api", "local_stdio"]>;
    auth: z.ZodEnum<["oauth", "api_key", "none"]>;
    ownershipModes: z.ZodArray<z.ZodEnum<["platform_shared", "platform_provisioned", "customer", "dcr"]>, "many">;
    whenToUse: z.ZodString;
    defaults: z.ZodOptional<z.ZodObject<{
        serverUrl: z.ZodOptional<z.ZodString>;
        discoveryUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        serviceHost: z.ZodOptional<z.ZodString>;
        templateKey: z.ZodOptional<z.ZodString>;
        authorizationEndpoint: z.ZodOptional<z.ZodString>;
        tokenEndpoint: z.ZodOptional<z.ZodString>;
        metadataUrl: z.ZodOptional<z.ZodString>;
        scopesHint: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        serverUrl?: string | undefined;
        discoveryUrl?: string | null | undefined;
        serviceHost?: string | undefined;
        templateKey?: string | undefined;
        authorizationEndpoint?: string | undefined;
        tokenEndpoint?: string | undefined;
        metadataUrl?: string | undefined;
        scopesHint?: string[] | undefined;
    }, {
        serverUrl?: string | undefined;
        discoveryUrl?: string | null | undefined;
        serviceHost?: string | undefined;
        templateKey?: string | undefined;
        authorizationEndpoint?: string | undefined;
        tokenEndpoint?: string | undefined;
        metadataUrl?: string | undefined;
        scopesHint?: string[] | undefined;
    }>>;
    tenantFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
        key: z.ZodString;
        label: z.ZodString;
        type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
        required: z.ZodOptional<z.ZodBoolean>;
        placeholder: z.ZodOptional<z.ZodString>;
        helperMd: z.ZodOptional<z.ZodString>;
        secret: z.ZodOptional<z.ZodBoolean>;
        prefix: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }>, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }>, "many">>;
    extensionFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
        key: z.ZodString;
        label: z.ZodString;
        type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
        required: z.ZodOptional<z.ZodBoolean>;
        placeholder: z.ZodOptional<z.ZodString>;
        helperMd: z.ZodOptional<z.ZodString>;
        secret: z.ZodOptional<z.ZodBoolean>;
        prefix: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }>, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }>, "many">>;
    credentialFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
        key: z.ZodString;
        label: z.ZodString;
        type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
        required: z.ZodOptional<z.ZodBoolean>;
        placeholder: z.ZodOptional<z.ZodString>;
        helperMd: z.ZodOptional<z.ZodString>;
        secret: z.ZodOptional<z.ZodBoolean>;
        prefix: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }>, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }, {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }>, "many">>;
    keyPlacement: z.ZodOptional<z.ZodObject<{
        location: z.ZodEnum<["header", "query", "body_json", "env"]>;
        name: z.ZodString;
        prefix: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        location: "env" | "header" | "query" | "body_json";
        prefix?: string | null | undefined;
    }, {
        name: string;
        location: "env" | "header" | "query" | "body_json";
        prefix?: string | null | undefined;
    }>>;
    guidanceMd: z.ZodString;
    consoleLinks: z.ZodOptional<z.ZodObject<{
        register: z.ZodOptional<z.ZodString>;
        keys: z.ZodOptional<z.ZodString>;
        settings: z.ZodOptional<z.ZodString>;
        docs: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        settings?: string | undefined;
        keys?: string | undefined;
        register?: string | undefined;
        docs?: string | undefined;
    }, {
        settings?: string | undefined;
        keys?: string | undefined;
        register?: string | undefined;
        docs?: string | undefined;
    }>>;
    warnings: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    variants: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        label: z.ZodString;
        whenToUse: z.ZodString;
        tenantFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
            type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
            required: z.ZodOptional<z.ZodBoolean>;
            placeholder: z.ZodOptional<z.ZodString>;
            helperMd: z.ZodOptional<z.ZodString>;
            secret: z.ZodOptional<z.ZodBoolean>;
            prefix: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, "many">>;
    }, "strip", z.ZodTypeAny, {
        key: string;
        label: string;
        whenToUse: string;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
    }, {
        key: string;
        label: string;
        whenToUse: string;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
    }>, "many">>;
    riskTier: z.ZodEnum<["S1", "S2", "S3", "S4"]>;
    requiredResourceFilters: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    key: string;
    auth: "none" | "oauth" | "api_key";
    transport: "local_stdio" | "mcp_remote" | "rest_api";
    ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
    whenToUse: string;
    guidanceMd: string;
    riskTier: "S1" | "S2" | "S3" | "S4";
    defaults?: {
        serverUrl?: string | undefined;
        discoveryUrl?: string | null | undefined;
        serviceHost?: string | undefined;
        templateKey?: string | undefined;
        authorizationEndpoint?: string | undefined;
        tokenEndpoint?: string | undefined;
        metadataUrl?: string | undefined;
        scopesHint?: string[] | undefined;
    } | undefined;
    tenantFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    extensionFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    credentialFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    keyPlacement?: {
        name: string;
        location: "env" | "header" | "query" | "body_json";
        prefix?: string | null | undefined;
    } | undefined;
    consoleLinks?: {
        settings?: string | undefined;
        keys?: string | undefined;
        register?: string | undefined;
        docs?: string | undefined;
    } | undefined;
    warnings?: string[] | undefined;
    variants?: {
        key: string;
        label: string;
        whenToUse: string;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
    }[] | undefined;
    requiredResourceFilters?: string[] | undefined;
}, {
    key: string;
    auth: "none" | "oauth" | "api_key";
    transport: "local_stdio" | "mcp_remote" | "rest_api";
    ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
    whenToUse: string;
    guidanceMd: string;
    riskTier: "S1" | "S2" | "S3" | "S4";
    defaults?: {
        serverUrl?: string | undefined;
        discoveryUrl?: string | null | undefined;
        serviceHost?: string | undefined;
        templateKey?: string | undefined;
        authorizationEndpoint?: string | undefined;
        tokenEndpoint?: string | undefined;
        metadataUrl?: string | undefined;
        scopesHint?: string[] | undefined;
    } | undefined;
    tenantFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    extensionFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    credentialFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    keyPlacement?: {
        name: string;
        location: "env" | "header" | "query" | "body_json";
        prefix?: string | null | undefined;
    } | undefined;
    consoleLinks?: {
        settings?: string | undefined;
        keys?: string | undefined;
        register?: string | undefined;
        docs?: string | undefined;
    } | undefined;
    warnings?: string[] | undefined;
    variants?: {
        key: string;
        label: string;
        whenToUse: string;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
    }[] | undefined;
    requiredResourceFilters?: string[] | undefined;
}>, {
    key: string;
    auth: "none" | "oauth" | "api_key";
    transport: "local_stdio" | "mcp_remote" | "rest_api";
    ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
    whenToUse: string;
    guidanceMd: string;
    riskTier: "S1" | "S2" | "S3" | "S4";
    defaults?: {
        serverUrl?: string | undefined;
        discoveryUrl?: string | null | undefined;
        serviceHost?: string | undefined;
        templateKey?: string | undefined;
        authorizationEndpoint?: string | undefined;
        tokenEndpoint?: string | undefined;
        metadataUrl?: string | undefined;
        scopesHint?: string[] | undefined;
    } | undefined;
    tenantFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    extensionFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    credentialFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    keyPlacement?: {
        name: string;
        location: "env" | "header" | "query" | "body_json";
        prefix?: string | null | undefined;
    } | undefined;
    consoleLinks?: {
        settings?: string | undefined;
        keys?: string | undefined;
        register?: string | undefined;
        docs?: string | undefined;
    } | undefined;
    warnings?: string[] | undefined;
    variants?: {
        key: string;
        label: string;
        whenToUse: string;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
    }[] | undefined;
    requiredResourceFilters?: string[] | undefined;
}, {
    key: string;
    auth: "none" | "oauth" | "api_key";
    transport: "local_stdio" | "mcp_remote" | "rest_api";
    ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
    whenToUse: string;
    guidanceMd: string;
    riskTier: "S1" | "S2" | "S3" | "S4";
    defaults?: {
        serverUrl?: string | undefined;
        discoveryUrl?: string | null | undefined;
        serviceHost?: string | undefined;
        templateKey?: string | undefined;
        authorizationEndpoint?: string | undefined;
        tokenEndpoint?: string | undefined;
        metadataUrl?: string | undefined;
        scopesHint?: string[] | undefined;
    } | undefined;
    tenantFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    extensionFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    credentialFields?: {
        key: string;
        type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
        label: string;
        required?: boolean | undefined;
        prefix?: string | undefined;
        placeholder?: string | undefined;
        helperMd?: string | undefined;
        secret?: boolean | undefined;
    }[] | undefined;
    keyPlacement?: {
        name: string;
        location: "env" | "header" | "query" | "body_json";
        prefix?: string | null | undefined;
    } | undefined;
    consoleLinks?: {
        settings?: string | undefined;
        keys?: string | undefined;
        register?: string | undefined;
        docs?: string | undefined;
    } | undefined;
    warnings?: string[] | undefined;
    variants?: {
        key: string;
        label: string;
        whenToUse: string;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
    }[] | undefined;
    requiredResourceFilters?: string[] | undefined;
}>;
export declare const appDefinitionSchema: z.ZodObject<{
    schemaVersion: z.ZodLiteral<1>;
    slug: z.ZodString;
    name: z.ZodString;
    description: z.ZodString;
    categories: z.ZodArray<z.ZodEnum<["ai", "analytics", "commerce", "communication", "content", "data", "developer", "productivity", "other"]>, "many">;
    featured: z.ZodOptional<z.ZodBoolean>;
    branding: z.ZodObject<{
        logoUrl: z.ZodString;
        darkLogoUrl: z.ZodOptional<z.ZodString>;
        backgroundColor: z.ZodOptional<z.ZodString>;
        accentColor: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        logoUrl: string;
        darkLogoUrl?: string | undefined;
        backgroundColor?: string | undefined;
        accentColor?: string | undefined;
    }, {
        logoUrl: string;
        darkLogoUrl?: string | undefined;
        backgroundColor?: string | undefined;
        accentColor?: string | undefined;
    }>;
    urlPatterns: z.ZodArray<z.ZodString, "many">;
    docsUrl: z.ZodOptional<z.ZodString>;
    methods: z.ZodArray<z.ZodEffects<z.ZodObject<{
        key: z.ZodString;
        transport: z.ZodEnum<["mcp_remote", "rest_api", "local_stdio"]>;
        auth: z.ZodEnum<["oauth", "api_key", "none"]>;
        ownershipModes: z.ZodArray<z.ZodEnum<["platform_shared", "platform_provisioned", "customer", "dcr"]>, "many">;
        whenToUse: z.ZodString;
        defaults: z.ZodOptional<z.ZodObject<{
            serverUrl: z.ZodOptional<z.ZodString>;
            discoveryUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            serviceHost: z.ZodOptional<z.ZodString>;
            templateKey: z.ZodOptional<z.ZodString>;
            authorizationEndpoint: z.ZodOptional<z.ZodString>;
            tokenEndpoint: z.ZodOptional<z.ZodString>;
            metadataUrl: z.ZodOptional<z.ZodString>;
            scopesHint: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        }, {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        }>>;
        tenantFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
            type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
            required: z.ZodOptional<z.ZodBoolean>;
            placeholder: z.ZodOptional<z.ZodString>;
            helperMd: z.ZodOptional<z.ZodString>;
            secret: z.ZodOptional<z.ZodBoolean>;
            prefix: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, "many">>;
        extensionFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
            type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
            required: z.ZodOptional<z.ZodBoolean>;
            placeholder: z.ZodOptional<z.ZodString>;
            helperMd: z.ZodOptional<z.ZodString>;
            secret: z.ZodOptional<z.ZodBoolean>;
            prefix: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, "many">>;
        credentialFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
            type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
            required: z.ZodOptional<z.ZodBoolean>;
            placeholder: z.ZodOptional<z.ZodString>;
            helperMd: z.ZodOptional<z.ZodString>;
            secret: z.ZodOptional<z.ZodBoolean>;
            prefix: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, "many">>;
        keyPlacement: z.ZodOptional<z.ZodObject<{
            location: z.ZodEnum<["header", "query", "body_json", "env"]>;
            name: z.ZodString;
            prefix: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        }, {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        }>>;
        guidanceMd: z.ZodString;
        consoleLinks: z.ZodOptional<z.ZodObject<{
            register: z.ZodOptional<z.ZodString>;
            keys: z.ZodOptional<z.ZodString>;
            settings: z.ZodOptional<z.ZodString>;
            docs: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        }, {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        }>>;
        warnings: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        variants: z.ZodOptional<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
            whenToUse: z.ZodString;
            tenantFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
                key: z.ZodString;
                label: z.ZodString;
                type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
                required: z.ZodOptional<z.ZodBoolean>;
                placeholder: z.ZodOptional<z.ZodString>;
                helperMd: z.ZodOptional<z.ZodString>;
                secret: z.ZodOptional<z.ZodBoolean>;
                prefix: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }, {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }>, {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }, {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }>, "many">>;
        }, "strip", z.ZodTypeAny, {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }, {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }>, "many">>;
        riskTier: z.ZodEnum<["S1", "S2", "S3", "S4"]>;
        requiredResourceFilters: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }, {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }>, {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }, {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }>, "many">;
    suggestable: z.ZodOptional<z.ZodBoolean>;
    availability: z.ZodOptional<z.ZodObject<{
        available: z.ZodBoolean;
        reason: z.ZodOptional<z.ZodString>;
        robotEmail: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        available: boolean;
        reason?: string | undefined;
        robotEmail?: string | undefined;
    }, {
        available: boolean;
        reason?: string | undefined;
        robotEmail?: string | undefined;
    }>>;
    ownershipAvailability: z.ZodOptional<z.ZodObject<{
        platform_shared: z.ZodOptional<z.ZodBoolean>;
        platform_provisioned: z.ZodOptional<z.ZodBoolean>;
        customer: z.ZodOptional<z.ZodBoolean>;
        dcr: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        platform_shared?: boolean | undefined;
        platform_provisioned?: boolean | undefined;
        customer?: boolean | undefined;
        dcr?: boolean | undefined;
    }, {
        platform_shared?: boolean | undefined;
        platform_provisioned?: boolean | undefined;
        customer?: boolean | undefined;
        dcr?: boolean | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    description: string;
    slug: string;
    name: string;
    urlPatterns: string[];
    categories: ("ai" | "analytics" | "commerce" | "communication" | "content" | "data" | "developer" | "productivity" | "other")[];
    schemaVersion: 1;
    branding: {
        logoUrl: string;
        darkLogoUrl?: string | undefined;
        backgroundColor?: string | undefined;
        accentColor?: string | undefined;
    };
    methods: {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }[];
    featured?: boolean | undefined;
    docsUrl?: string | undefined;
    suggestable?: boolean | undefined;
    availability?: {
        available: boolean;
        reason?: string | undefined;
        robotEmail?: string | undefined;
    } | undefined;
    ownershipAvailability?: {
        platform_shared?: boolean | undefined;
        platform_provisioned?: boolean | undefined;
        customer?: boolean | undefined;
        dcr?: boolean | undefined;
    } | undefined;
}, {
    description: string;
    slug: string;
    name: string;
    urlPatterns: string[];
    categories: ("ai" | "analytics" | "commerce" | "communication" | "content" | "data" | "developer" | "productivity" | "other")[];
    schemaVersion: 1;
    branding: {
        logoUrl: string;
        darkLogoUrl?: string | undefined;
        backgroundColor?: string | undefined;
        accentColor?: string | undefined;
    };
    methods: {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }[];
    featured?: boolean | undefined;
    docsUrl?: string | undefined;
    suggestable?: boolean | undefined;
    availability?: {
        available: boolean;
        reason?: string | undefined;
        robotEmail?: string | undefined;
    } | undefined;
    ownershipAvailability?: {
        platform_shared?: boolean | undefined;
        platform_provisioned?: boolean | undefined;
        customer?: boolean | undefined;
        dcr?: boolean | undefined;
    } | undefined;
}>;
export declare const appDefinitionsSchema: z.ZodEffects<z.ZodArray<z.ZodObject<{
    schemaVersion: z.ZodLiteral<1>;
    slug: z.ZodString;
    name: z.ZodString;
    description: z.ZodString;
    categories: z.ZodArray<z.ZodEnum<["ai", "analytics", "commerce", "communication", "content", "data", "developer", "productivity", "other"]>, "many">;
    featured: z.ZodOptional<z.ZodBoolean>;
    branding: z.ZodObject<{
        logoUrl: z.ZodString;
        darkLogoUrl: z.ZodOptional<z.ZodString>;
        backgroundColor: z.ZodOptional<z.ZodString>;
        accentColor: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        logoUrl: string;
        darkLogoUrl?: string | undefined;
        backgroundColor?: string | undefined;
        accentColor?: string | undefined;
    }, {
        logoUrl: string;
        darkLogoUrl?: string | undefined;
        backgroundColor?: string | undefined;
        accentColor?: string | undefined;
    }>;
    urlPatterns: z.ZodArray<z.ZodString, "many">;
    docsUrl: z.ZodOptional<z.ZodString>;
    methods: z.ZodArray<z.ZodEffects<z.ZodObject<{
        key: z.ZodString;
        transport: z.ZodEnum<["mcp_remote", "rest_api", "local_stdio"]>;
        auth: z.ZodEnum<["oauth", "api_key", "none"]>;
        ownershipModes: z.ZodArray<z.ZodEnum<["platform_shared", "platform_provisioned", "customer", "dcr"]>, "many">;
        whenToUse: z.ZodString;
        defaults: z.ZodOptional<z.ZodObject<{
            serverUrl: z.ZodOptional<z.ZodString>;
            discoveryUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            serviceHost: z.ZodOptional<z.ZodString>;
            templateKey: z.ZodOptional<z.ZodString>;
            authorizationEndpoint: z.ZodOptional<z.ZodString>;
            tokenEndpoint: z.ZodOptional<z.ZodString>;
            metadataUrl: z.ZodOptional<z.ZodString>;
            scopesHint: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        }, {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        }>>;
        tenantFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
            type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
            required: z.ZodOptional<z.ZodBoolean>;
            placeholder: z.ZodOptional<z.ZodString>;
            helperMd: z.ZodOptional<z.ZodString>;
            secret: z.ZodOptional<z.ZodBoolean>;
            prefix: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, "many">>;
        extensionFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
            type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
            required: z.ZodOptional<z.ZodBoolean>;
            placeholder: z.ZodOptional<z.ZodString>;
            helperMd: z.ZodOptional<z.ZodString>;
            secret: z.ZodOptional<z.ZodBoolean>;
            prefix: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, "many">>;
        credentialFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
            type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
            required: z.ZodOptional<z.ZodBoolean>;
            placeholder: z.ZodOptional<z.ZodString>;
            helperMd: z.ZodOptional<z.ZodString>;
            secret: z.ZodOptional<z.ZodBoolean>;
            prefix: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }, {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }>, "many">>;
        keyPlacement: z.ZodOptional<z.ZodObject<{
            location: z.ZodEnum<["header", "query", "body_json", "env"]>;
            name: z.ZodString;
            prefix: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        }, {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        }>>;
        guidanceMd: z.ZodString;
        consoleLinks: z.ZodOptional<z.ZodObject<{
            register: z.ZodOptional<z.ZodString>;
            keys: z.ZodOptional<z.ZodString>;
            settings: z.ZodOptional<z.ZodString>;
            docs: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        }, {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        }>>;
        warnings: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        variants: z.ZodOptional<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            label: z.ZodString;
            whenToUse: z.ZodString;
            tenantFields: z.ZodOptional<z.ZodArray<z.ZodEffects<z.ZodObject<{
                key: z.ZodString;
                label: z.ZodString;
                type: z.ZodEnum<["text", "password", "textarea", "datetime", "select", "checkbox"]>;
                required: z.ZodOptional<z.ZodBoolean>;
                placeholder: z.ZodOptional<z.ZodString>;
                helperMd: z.ZodOptional<z.ZodString>;
                secret: z.ZodOptional<z.ZodBoolean>;
                prefix: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }, {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }>, {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }, {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }>, "many">>;
        }, "strip", z.ZodTypeAny, {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }, {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }>, "many">>;
        riskTier: z.ZodEnum<["S1", "S2", "S3", "S4"]>;
        requiredResourceFilters: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }, {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }>, {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }, {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }>, "many">;
    suggestable: z.ZodOptional<z.ZodBoolean>;
    availability: z.ZodOptional<z.ZodObject<{
        available: z.ZodBoolean;
        reason: z.ZodOptional<z.ZodString>;
        robotEmail: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        available: boolean;
        reason?: string | undefined;
        robotEmail?: string | undefined;
    }, {
        available: boolean;
        reason?: string | undefined;
        robotEmail?: string | undefined;
    }>>;
    ownershipAvailability: z.ZodOptional<z.ZodObject<{
        platform_shared: z.ZodOptional<z.ZodBoolean>;
        platform_provisioned: z.ZodOptional<z.ZodBoolean>;
        customer: z.ZodOptional<z.ZodBoolean>;
        dcr: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        platform_shared?: boolean | undefined;
        platform_provisioned?: boolean | undefined;
        customer?: boolean | undefined;
        dcr?: boolean | undefined;
    }, {
        platform_shared?: boolean | undefined;
        platform_provisioned?: boolean | undefined;
        customer?: boolean | undefined;
        dcr?: boolean | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    description: string;
    slug: string;
    name: string;
    urlPatterns: string[];
    categories: ("ai" | "analytics" | "commerce" | "communication" | "content" | "data" | "developer" | "productivity" | "other")[];
    schemaVersion: 1;
    branding: {
        logoUrl: string;
        darkLogoUrl?: string | undefined;
        backgroundColor?: string | undefined;
        accentColor?: string | undefined;
    };
    methods: {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }[];
    featured?: boolean | undefined;
    docsUrl?: string | undefined;
    suggestable?: boolean | undefined;
    availability?: {
        available: boolean;
        reason?: string | undefined;
        robotEmail?: string | undefined;
    } | undefined;
    ownershipAvailability?: {
        platform_shared?: boolean | undefined;
        platform_provisioned?: boolean | undefined;
        customer?: boolean | undefined;
        dcr?: boolean | undefined;
    } | undefined;
}, {
    description: string;
    slug: string;
    name: string;
    urlPatterns: string[];
    categories: ("ai" | "analytics" | "commerce" | "communication" | "content" | "data" | "developer" | "productivity" | "other")[];
    schemaVersion: 1;
    branding: {
        logoUrl: string;
        darkLogoUrl?: string | undefined;
        backgroundColor?: string | undefined;
        accentColor?: string | undefined;
    };
    methods: {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }[];
    featured?: boolean | undefined;
    docsUrl?: string | undefined;
    suggestable?: boolean | undefined;
    availability?: {
        available: boolean;
        reason?: string | undefined;
        robotEmail?: string | undefined;
    } | undefined;
    ownershipAvailability?: {
        platform_shared?: boolean | undefined;
        platform_provisioned?: boolean | undefined;
        customer?: boolean | undefined;
        dcr?: boolean | undefined;
    } | undefined;
}>, "many">, {
    description: string;
    slug: string;
    name: string;
    urlPatterns: string[];
    categories: ("ai" | "analytics" | "commerce" | "communication" | "content" | "data" | "developer" | "productivity" | "other")[];
    schemaVersion: 1;
    branding: {
        logoUrl: string;
        darkLogoUrl?: string | undefined;
        backgroundColor?: string | undefined;
        accentColor?: string | undefined;
    };
    methods: {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }[];
    featured?: boolean | undefined;
    docsUrl?: string | undefined;
    suggestable?: boolean | undefined;
    availability?: {
        available: boolean;
        reason?: string | undefined;
        robotEmail?: string | undefined;
    } | undefined;
    ownershipAvailability?: {
        platform_shared?: boolean | undefined;
        platform_provisioned?: boolean | undefined;
        customer?: boolean | undefined;
        dcr?: boolean | undefined;
    } | undefined;
}[], {
    description: string;
    slug: string;
    name: string;
    urlPatterns: string[];
    categories: ("ai" | "analytics" | "commerce" | "communication" | "content" | "data" | "developer" | "productivity" | "other")[];
    schemaVersion: 1;
    branding: {
        logoUrl: string;
        darkLogoUrl?: string | undefined;
        backgroundColor?: string | undefined;
        accentColor?: string | undefined;
    };
    methods: {
        key: string;
        auth: "none" | "oauth" | "api_key";
        transport: "local_stdio" | "mcp_remote" | "rest_api";
        ownershipModes: ("platform_shared" | "platform_provisioned" | "customer" | "dcr")[];
        whenToUse: string;
        guidanceMd: string;
        riskTier: "S1" | "S2" | "S3" | "S4";
        defaults?: {
            serverUrl?: string | undefined;
            discoveryUrl?: string | null | undefined;
            serviceHost?: string | undefined;
            templateKey?: string | undefined;
            authorizationEndpoint?: string | undefined;
            tokenEndpoint?: string | undefined;
            metadataUrl?: string | undefined;
            scopesHint?: string[] | undefined;
        } | undefined;
        tenantFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        extensionFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        credentialFields?: {
            key: string;
            type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
            label: string;
            required?: boolean | undefined;
            prefix?: string | undefined;
            placeholder?: string | undefined;
            helperMd?: string | undefined;
            secret?: boolean | undefined;
        }[] | undefined;
        keyPlacement?: {
            name: string;
            location: "env" | "header" | "query" | "body_json";
            prefix?: string | null | undefined;
        } | undefined;
        consoleLinks?: {
            settings?: string | undefined;
            keys?: string | undefined;
            register?: string | undefined;
            docs?: string | undefined;
        } | undefined;
        warnings?: string[] | undefined;
        variants?: {
            key: string;
            label: string;
            whenToUse: string;
            tenantFields?: {
                key: string;
                type: "text" | "textarea" | "select" | "password" | "datetime" | "checkbox";
                label: string;
                required?: boolean | undefined;
                prefix?: string | undefined;
                placeholder?: string | undefined;
                helperMd?: string | undefined;
                secret?: boolean | undefined;
            }[] | undefined;
        }[] | undefined;
        requiredResourceFilters?: string[] | undefined;
    }[];
    featured?: boolean | undefined;
    docsUrl?: string | undefined;
    suggestable?: boolean | undefined;
    availability?: {
        available: boolean;
        reason?: string | undefined;
        robotEmail?: string | undefined;
    } | undefined;
    ownershipAvailability?: {
        platform_shared?: boolean | undefined;
        platform_provisioned?: boolean | undefined;
        customer?: boolean | undefined;
        dcr?: boolean | undefined;
    } | undefined;
}[]>;
//# sourceMappingURL=app-definition.d.ts.map
import { z } from "zod";
export declare const SKILL_POLICY_ACTIONS: readonly ["skills.create", "skills.import", "skills.install", "skills.edit", "skills.update", "skills.test", "skills.reset", "skills.remove"];
export declare const SKILL_POLICY_SOURCE_TYPES: readonly ["workspace", "catalog", "git", "external_package", "generated", "unknown"];
export declare const skillPolicyActionSchema: z.ZodEnum<["skills.create", "skills.import", "skills.install", "skills.edit", "skills.update", "skills.test", "skills.reset", "skills.remove"]>;
export declare const skillPolicySourceTypeSchema: z.ZodEnum<["workspace", "catalog", "git", "external_package", "generated", "unknown"]>;
export declare const skillPolicyEffectSchema: z.ZodEnum<["allow", "deny"]>;
export declare function normalizeSkillPolicySourceLocator(value: string): string;
export declare const skillPolicySubjectSchema: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
    type: z.ZodLiteral<"all_agents">;
}, "strict", z.ZodTypeAny, {
    type: "all_agents";
}, {
    type: "all_agents";
}>, z.ZodObject<{
    type: z.ZodLiteral<"agents">;
    agentIds: z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>;
}, "strict", z.ZodTypeAny, {
    type: "agents";
    agentIds: string[];
}, {
    type: "agents";
    agentIds: string[];
}>, z.ZodObject<{
    type: z.ZodLiteral<"roles">;
    roles: z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>;
}, "strict", z.ZodTypeAny, {
    type: "roles";
    roles: string[];
}, {
    type: "roles";
    roles: string[];
}>]>;
export declare const skillPolicyResourceSelectorSchema: z.ZodEffects<z.ZodObject<{
    skillIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    skillKeys: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>>;
    sourceTypes: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodEnum<["workspace", "catalog", "git", "external_package", "generated", "unknown"]>, "many">, ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[], ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[]>>;
    sourceLocators: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>, "many">, string[], string[]>>;
}, "strict", z.ZodTypeAny, {
    skillIds?: string[] | undefined;
    skillKeys?: string[] | undefined;
    sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
    sourceLocators?: string[] | undefined;
}, {
    skillIds?: string[] | undefined;
    skillKeys?: string[] | undefined;
    sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
    sourceLocators?: string[] | undefined;
}>, {
    skillIds?: string[] | undefined;
    skillKeys?: string[] | undefined;
    sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
    sourceLocators?: string[] | undefined;
}, {
    skillIds?: string[] | undefined;
    skillKeys?: string[] | undefined;
    sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
    sourceLocators?: string[] | undefined;
}>;
export declare const skillPolicyRuleSchema: z.ZodObject<{
    id: z.ZodString;
    priority: z.ZodNumber;
    effect: z.ZodEnum<["allow", "deny"]>;
    subject: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
        type: z.ZodLiteral<"all_agents">;
    }, "strict", z.ZodTypeAny, {
        type: "all_agents";
    }, {
        type: "all_agents";
    }>, z.ZodObject<{
        type: z.ZodLiteral<"agents">;
        agentIds: z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>;
    }, "strict", z.ZodTypeAny, {
        type: "agents";
        agentIds: string[];
    }, {
        type: "agents";
        agentIds: string[];
    }>, z.ZodObject<{
        type: z.ZodLiteral<"roles">;
        roles: z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>;
    }, "strict", z.ZodTypeAny, {
        type: "roles";
        roles: string[];
    }, {
        type: "roles";
        roles: string[];
    }>]>;
    actions: z.ZodEffects<z.ZodArray<z.ZodEnum<["skills.create", "skills.import", "skills.install", "skills.edit", "skills.update", "skills.test", "skills.reset", "skills.remove"]>, "many">, ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[], ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[]>;
    resources: z.ZodOptional<z.ZodEffects<z.ZodObject<{
        skillIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        skillKeys: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>>;
        sourceTypes: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodEnum<["workspace", "catalog", "git", "external_package", "generated", "unknown"]>, "many">, ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[], ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[]>>;
        sourceLocators: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>, "many">, string[], string[]>>;
    }, "strict", z.ZodTypeAny, {
        skillIds?: string[] | undefined;
        skillKeys?: string[] | undefined;
        sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
        sourceLocators?: string[] | undefined;
    }, {
        skillIds?: string[] | undefined;
        skillKeys?: string[] | undefined;
        sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
        sourceLocators?: string[] | undefined;
    }>, {
        skillIds?: string[] | undefined;
        skillKeys?: string[] | undefined;
        sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
        sourceLocators?: string[] | undefined;
    }, {
        skillIds?: string[] | undefined;
        skillKeys?: string[] | undefined;
        sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
        sourceLocators?: string[] | undefined;
    }>>;
}, "strict", z.ZodTypeAny, {
    id: string;
    priority: number;
    subject: {
        type: "all_agents";
    } | {
        type: "agents";
        agentIds: string[];
    } | {
        type: "roles";
        roles: string[];
    };
    effect: "deny" | "allow";
    actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
    resources?: {
        skillIds?: string[] | undefined;
        skillKeys?: string[] | undefined;
        sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
        sourceLocators?: string[] | undefined;
    } | undefined;
}, {
    id: string;
    priority: number;
    subject: {
        type: "all_agents";
    } | {
        type: "agents";
        agentIds: string[];
    } | {
        type: "roles";
        roles: string[];
    };
    effect: "deny" | "allow";
    actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
    resources?: {
        skillIds?: string[] | undefined;
        skillKeys?: string[] | undefined;
        sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
        sourceLocators?: string[] | undefined;
    } | undefined;
}>;
export declare const skillPolicyDocumentSchema: z.ZodObject<{
    schemaVersion: z.ZodLiteral<1>;
    defaultEffect: z.ZodEnum<["allow", "deny"]>;
    rules: z.ZodEffects<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        priority: z.ZodNumber;
        effect: z.ZodEnum<["allow", "deny"]>;
        subject: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
            type: z.ZodLiteral<"all_agents">;
        }, "strict", z.ZodTypeAny, {
            type: "all_agents";
        }, {
            type: "all_agents";
        }>, z.ZodObject<{
            type: z.ZodLiteral<"agents">;
            agentIds: z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>;
        }, "strict", z.ZodTypeAny, {
            type: "agents";
            agentIds: string[];
        }, {
            type: "agents";
            agentIds: string[];
        }>, z.ZodObject<{
            type: z.ZodLiteral<"roles">;
            roles: z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>;
        }, "strict", z.ZodTypeAny, {
            type: "roles";
            roles: string[];
        }, {
            type: "roles";
            roles: string[];
        }>]>;
        actions: z.ZodEffects<z.ZodArray<z.ZodEnum<["skills.create", "skills.import", "skills.install", "skills.edit", "skills.update", "skills.test", "skills.reset", "skills.remove"]>, "many">, ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[], ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[]>;
        resources: z.ZodOptional<z.ZodEffects<z.ZodObject<{
            skillIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            skillKeys: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>>;
            sourceTypes: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodEnum<["workspace", "catalog", "git", "external_package", "generated", "unknown"]>, "many">, ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[], ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[]>>;
            sourceLocators: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>, "many">, string[], string[]>>;
        }, "strict", z.ZodTypeAny, {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        }, {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        }>, {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        }, {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        }>>;
    }, "strict", z.ZodTypeAny, {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }, {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }>, "many">, {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }[], {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }[]>;
}, "strict", z.ZodTypeAny, {
    schemaVersion: 1;
    defaultEffect: "deny" | "allow";
    rules: {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }[];
}, {
    schemaVersion: 1;
    defaultEffect: "deny" | "allow";
    rules: {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }[];
}>;
export declare const replaceSkillPolicySchema: z.ZodObject<{
    schemaVersion: z.ZodLiteral<1>;
    defaultEffect: z.ZodEnum<["allow", "deny"]>;
    rules: z.ZodEffects<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        priority: z.ZodNumber;
        effect: z.ZodEnum<["allow", "deny"]>;
        subject: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
            type: z.ZodLiteral<"all_agents">;
        }, "strict", z.ZodTypeAny, {
            type: "all_agents";
        }, {
            type: "all_agents";
        }>, z.ZodObject<{
            type: z.ZodLiteral<"agents">;
            agentIds: z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>;
        }, "strict", z.ZodTypeAny, {
            type: "agents";
            agentIds: string[];
        }, {
            type: "agents";
            agentIds: string[];
        }>, z.ZodObject<{
            type: z.ZodLiteral<"roles">;
            roles: z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>;
        }, "strict", z.ZodTypeAny, {
            type: "roles";
            roles: string[];
        }, {
            type: "roles";
            roles: string[];
        }>]>;
        actions: z.ZodEffects<z.ZodArray<z.ZodEnum<["skills.create", "skills.import", "skills.install", "skills.edit", "skills.update", "skills.test", "skills.reset", "skills.remove"]>, "many">, ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[], ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[]>;
        resources: z.ZodOptional<z.ZodEffects<z.ZodObject<{
            skillIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            skillKeys: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodString, "many">, string[], string[]>>;
            sourceTypes: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodEnum<["workspace", "catalog", "git", "external_package", "generated", "unknown"]>, "many">, ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[], ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[]>>;
            sourceLocators: z.ZodOptional<z.ZodEffects<z.ZodArray<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>, "many">, string[], string[]>>;
        }, "strict", z.ZodTypeAny, {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        }, {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        }>, {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        }, {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        }>>;
    }, "strict", z.ZodTypeAny, {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }, {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }>, "many">, {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }[], {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }[]>;
} & {
    expectedRevision: z.ZodNumber;
}, "strict", z.ZodTypeAny, {
    schemaVersion: 1;
    defaultEffect: "deny" | "allow";
    rules: {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }[];
    expectedRevision: number;
}, {
    schemaVersion: 1;
    defaultEffect: "deny" | "allow";
    rules: {
        id: string;
        priority: number;
        subject: {
            type: "all_agents";
        } | {
            type: "agents";
            agentIds: string[];
        } | {
            type: "roles";
            roles: string[];
        };
        effect: "deny" | "allow";
        actions: ("skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove")[];
        resources?: {
            skillIds?: string[] | undefined;
            skillKeys?: string[] | undefined;
            sourceTypes?: ("unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated")[] | undefined;
            sourceLocators?: string[] | undefined;
        } | undefined;
    }[];
    expectedRevision: number;
}>;
export declare const skillPolicyEvaluationResourceSchema: z.ZodObject<{
    skillId: z.ZodOptional<z.ZodString>;
    skillKey: z.ZodOptional<z.ZodString>;
    sourceType: z.ZodOptional<z.ZodEnum<["workspace", "catalog", "git", "external_package", "generated", "unknown"]>>;
    sourceLocator: z.ZodOptional<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>>;
}, "strict", z.ZodTypeAny, {
    skillId?: string | undefined;
    skillKey?: string | undefined;
    sourceType?: "unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated" | undefined;
    sourceLocator?: string | undefined;
}, {
    skillId?: string | undefined;
    skillKey?: string | undefined;
    sourceType?: "unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated" | undefined;
    sourceLocator?: string | undefined;
}>;
export declare const evaluateSkillPolicySchema: z.ZodObject<{
    action: z.ZodEnum<["skills.create", "skills.import", "skills.install", "skills.edit", "skills.update", "skills.test", "skills.reset", "skills.remove"]>;
    resource: z.ZodDefault<z.ZodObject<{
        skillId: z.ZodOptional<z.ZodString>;
        skillKey: z.ZodOptional<z.ZodString>;
        sourceType: z.ZodOptional<z.ZodEnum<["workspace", "catalog", "git", "external_package", "generated", "unknown"]>>;
        sourceLocator: z.ZodOptional<z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>>;
    }, "strict", z.ZodTypeAny, {
        skillId?: string | undefined;
        skillKey?: string | undefined;
        sourceType?: "unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated" | undefined;
        sourceLocator?: string | undefined;
    }, {
        skillId?: string | undefined;
        skillKey?: string | undefined;
        sourceType?: "unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated" | undefined;
        sourceLocator?: string | undefined;
    }>>;
    principal: z.ZodOptional<z.ZodObject<{
        agentId: z.ZodString;
    }, "strict", z.ZodTypeAny, {
        agentId: string;
    }, {
        agentId: string;
    }>>;
}, "strict", z.ZodTypeAny, {
    resource: {
        skillId?: string | undefined;
        skillKey?: string | undefined;
        sourceType?: "unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated" | undefined;
        sourceLocator?: string | undefined;
    };
    action: "skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove";
    principal?: {
        agentId: string;
    } | undefined;
}, {
    action: "skills.create" | "skills.import" | "skills.install" | "skills.edit" | "skills.update" | "skills.test" | "skills.reset" | "skills.remove";
    resource?: {
        skillId?: string | undefined;
        skillKey?: string | undefined;
        sourceType?: "unknown" | "workspace" | "catalog" | "git" | "external_package" | "generated" | undefined;
        sourceLocator?: string | undefined;
    } | undefined;
    principal?: {
        agentId: string;
    } | undefined;
}>;
export type SkillPolicyAction = z.infer<typeof skillPolicyActionSchema>;
export type SkillPolicySourceType = z.infer<typeof skillPolicySourceTypeSchema>;
export type SkillPolicyEffect = z.infer<typeof skillPolicyEffectSchema>;
export type SkillPolicySubject = z.infer<typeof skillPolicySubjectSchema>;
export type SkillPolicyResourceSelector = z.infer<typeof skillPolicyResourceSelectorSchema>;
export type SkillPolicyRule = z.infer<typeof skillPolicyRuleSchema>;
export type SkillPolicyDocument = z.infer<typeof skillPolicyDocumentSchema>;
export type ReplaceSkillPolicy = z.infer<typeof replaceSkillPolicySchema>;
export type SkillPolicyEvaluationResource = z.infer<typeof skillPolicyEvaluationResourceSchema>;
export type EvaluateSkillPolicy = z.infer<typeof evaluateSkillPolicySchema>;
export type EffectiveSkillPolicy = SkillPolicyDocument & {
    revision: number;
    materialized: boolean;
};
export type SkillPolicyDecisionReason = "platform_invariant" | "no_policy_default" | "explicit_rule" | "policy_default" | "legacy_compatibility";
export type SkillPolicyDecision = {
    allowed: boolean;
    action: SkillPolicyAction;
    reason: SkillPolicyDecisionReason;
    policyRevision: number;
    matchedRuleId: string | null;
    remediation: string | null;
};
//# sourceMappingURL=skill-policy.d.ts.map
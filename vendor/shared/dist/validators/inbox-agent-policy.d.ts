import { z } from "zod";
export declare const inboxAgentPolicyModeSchema: z.ZodEnum<["open", "allowlist", "disabled"]>;
export declare const updateInboxAgentPolicySchema: z.ZodEffects<z.ZodObject<{
    mode: z.ZodEnum<["open", "allowlist", "disabled"]>;
    allowedAgentIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
}, "strict", z.ZodTypeAny, {
    mode: "open" | "disabled" | "allowlist";
    allowedAgentIds: string[];
}, {
    mode: "open" | "disabled" | "allowlist";
    allowedAgentIds?: string[] | undefined;
}>, {
    mode: "open" | "disabled" | "allowlist";
    allowedAgentIds: string[];
}, {
    mode: "open" | "disabled" | "allowlist";
    allowedAgentIds?: string[] | undefined;
}>;
export type UpdateInboxAgentPolicy = z.infer<typeof updateInboxAgentPolicySchema>;
//# sourceMappingURL=inbox-agent-policy.d.ts.map
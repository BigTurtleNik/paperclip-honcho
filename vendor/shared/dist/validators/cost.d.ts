import { z } from "zod";
export declare const createCostEventSchema: z.ZodEffects<z.ZodObject<{
    agentId: z.ZodString;
    issueId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    projectId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    goalId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    heartbeatRunId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    billingCode: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    provider: z.ZodString;
    biller: z.ZodOptional<z.ZodString>;
    billingType: z.ZodDefault<z.ZodOptional<z.ZodEnum<["metered_api", "subscription_included", "subscription_overage", "credits", "fixed", "unknown"]>>>;
    costStatus: z.ZodDefault<z.ZodOptional<z.ZodEnum<["reported", "unpriced"]>>>;
    model: z.ZodString;
    inputTokens: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    cachedInputTokens: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    outputTokens: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    costCents: z.ZodNumber;
    occurredAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    agentId: string;
    provider: string;
    model: string;
    costCents: number;
    inputTokens: number;
    cachedInputTokens: number;
    outputTokens: number;
    billingType: "unknown" | "metered_api" | "subscription_included" | "subscription_overage" | "credits" | "fixed";
    costStatus: "reported" | "unpriced";
    occurredAt: string;
    projectId?: string | null | undefined;
    goalId?: string | null | undefined;
    billingCode?: string | null | undefined;
    issueId?: string | null | undefined;
    heartbeatRunId?: string | null | undefined;
    biller?: string | undefined;
}, {
    agentId: string;
    provider: string;
    model: string;
    costCents: number;
    occurredAt: string;
    projectId?: string | null | undefined;
    goalId?: string | null | undefined;
    billingCode?: string | null | undefined;
    issueId?: string | null | undefined;
    heartbeatRunId?: string | null | undefined;
    inputTokens?: number | undefined;
    cachedInputTokens?: number | undefined;
    outputTokens?: number | undefined;
    biller?: string | undefined;
    billingType?: "unknown" | "metered_api" | "subscription_included" | "subscription_overage" | "credits" | "fixed" | undefined;
    costStatus?: "reported" | "unpriced" | undefined;
}>, {
    biller: string;
    agentId: string;
    provider: string;
    model: string;
    costCents: number;
    inputTokens: number;
    cachedInputTokens: number;
    outputTokens: number;
    billingType: "unknown" | "metered_api" | "subscription_included" | "subscription_overage" | "credits" | "fixed";
    costStatus: "reported" | "unpriced";
    occurredAt: string;
    projectId?: string | null | undefined;
    goalId?: string | null | undefined;
    billingCode?: string | null | undefined;
    issueId?: string | null | undefined;
    heartbeatRunId?: string | null | undefined;
}, {
    agentId: string;
    provider: string;
    model: string;
    costCents: number;
    occurredAt: string;
    projectId?: string | null | undefined;
    goalId?: string | null | undefined;
    billingCode?: string | null | undefined;
    issueId?: string | null | undefined;
    heartbeatRunId?: string | null | undefined;
    inputTokens?: number | undefined;
    cachedInputTokens?: number | undefined;
    outputTokens?: number | undefined;
    biller?: string | undefined;
    billingType?: "unknown" | "metered_api" | "subscription_included" | "subscription_overage" | "credits" | "fixed" | undefined;
    costStatus?: "reported" | "unpriced" | undefined;
}>;
export type CreateCostEvent = z.infer<typeof createCostEventSchema>;
export declare const updateBudgetSchema: z.ZodObject<{
    budgetMonthlyCents: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    budgetMonthlyCents: number;
}, {
    budgetMonthlyCents: number;
}>;
export type UpdateBudget = z.infer<typeof updateBudgetSchema>;
//# sourceMappingURL=cost.d.ts.map
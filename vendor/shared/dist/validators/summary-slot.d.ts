import { z } from "zod";
export declare const summarySlotScopeKindSchema: z.ZodEnum<["project", "workspaces_overview", "project_workspace"]>;
export declare const summarySlotKeySchema: z.ZodEnum<["header"]>;
export declare const summarySlotStatusSchema: z.ZodEnum<["idle", "generating", "failed"]>;
export declare const summarySlotScopeSelectorSchema: z.ZodEffects<z.ZodObject<{
    scopeKind: z.ZodEnum<["project", "workspaces_overview", "project_workspace"]>;
    scopeId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    slotKey: z.ZodEnum<["header"]>;
}, "strict", z.ZodTypeAny, {
    scopeKind: "project" | "workspaces_overview" | "project_workspace";
    slotKey: "header";
    scopeId?: string | null | undefined;
}, {
    scopeKind: "project" | "workspaces_overview" | "project_workspace";
    slotKey: "header";
    scopeId?: string | null | undefined;
}>, {
    scopeKind: "project" | "workspaces_overview" | "project_workspace";
    slotKey: "header";
    scopeId?: string | null | undefined;
}, {
    scopeKind: "project" | "workspaces_overview" | "project_workspace";
    slotKey: "header";
    scopeId?: string | null | undefined;
}>;
export declare const summarySlotQuerySchema: z.ZodObject<{
    scopeId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    scopeId?: string | null | undefined;
}, {
    scopeId?: string | null | undefined;
}>;
export declare const generateSummarySlotSchema: z.ZodObject<{
    scopeId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    scopeId?: string | null | undefined;
}, {
    scopeId?: string | null | undefined;
}>;
export declare const writeSummarySlotSchema: z.ZodObject<{
    scopeId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    markdown: z.ZodString;
    title: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    changeSummary: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    baseRevisionId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    generationIssueId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    model: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strict", z.ZodTypeAny, {
    markdown: string;
    title?: string | null | undefined;
    changeSummary?: string | null | undefined;
    baseRevisionId?: string | null | undefined;
    scopeId?: string | null | undefined;
    generationIssueId?: string | null | undefined;
    model?: string | null | undefined;
}, {
    markdown: string;
    title?: string | null | undefined;
    changeSummary?: string | null | undefined;
    baseRevisionId?: string | null | undefined;
    scopeId?: string | null | undefined;
    generationIssueId?: string | null | undefined;
    model?: string | null | undefined;
}>;
export type SummarySlotScopeSelectorInput = z.infer<typeof summarySlotScopeSelectorSchema>;
export type GenerateSummarySlotInput = z.infer<typeof generateSummarySlotSchema>;
export type WriteSummarySlotInput = z.infer<typeof writeSummarySlotSchema>;
//# sourceMappingURL=summary-slot.d.ts.map
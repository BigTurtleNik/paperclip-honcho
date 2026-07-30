import { z } from "zod";
export declare const smokeRunTriggerSchema: z.ZodEnum<["manual", "routine", "ci"]>;
export declare const smokeRunStatusSchema: z.ZodEnum<["running", "passed", "failed", "cancelled"]>;
export declare const smokeRunStepPathSchema: z.ZodEnum<["P1", "P2", "P3", "P4", "P5", "P6", "P7"]>;
export declare const smokeRunStepStatusSchema: z.ZodEnum<["pass", "fail", "skipped"]>;
export declare const createSmokeRunSchema: z.ZodObject<{
    trigger: z.ZodDefault<z.ZodEnum<["manual", "routine", "ci"]>>;
    summary: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strict", z.ZodTypeAny, {
    summary: Record<string, unknown>;
    trigger: "manual" | "routine" | "ci";
}, {
    summary?: Record<string, unknown> | undefined;
    trigger?: "manual" | "routine" | "ci" | undefined;
}>;
export declare const updateSmokeRunSchema: z.ZodObject<{
    status: z.ZodEnum<["running", "passed", "failed", "cancelled"]>;
    summary: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strict", z.ZodTypeAny, {
    status: "running" | "cancelled" | "failed" | "passed";
    summary?: Record<string, unknown> | undefined;
}, {
    status: "running" | "cancelled" | "failed" | "passed";
    summary?: Record<string, unknown> | undefined;
}>;
export declare const recordSmokeRunStepSchema: z.ZodObject<{
    path: z.ZodEnum<["P1", "P2", "P3", "P4", "P5", "P6", "P7"]>;
    scenarioStep: z.ZodString;
    status: z.ZodEnum<["pass", "fail", "skipped"]>;
    detail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    screenshotArtifactRef: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    durationMs: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, "strict", z.ZodTypeAny, {
    status: "skipped" | "pass" | "fail";
    path: "P1" | "P2" | "P3" | "P4" | "P5" | "P6" | "P7";
    scenarioStep: string;
    detail?: string | null | undefined;
    screenshotArtifactRef?: Record<string, unknown> | null | undefined;
    durationMs?: number | null | undefined;
}, {
    status: "skipped" | "pass" | "fail";
    path: "P1" | "P2" | "P3" | "P4" | "P5" | "P6" | "P7";
    scenarioStep: string;
    detail?: string | null | undefined;
    screenshotArtifactRef?: Record<string, unknown> | null | undefined;
    durationMs?: number | null | undefined;
}>;
export type CreateSmokeRun = z.infer<typeof createSmokeRunSchema>;
export type UpdateSmokeRun = z.infer<typeof updateSmokeRunSchema>;
export type RecordSmokeRunStep = z.infer<typeof recordSmokeRunStepSchema>;
//# sourceMappingURL=smoke-lab.d.ts.map
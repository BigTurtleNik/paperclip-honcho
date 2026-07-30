import { z } from "zod";
export declare const resourceMembershipStateSchema: z.ZodEnum<["joined", "left"]>;
export declare const updateResourceMembershipSchema: z.ZodEffects<z.ZodEffects<z.ZodObject<{
    state: z.ZodOptional<z.ZodEnum<["joined", "left"]>>;
    starred: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    state?: "joined" | "left" | undefined;
    starred?: boolean | undefined;
}, {
    state?: "joined" | "left" | undefined;
    starred?: boolean | undefined;
}>, {
    state?: "joined" | "left" | undefined;
    starred?: boolean | undefined;
}, {
    state?: "joined" | "left" | undefined;
    starred?: boolean | undefined;
}>, {
    state?: "joined" | "left" | undefined;
    starred?: boolean | undefined;
}, {
    state?: "joined" | "left" | undefined;
    starred?: boolean | undefined;
}>;
export type UpdateResourceMembership = z.infer<typeof updateResourceMembershipSchema>;
//# sourceMappingURL=resource-memberships.d.ts.map
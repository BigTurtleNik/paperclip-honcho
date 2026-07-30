import { z } from "zod";
export declare const folderKindSchema: z.ZodEnum<["routine", "skill"]>;
export declare const folderSlugSchema: z.ZodString;
export declare const folderSchema: z.ZodObject<{
    id: z.ZodString;
    companyId: z.ZodString;
    kind: z.ZodEnum<["routine", "skill"]>;
    parentId: z.ZodNullable<z.ZodString>;
    name: z.ZodString;
    slug: z.ZodString;
    systemKey: z.ZodNullable<z.ZodString>;
    path: z.ZodString;
    depth: z.ZodNumber;
    color: z.ZodNullable<z.ZodString>;
    position: z.ZodNumber;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    companyId: string;
    color: string | null;
    slug: string;
    kind: "routine" | "skill";
    id: string;
    name: string;
    parentId: string | null;
    createdAt: Date;
    updatedAt: Date;
    path: string;
    systemKey: string | null;
    depth: number;
    position: number;
}, {
    companyId: string;
    color: string | null;
    slug: string;
    kind: "routine" | "skill";
    id: string;
    name: string;
    parentId: string | null;
    createdAt: Date;
    updatedAt: Date;
    path: string;
    systemKey: string | null;
    depth: number;
    position: number;
}>;
export declare const folderListItemSchema: z.ZodObject<{
    id: z.ZodString;
    companyId: z.ZodString;
    kind: z.ZodEnum<["routine", "skill"]>;
    parentId: z.ZodNullable<z.ZodString>;
    name: z.ZodString;
    slug: z.ZodString;
    systemKey: z.ZodNullable<z.ZodString>;
    path: z.ZodString;
    depth: z.ZodNumber;
    color: z.ZodNullable<z.ZodString>;
    position: z.ZodNumber;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
} & {
    itemCount: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    companyId: string;
    color: string | null;
    slug: string;
    kind: "routine" | "skill";
    id: string;
    name: string;
    parentId: string | null;
    createdAt: Date;
    updatedAt: Date;
    path: string;
    systemKey: string | null;
    depth: number;
    position: number;
    itemCount: number;
}, {
    companyId: string;
    color: string | null;
    slug: string;
    kind: "routine" | "skill";
    id: string;
    name: string;
    parentId: string | null;
    createdAt: Date;
    updatedAt: Date;
    path: string;
    systemKey: string | null;
    depth: number;
    position: number;
    itemCount: number;
}>;
export declare const folderListResultSchema: z.ZodObject<{
    kind: z.ZodEnum<["routine", "skill"]>;
    folders: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        companyId: z.ZodString;
        kind: z.ZodEnum<["routine", "skill"]>;
        parentId: z.ZodNullable<z.ZodString>;
        name: z.ZodString;
        slug: z.ZodString;
        systemKey: z.ZodNullable<z.ZodString>;
        path: z.ZodString;
        depth: z.ZodNumber;
        color: z.ZodNullable<z.ZodString>;
        position: z.ZodNumber;
        createdAt: z.ZodDate;
        updatedAt: z.ZodDate;
    } & {
        itemCount: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        companyId: string;
        color: string | null;
        slug: string;
        kind: "routine" | "skill";
        id: string;
        name: string;
        parentId: string | null;
        createdAt: Date;
        updatedAt: Date;
        path: string;
        systemKey: string | null;
        depth: number;
        position: number;
        itemCount: number;
    }, {
        companyId: string;
        color: string | null;
        slug: string;
        kind: "routine" | "skill";
        id: string;
        name: string;
        parentId: string | null;
        createdAt: Date;
        updatedAt: Date;
        path: string;
        systemKey: string | null;
        depth: number;
        position: number;
        itemCount: number;
    }>, "many">;
    allCount: z.ZodNumber;
    unfiledCount: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    kind: "routine" | "skill";
    folders: {
        companyId: string;
        color: string | null;
        slug: string;
        kind: "routine" | "skill";
        id: string;
        name: string;
        parentId: string | null;
        createdAt: Date;
        updatedAt: Date;
        path: string;
        systemKey: string | null;
        depth: number;
        position: number;
        itemCount: number;
    }[];
    allCount: number;
    unfiledCount: number;
}, {
    kind: "routine" | "skill";
    folders: {
        companyId: string;
        color: string | null;
        slug: string;
        kind: "routine" | "skill";
        id: string;
        name: string;
        parentId: string | null;
        createdAt: Date;
        updatedAt: Date;
        path: string;
        systemKey: string | null;
        depth: number;
        position: number;
        itemCount: number;
    }[];
    allCount: number;
    unfiledCount: number;
}>;
export declare const createFolderSchema: z.ZodObject<{
    kind: z.ZodEnum<["routine", "skill"]>;
    parentId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    name: z.ZodString;
    slug: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    color: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    position: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
}, "strip", z.ZodTypeAny, {
    kind: "routine" | "skill";
    name: string;
    color?: string | null | undefined;
    slug?: string | null | undefined;
    parentId?: string | null | undefined;
    position?: number | null | undefined;
}, {
    kind: "routine" | "skill";
    name: string;
    color?: string | null | undefined;
    slug?: string | null | undefined;
    parentId?: string | null | undefined;
    position?: number | null | undefined;
}>;
export declare const updateFolderSchema: z.ZodEffects<z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodString>;
    color: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    position: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    color?: string | null | undefined;
    slug?: string | undefined;
    name?: string | undefined;
    position?: number | undefined;
}, {
    color?: string | null | undefined;
    slug?: string | undefined;
    name?: string | undefined;
    position?: number | undefined;
}>, {
    color?: string | null | undefined;
    slug?: string | undefined;
    name?: string | undefined;
    position?: number | undefined;
}, {
    color?: string | null | undefined;
    slug?: string | undefined;
    name?: string | undefined;
    position?: number | undefined;
}>;
export declare const moveFolderSchema: z.ZodObject<{
    parentId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    position: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    position: number;
    parentId?: string | null | undefined;
}, {
    position: number;
    parentId?: string | null | undefined;
}>;
export declare const ensureMySkillFolderSchema: z.ZodDefault<z.ZodObject<{
    slug: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    slug?: string | null | undefined;
}, {
    slug?: string | null | undefined;
}>>;
export declare const moveFolderItemSchema: z.ZodObject<{
    kind: z.ZodEnum<["routine", "skill"]>;
    itemId: z.ZodString;
    folderId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    kind: "routine" | "skill";
    itemId: string;
    folderId?: string | null | undefined;
}, {
    kind: "routine" | "skill";
    itemId: string;
    folderId?: string | null | undefined;
}>;
export type CreateFolder = z.infer<typeof createFolderSchema>;
export type UpdateFolder = z.infer<typeof updateFolderSchema>;
export type MoveFolder = z.infer<typeof moveFolderSchema>;
export type MoveFolderItem = z.infer<typeof moveFolderItemSchema>;
export type EnsureMySkillFolder = z.infer<typeof ensureMySkillFolderSchema>;
//# sourceMappingURL=folder.d.ts.map
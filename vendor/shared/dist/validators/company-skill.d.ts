import { z } from "zod";
export declare const companySkillSourceTypeSchema: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
export declare const companySkillTrustLevelSchema: z.ZodEnum<["markdown_only", "assets", "scripts_executables"]>;
export declare const companySkillCompatibilitySchema: z.ZodEnum<["compatible", "unknown", "invalid"]>;
export declare const companySkillSourceBadgeSchema: z.ZodEnum<["paperclip", "github", "local", "url", "catalog", "skills_sh"]>;
export declare const companySkillSharingScopeSchema: z.ZodEnum<["private", "company", "public_link"]>;
export declare const companySkillListSortSchema: z.ZodEnum<["alphabetical", "recent", "installs", "stars", "agents", "forks"]>;
export declare const companySkillListIncludeSchema: z.ZodEnum<["lastEditor"]>;
export declare const companySkillFileInventoryEntrySchema: z.ZodObject<{
    path: z.ZodString;
    kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
}, "strip", z.ZodTypeAny, {
    kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
    path: string;
}, {
    kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
    path: string;
}>;
export declare const companySkillVersionFileInventoryEntrySchema: z.ZodObject<{
    path: z.ZodString;
    kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
} & {
    content: z.ZodString;
}, "strip", z.ZodTypeAny, {
    kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
    path: string;
    content: string;
}, {
    kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
    path: string;
    content: string;
}>;
export declare const companySkillSchema: z.ZodObject<{
    id: z.ZodString;
    companyId: z.ZodString;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    folderPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    key: z.ZodString;
    slug: z.ZodString;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodString>;
    markdown: z.ZodString;
    sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
    sourceLocator: z.ZodNullable<z.ZodString>;
    sourceRef: z.ZodNullable<z.ZodString>;
    trustLevel: z.ZodEnum<["markdown_only", "assets", "scripts_executables"]>;
    compatibility: z.ZodEnum<["compatible", "unknown", "invalid"]>;
    fileInventory: z.ZodDefault<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
    }, "strip", z.ZodTypeAny, {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }, {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }>, "many">>;
    iconUrl: z.ZodNullable<z.ZodString>;
    color: z.ZodNullable<z.ZodString>;
    tagline: z.ZodNullable<z.ZodString>;
    authorName: z.ZodNullable<z.ZodString>;
    homepageUrl: z.ZodNullable<z.ZodString>;
    categories: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    sharingScope: z.ZodEnum<["private", "company", "public_link"]>;
    publicShareToken: z.ZodNullable<z.ZodString>;
    forkedFromSkillId: z.ZodNullable<z.ZodString>;
    forkedFromCompanyId: z.ZodNullable<z.ZodString>;
    starCount: z.ZodNumber;
    installCount: z.ZodNumber;
    forkCount: z.ZodNumber;
    currentVersionId: z.ZodNullable<z.ZodString>;
    metadata: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    description: string | null;
    key: string;
    companyId: string;
    color: string | null;
    slug: string;
    id: string;
    name: string;
    markdown: string;
    createdAt: Date;
    updatedAt: Date;
    metadata: Record<string, unknown> | null;
    categories: string[];
    currentVersionId: string | null;
    sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
    sourceLocator: string | null;
    sourceRef: string | null;
    trustLevel: "markdown_only" | "assets" | "scripts_executables";
    compatibility: "unknown" | "compatible" | "invalid";
    fileInventory: {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }[];
    iconUrl: string | null;
    tagline: string | null;
    authorName: string | null;
    homepageUrl: string | null;
    sharingScope: "private" | "company" | "public_link";
    publicShareToken: string | null;
    forkedFromSkillId: string | null;
    forkedFromCompanyId: string | null;
    starCount: number;
    installCount: number;
    forkCount: number;
    folderId?: string | null | undefined;
    folderPath?: string | null | undefined;
}, {
    description: string | null;
    key: string;
    companyId: string;
    color: string | null;
    slug: string;
    id: string;
    name: string;
    markdown: string;
    createdAt: Date;
    updatedAt: Date;
    metadata: Record<string, unknown> | null;
    currentVersionId: string | null;
    sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
    sourceLocator: string | null;
    sourceRef: string | null;
    trustLevel: "markdown_only" | "assets" | "scripts_executables";
    compatibility: "unknown" | "compatible" | "invalid";
    iconUrl: string | null;
    tagline: string | null;
    authorName: string | null;
    homepageUrl: string | null;
    sharingScope: "private" | "company" | "public_link";
    publicShareToken: string | null;
    forkedFromSkillId: string | null;
    forkedFromCompanyId: string | null;
    starCount: number;
    installCount: number;
    forkCount: number;
    folderId?: string | null | undefined;
    categories?: string[] | undefined;
    folderPath?: string | null | undefined;
    fileInventory?: {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }[] | undefined;
}>;
export declare const companySkillListItemSchema: z.ZodObject<{
    id: z.ZodString;
    companyId: z.ZodString;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    folderPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    key: z.ZodString;
    slug: z.ZodString;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodString>;
    markdown: z.ZodString;
    sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
    sourceLocator: z.ZodNullable<z.ZodString>;
    sourceRef: z.ZodNullable<z.ZodString>;
    trustLevel: z.ZodEnum<["markdown_only", "assets", "scripts_executables"]>;
    compatibility: z.ZodEnum<["compatible", "unknown", "invalid"]>;
    fileInventory: z.ZodDefault<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
    }, "strip", z.ZodTypeAny, {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }, {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }>, "many">>;
    iconUrl: z.ZodNullable<z.ZodString>;
    color: z.ZodNullable<z.ZodString>;
    tagline: z.ZodNullable<z.ZodString>;
    authorName: z.ZodNullable<z.ZodString>;
    homepageUrl: z.ZodNullable<z.ZodString>;
    categories: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    sharingScope: z.ZodEnum<["private", "company", "public_link"]>;
    publicShareToken: z.ZodNullable<z.ZodString>;
    forkedFromSkillId: z.ZodNullable<z.ZodString>;
    forkedFromCompanyId: z.ZodNullable<z.ZodString>;
    starCount: z.ZodNumber;
    installCount: z.ZodNumber;
    forkCount: z.ZodNumber;
    currentVersionId: z.ZodNullable<z.ZodString>;
    metadata: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
} & {
    attachedAgentCount: z.ZodNumber;
    editable: z.ZodBoolean;
    editableReason: z.ZodNullable<z.ZodString>;
    sourceLabel: z.ZodNullable<z.ZodString>;
    sourceBadge: z.ZodEnum<["paperclip", "github", "local", "url", "catalog", "skills_sh"]>;
    catalogKind: z.ZodNullable<z.ZodEnum<["bundled", "optional"]>>;
    originHash: z.ZodNullable<z.ZodString>;
    packageName: z.ZodNullable<z.ZodString>;
    packageVersion: z.ZodNullable<z.ZodString>;
    lastEditor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        kind: z.ZodEnum<["user", "agent"]>;
        id: z.ZodString;
        name: z.ZodNullable<z.ZodString>;
        imageUrl: z.ZodNullable<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        kind: "user" | "agent";
        id: string;
        name: string | null;
        imageUrl: string | null;
    }, {
        kind: "user" | "agent";
        id: string;
        name: string | null;
        imageUrl: string | null;
    }>>>;
}, "strip", z.ZodTypeAny, {
    description: string | null;
    key: string;
    companyId: string;
    color: string | null;
    slug: string;
    id: string;
    name: string;
    markdown: string;
    createdAt: Date;
    updatedAt: Date;
    metadata: Record<string, unknown> | null;
    categories: string[];
    packageName: string | null;
    currentVersionId: string | null;
    sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
    sourceLocator: string | null;
    sourceRef: string | null;
    trustLevel: "markdown_only" | "assets" | "scripts_executables";
    compatibility: "unknown" | "compatible" | "invalid";
    fileInventory: {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }[];
    iconUrl: string | null;
    tagline: string | null;
    authorName: string | null;
    homepageUrl: string | null;
    sharingScope: "private" | "company" | "public_link";
    publicShareToken: string | null;
    forkedFromSkillId: string | null;
    forkedFromCompanyId: string | null;
    starCount: number;
    installCount: number;
    forkCount: number;
    attachedAgentCount: number;
    editable: boolean;
    editableReason: string | null;
    sourceLabel: string | null;
    sourceBadge: "local" | "paperclip" | "github" | "url" | "catalog" | "skills_sh";
    catalogKind: "bundled" | "optional" | null;
    originHash: string | null;
    packageVersion: string | null;
    folderId?: string | null | undefined;
    lastEditor?: {
        kind: "user" | "agent";
        id: string;
        name: string | null;
        imageUrl: string | null;
    } | null | undefined;
    folderPath?: string | null | undefined;
}, {
    description: string | null;
    key: string;
    companyId: string;
    color: string | null;
    slug: string;
    id: string;
    name: string;
    markdown: string;
    createdAt: Date;
    updatedAt: Date;
    metadata: Record<string, unknown> | null;
    packageName: string | null;
    currentVersionId: string | null;
    sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
    sourceLocator: string | null;
    sourceRef: string | null;
    trustLevel: "markdown_only" | "assets" | "scripts_executables";
    compatibility: "unknown" | "compatible" | "invalid";
    iconUrl: string | null;
    tagline: string | null;
    authorName: string | null;
    homepageUrl: string | null;
    sharingScope: "private" | "company" | "public_link";
    publicShareToken: string | null;
    forkedFromSkillId: string | null;
    forkedFromCompanyId: string | null;
    starCount: number;
    installCount: number;
    forkCount: number;
    attachedAgentCount: number;
    editable: boolean;
    editableReason: string | null;
    sourceLabel: string | null;
    sourceBadge: "local" | "paperclip" | "github" | "url" | "catalog" | "skills_sh";
    catalogKind: "bundled" | "optional" | null;
    originHash: string | null;
    packageVersion: string | null;
    folderId?: string | null | undefined;
    categories?: string[] | undefined;
    lastEditor?: {
        kind: "user" | "agent";
        id: string;
        name: string | null;
        imageUrl: string | null;
    } | null | undefined;
    folderPath?: string | null | undefined;
    fileInventory?: {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }[] | undefined;
}>;
export declare const companySkillUsageAgentSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    urlKey: z.ZodString;
    adapterType: z.ZodString;
    desired: z.ZodBoolean;
    actualState: z.ZodNullable<z.ZodString>;
    versionId: z.ZodNullable<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    id: string;
    name: string;
    adapterType: string;
    versionId: string | null;
    desired: boolean;
    urlKey: string;
    actualState: string | null;
}, {
    id: string;
    name: string;
    adapterType: string;
    versionId: string | null;
    desired: boolean;
    urlKey: string;
    actualState: string | null;
}>;
export declare const companySkillOriginalSummarySchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    slug: z.ZodString;
    sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
    sourceLocator: z.ZodNullable<z.ZodString>;
    sourceRef: z.ZodNullable<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    slug: string;
    id: string;
    name: string;
    sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
    sourceLocator: string | null;
    sourceRef: string | null;
}, {
    slug: string;
    id: string;
    name: string;
    sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
    sourceLocator: string | null;
    sourceRef: string | null;
}>;
export declare const companySkillForkSummarySchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    slug: z.ZodString;
    sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
    sourceLocator: z.ZodNullable<z.ZodString>;
    sourceRef: z.ZodNullable<z.ZodString>;
} & {
    key: z.ZodString;
    forkedFromSkillId: z.ZodNullable<z.ZodString>;
    forkedFromCompanyId: z.ZodNullable<z.ZodString>;
    currentVersionId: z.ZodNullable<z.ZodString>;
    createdByCurrentActor: z.ZodBoolean;
    diverged: z.ZodBoolean;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    key: string;
    slug: string;
    id: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    currentVersionId: string | null;
    diverged: boolean;
    sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
    sourceLocator: string | null;
    sourceRef: string | null;
    forkedFromSkillId: string | null;
    forkedFromCompanyId: string | null;
    createdByCurrentActor: boolean;
}, {
    key: string;
    slug: string;
    id: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    currentVersionId: string | null;
    diverged: boolean;
    sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
    sourceLocator: string | null;
    sourceRef: string | null;
    forkedFromSkillId: string | null;
    forkedFromCompanyId: string | null;
    createdByCurrentActor: boolean;
}>;
export declare const companySkillListQuerySchema: z.ZodObject<{
    q: z.ZodOptional<z.ZodString>;
    sort: z.ZodOptional<z.ZodEnum<["alphabetical", "recent", "installs", "stars", "agents", "forks"]>>;
    categories: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    scope: z.ZodOptional<z.ZodEnum<["private", "company", "public_link"]>>;
    include: z.ZodOptional<z.ZodArray<z.ZodEnum<["lastEditor"]>, "many">>;
    folderId: z.ZodOptional<z.ZodString>;
    includeSubtree: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    include?: "lastEditor"[] | undefined;
    sort?: "agents" | "installs" | "alphabetical" | "recent" | "stars" | "forks" | undefined;
    folderId?: string | undefined;
    scope?: "private" | "company" | "public_link" | undefined;
    categories?: string[] | undefined;
    q?: string | undefined;
    includeSubtree?: boolean | undefined;
}, {
    include?: "lastEditor"[] | undefined;
    sort?: "agents" | "installs" | "alphabetical" | "recent" | "stars" | "forks" | undefined;
    folderId?: string | undefined;
    scope?: "private" | "company" | "public_link" | undefined;
    categories?: string[] | undefined;
    q?: string | undefined;
    includeSubtree?: boolean | undefined;
}>;
export declare const companySkillCategoryCountSchema: z.ZodObject<{
    slug: z.ZodString;
    count: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    slug: string;
    count: number;
}, {
    slug: string;
    count: number;
}>;
export declare const companySkillVersionSchema: z.ZodObject<{
    id: z.ZodString;
    companyId: z.ZodString;
    companySkillId: z.ZodString;
    revisionNumber: z.ZodNumber;
    label: z.ZodNullable<z.ZodString>;
    fileInventory: z.ZodDefault<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
    } & {
        content: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
        content: string;
    }, {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
        content: string;
    }>, "many">>;
    authorAgentId: z.ZodNullable<z.ZodString>;
    authorUserId: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    companyId: string;
    id: string;
    createdAt: Date;
    label: string | null;
    revisionNumber: number;
    fileInventory: {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
        content: string;
    }[];
    companySkillId: string;
    authorAgentId: string | null;
    authorUserId: string | null;
}, {
    companyId: string;
    id: string;
    createdAt: Date;
    label: string | null;
    revisionNumber: number;
    companySkillId: string;
    authorAgentId: string | null;
    authorUserId: string | null;
    fileInventory?: {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
        content: string;
    }[] | undefined;
}>;
export declare const companySkillDetailSchema: z.ZodObject<{
    id: z.ZodString;
    companyId: z.ZodString;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    folderPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    key: z.ZodString;
    slug: z.ZodString;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodString>;
    markdown: z.ZodString;
    sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
    sourceLocator: z.ZodNullable<z.ZodString>;
    sourceRef: z.ZodNullable<z.ZodString>;
    trustLevel: z.ZodEnum<["markdown_only", "assets", "scripts_executables"]>;
    compatibility: z.ZodEnum<["compatible", "unknown", "invalid"]>;
    fileInventory: z.ZodDefault<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
    }, "strip", z.ZodTypeAny, {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }, {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }>, "many">>;
    iconUrl: z.ZodNullable<z.ZodString>;
    color: z.ZodNullable<z.ZodString>;
    tagline: z.ZodNullable<z.ZodString>;
    authorName: z.ZodNullable<z.ZodString>;
    homepageUrl: z.ZodNullable<z.ZodString>;
    categories: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    sharingScope: z.ZodEnum<["private", "company", "public_link"]>;
    publicShareToken: z.ZodNullable<z.ZodString>;
    forkedFromSkillId: z.ZodNullable<z.ZodString>;
    forkedFromCompanyId: z.ZodNullable<z.ZodString>;
    starCount: z.ZodNumber;
    installCount: z.ZodNumber;
    forkCount: z.ZodNumber;
    currentVersionId: z.ZodNullable<z.ZodString>;
    metadata: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
} & {
    attachedAgentCount: z.ZodNumber;
    usedByAgents: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        urlKey: z.ZodString;
        adapterType: z.ZodString;
        desired: z.ZodBoolean;
        actualState: z.ZodNullable<z.ZodString>;
        versionId: z.ZodNullable<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        adapterType: string;
        versionId: string | null;
        desired: boolean;
        urlKey: string;
        actualState: string | null;
    }, {
        id: string;
        name: string;
        adapterType: string;
        versionId: string | null;
        desired: boolean;
        urlKey: string;
        actualState: string | null;
    }>, "many">>;
    existingForks: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        slug: z.ZodString;
        sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
        sourceLocator: z.ZodNullable<z.ZodString>;
        sourceRef: z.ZodNullable<z.ZodString>;
    } & {
        key: z.ZodString;
        forkedFromSkillId: z.ZodNullable<z.ZodString>;
        forkedFromCompanyId: z.ZodNullable<z.ZodString>;
        currentVersionId: z.ZodNullable<z.ZodString>;
        createdByCurrentActor: z.ZodBoolean;
        diverged: z.ZodBoolean;
        createdAt: z.ZodDate;
        updatedAt: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
        key: string;
        slug: string;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        currentVersionId: string | null;
        diverged: boolean;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        createdByCurrentActor: boolean;
    }, {
        key: string;
        slug: string;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        currentVersionId: string | null;
        diverged: boolean;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        createdByCurrentActor: boolean;
    }>, "many">>;
    editable: z.ZodBoolean;
    editableReason: z.ZodNullable<z.ZodString>;
    sourceLabel: z.ZodNullable<z.ZodString>;
    sourceBadge: z.ZodEnum<["paperclip", "github", "local", "url", "catalog", "skills_sh"]>;
    currentVersion: z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        companyId: z.ZodString;
        companySkillId: z.ZodString;
        revisionNumber: z.ZodNumber;
        label: z.ZodNullable<z.ZodString>;
        fileInventory: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
        } & {
            content: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            content: string;
        }, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            content: string;
        }>, "many">>;
        authorAgentId: z.ZodNullable<z.ZodString>;
        authorUserId: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
        companyId: string;
        id: string;
        createdAt: Date;
        label: string | null;
        revisionNumber: number;
        fileInventory: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            content: string;
        }[];
        companySkillId: string;
        authorAgentId: string | null;
        authorUserId: string | null;
    }, {
        companyId: string;
        id: string;
        createdAt: Date;
        label: string | null;
        revisionNumber: number;
        companySkillId: string;
        authorAgentId: string | null;
        authorUserId: string | null;
        fileInventory?: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            content: string;
        }[] | undefined;
    }>>;
    starredByCurrentActor: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    description: string | null;
    key: string;
    companyId: string;
    color: string | null;
    slug: string;
    id: string;
    name: string;
    markdown: string;
    createdAt: Date;
    updatedAt: Date;
    metadata: Record<string, unknown> | null;
    categories: string[];
    currentVersionId: string | null;
    sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
    sourceLocator: string | null;
    sourceRef: string | null;
    trustLevel: "markdown_only" | "assets" | "scripts_executables";
    compatibility: "unknown" | "compatible" | "invalid";
    fileInventory: {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }[];
    iconUrl: string | null;
    tagline: string | null;
    authorName: string | null;
    homepageUrl: string | null;
    sharingScope: "private" | "company" | "public_link";
    publicShareToken: string | null;
    forkedFromSkillId: string | null;
    forkedFromCompanyId: string | null;
    starCount: number;
    installCount: number;
    forkCount: number;
    attachedAgentCount: number;
    editable: boolean;
    editableReason: string | null;
    sourceLabel: string | null;
    sourceBadge: "local" | "paperclip" | "github" | "url" | "catalog" | "skills_sh";
    usedByAgents: {
        id: string;
        name: string;
        adapterType: string;
        versionId: string | null;
        desired: boolean;
        urlKey: string;
        actualState: string | null;
    }[];
    existingForks: {
        key: string;
        slug: string;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        currentVersionId: string | null;
        diverged: boolean;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        createdByCurrentActor: boolean;
    }[];
    currentVersion: {
        companyId: string;
        id: string;
        createdAt: Date;
        label: string | null;
        revisionNumber: number;
        fileInventory: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            content: string;
        }[];
        companySkillId: string;
        authorAgentId: string | null;
        authorUserId: string | null;
    } | null;
    starredByCurrentActor: boolean;
    folderId?: string | null | undefined;
    folderPath?: string | null | undefined;
}, {
    description: string | null;
    key: string;
    companyId: string;
    color: string | null;
    slug: string;
    id: string;
    name: string;
    markdown: string;
    createdAt: Date;
    updatedAt: Date;
    metadata: Record<string, unknown> | null;
    currentVersionId: string | null;
    sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
    sourceLocator: string | null;
    sourceRef: string | null;
    trustLevel: "markdown_only" | "assets" | "scripts_executables";
    compatibility: "unknown" | "compatible" | "invalid";
    iconUrl: string | null;
    tagline: string | null;
    authorName: string | null;
    homepageUrl: string | null;
    sharingScope: "private" | "company" | "public_link";
    publicShareToken: string | null;
    forkedFromSkillId: string | null;
    forkedFromCompanyId: string | null;
    starCount: number;
    installCount: number;
    forkCount: number;
    attachedAgentCount: number;
    editable: boolean;
    editableReason: string | null;
    sourceLabel: string | null;
    sourceBadge: "local" | "paperclip" | "github" | "url" | "catalog" | "skills_sh";
    currentVersion: {
        companyId: string;
        id: string;
        createdAt: Date;
        label: string | null;
        revisionNumber: number;
        companySkillId: string;
        authorAgentId: string | null;
        authorUserId: string | null;
        fileInventory?: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            content: string;
        }[] | undefined;
    } | null;
    starredByCurrentActor: boolean;
    folderId?: string | null | undefined;
    categories?: string[] | undefined;
    folderPath?: string | null | undefined;
    fileInventory?: {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
    }[] | undefined;
    usedByAgents?: {
        id: string;
        name: string;
        adapterType: string;
        versionId: string | null;
        desired: boolean;
        urlKey: string;
        actualState: string | null;
    }[] | undefined;
    existingForks?: {
        key: string;
        slug: string;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        currentVersionId: string | null;
        diverged: boolean;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        createdByCurrentActor: boolean;
    }[] | undefined;
}>;
export declare const companySkillVersionCreateSchema: z.ZodDefault<z.ZodObject<{
    label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    label?: string | null | undefined;
}, {
    label?: string | null | undefined;
}>>;
export declare const companySkillStarResultSchema: z.ZodObject<{
    skillId: z.ZodString;
    starred: z.ZodBoolean;
    starCount: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    skillId: string;
    starred: boolean;
    starCount: number;
}, {
    skillId: string;
    starred: boolean;
    starCount: number;
}>;
export declare const companySkillCommentSchema: z.ZodObject<{
    id: z.ZodString;
    companyId: z.ZodString;
    companySkillId: z.ZodString;
    parentCommentId: z.ZodNullable<z.ZodString>;
    authorAgentId: z.ZodNullable<z.ZodString>;
    authorUserId: z.ZodNullable<z.ZodString>;
    body: z.ZodString;
    deletedAt: z.ZodNullable<z.ZodDate>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    companyId: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    body: string;
    companySkillId: string;
    authorAgentId: string | null;
    authorUserId: string | null;
    parentCommentId: string | null;
    deletedAt: Date | null;
}, {
    companyId: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    body: string;
    companySkillId: string;
    authorAgentId: string | null;
    authorUserId: string | null;
    parentCommentId: string | null;
    deletedAt: Date | null;
}>;
export declare const companySkillCommentCreateSchema: z.ZodObject<{
    body: z.ZodString;
    parentCommentId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    body: string;
    parentCommentId?: string | null | undefined;
}, {
    body: string;
    parentCommentId?: string | null | undefined;
}>;
export declare const companySkillCommentUpdateSchema: z.ZodObject<{
    body: z.ZodString;
}, "strip", z.ZodTypeAny, {
    body: string;
}, {
    body: string;
}>;
export declare const companySkillForkSchema: z.ZodDefault<z.ZodObject<{
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sharingScope: z.ZodOptional<z.ZodEnum<["private", "company", "public_link"]>>;
    reassignAgentIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    slug?: string | null | undefined;
    name?: string | null | undefined;
    sharingScope?: "private" | "company" | "public_link" | undefined;
    reassignAgentIds?: string[] | undefined;
}, {
    slug?: string | null | undefined;
    name?: string | null | undefined;
    sharingScope?: "private" | "company" | "public_link" | undefined;
    reassignAgentIds?: string[] | undefined;
}>>;
export declare const companySkillForkReassignmentSchema: z.ZodObject<{
    agentId: z.ZodString;
    previousSkillKey: z.ZodString;
    nextSkillKey: z.ZodString;
}, "strip", z.ZodTypeAny, {
    agentId: string;
    previousSkillKey: string;
    nextSkillKey: string;
}, {
    agentId: string;
    previousSkillKey: string;
    nextSkillKey: string;
}>;
export declare const companySkillForkResultSchema: z.ZodObject<{
    skill: z.ZodObject<{
        id: z.ZodString;
        companyId: z.ZodString;
        folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        folderPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        key: z.ZodString;
        slug: z.ZodString;
        name: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        markdown: z.ZodString;
        sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
        sourceLocator: z.ZodNullable<z.ZodString>;
        sourceRef: z.ZodNullable<z.ZodString>;
        trustLevel: z.ZodEnum<["markdown_only", "assets", "scripts_executables"]>;
        compatibility: z.ZodEnum<["compatible", "unknown", "invalid"]>;
        fileInventory: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
        }, "strip", z.ZodTypeAny, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }>, "many">>;
        iconUrl: z.ZodNullable<z.ZodString>;
        color: z.ZodNullable<z.ZodString>;
        tagline: z.ZodNullable<z.ZodString>;
        authorName: z.ZodNullable<z.ZodString>;
        homepageUrl: z.ZodNullable<z.ZodString>;
        categories: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        sharingScope: z.ZodEnum<["private", "company", "public_link"]>;
        publicShareToken: z.ZodNullable<z.ZodString>;
        forkedFromSkillId: z.ZodNullable<z.ZodString>;
        forkedFromCompanyId: z.ZodNullable<z.ZodString>;
        starCount: z.ZodNumber;
        installCount: z.ZodNumber;
        forkCount: z.ZodNumber;
        currentVersionId: z.ZodNullable<z.ZodString>;
        metadata: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        createdAt: z.ZodDate;
        updatedAt: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        categories: string[];
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        fileInventory: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[];
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        folderPath?: string | null | undefined;
    }, {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        categories?: string[] | undefined;
        folderPath?: string | null | undefined;
        fileInventory?: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[] | undefined;
    }>;
    original: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        slug: z.ZodString;
        sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
        sourceLocator: z.ZodNullable<z.ZodString>;
        sourceRef: z.ZodNullable<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        slug: string;
        id: string;
        name: string;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
    }, {
        slug: string;
        id: string;
        name: string;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
    }>;
    reassignments: z.ZodArray<z.ZodObject<{
        agentId: z.ZodString;
        previousSkillKey: z.ZodString;
        nextSkillKey: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        agentId: string;
        previousSkillKey: string;
        nextSkillKey: string;
    }, {
        agentId: string;
        previousSkillKey: string;
        nextSkillKey: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    skill: {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        categories: string[];
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        fileInventory: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[];
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        folderPath?: string | null | undefined;
    };
    original: {
        slug: string;
        id: string;
        name: string;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
    };
    reassignments: {
        agentId: string;
        previousSkillKey: string;
        nextSkillKey: string;
    }[];
}, {
    skill: {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        categories?: string[] | undefined;
        folderPath?: string | null | undefined;
        fileInventory?: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[] | undefined;
    };
    original: {
        slug: string;
        id: string;
        name: string;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
    };
    reassignments: {
        agentId: string;
        previousSkillKey: string;
        nextSkillKey: string;
    }[];
}>;
export declare const companySkillForkPrecheckResultSchema: z.ZodObject<{
    skillId: z.ZodString;
    original: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        slug: z.ZodString;
        sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
        sourceLocator: z.ZodNullable<z.ZodString>;
        sourceRef: z.ZodNullable<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        slug: string;
        id: string;
        name: string;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
    }, {
        slug: string;
        id: string;
        name: string;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
    }>;
    agentUsageCount: z.ZodNumber;
    usedByAgents: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        urlKey: z.ZodString;
        adapterType: z.ZodString;
        desired: z.ZodBoolean;
        actualState: z.ZodNullable<z.ZodString>;
        versionId: z.ZodNullable<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        adapterType: string;
        versionId: string | null;
        desired: boolean;
        urlKey: string;
        actualState: string | null;
    }, {
        id: string;
        name: string;
        adapterType: string;
        versionId: string | null;
        desired: boolean;
        urlKey: string;
        actualState: string | null;
    }>, "many">;
    existingForks: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        slug: z.ZodString;
        sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
        sourceLocator: z.ZodNullable<z.ZodString>;
        sourceRef: z.ZodNullable<z.ZodString>;
    } & {
        key: z.ZodString;
        forkedFromSkillId: z.ZodNullable<z.ZodString>;
        forkedFromCompanyId: z.ZodNullable<z.ZodString>;
        currentVersionId: z.ZodNullable<z.ZodString>;
        createdByCurrentActor: z.ZodBoolean;
        diverged: z.ZodBoolean;
        createdAt: z.ZodDate;
        updatedAt: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
        key: string;
        slug: string;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        currentVersionId: string | null;
        diverged: boolean;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        createdByCurrentActor: boolean;
    }, {
        key: string;
        slug: string;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        currentVersionId: string | null;
        diverged: boolean;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        createdByCurrentActor: boolean;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    skillId: string;
    usedByAgents: {
        id: string;
        name: string;
        adapterType: string;
        versionId: string | null;
        desired: boolean;
        urlKey: string;
        actualState: string | null;
    }[];
    existingForks: {
        key: string;
        slug: string;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        currentVersionId: string | null;
        diverged: boolean;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        createdByCurrentActor: boolean;
    }[];
    original: {
        slug: string;
        id: string;
        name: string;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
    };
    agentUsageCount: number;
}, {
    skillId: string;
    usedByAgents: {
        id: string;
        name: string;
        adapterType: string;
        versionId: string | null;
        desired: boolean;
        urlKey: string;
        actualState: string | null;
    }[];
    existingForks: {
        key: string;
        slug: string;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        currentVersionId: string | null;
        diverged: boolean;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        createdByCurrentActor: boolean;
    }[];
    original: {
        slug: string;
        id: string;
        name: string;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
    };
    agentUsageCount: number;
}>;
export declare const companySkillUpdateSchema: z.ZodDefault<z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    iconUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    tagline: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    authorName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    homepageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    categories: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    sharingScope: z.ZodOptional<z.ZodEnum<["private", "company", "public_link"]>>;
}, "strip", z.ZodTypeAny, {
    description?: string | null | undefined;
    color?: string | null | undefined;
    categories?: string[] | undefined;
    iconUrl?: string | null | undefined;
    tagline?: string | null | undefined;
    authorName?: string | null | undefined;
    homepageUrl?: string | null | undefined;
    sharingScope?: "private" | "company" | "public_link" | undefined;
}, {
    description?: string | null | undefined;
    color?: string | null | undefined;
    categories?: string[] | undefined;
    iconUrl?: string | null | undefined;
    tagline?: string | null | undefined;
    authorName?: string | null | undefined;
    homepageUrl?: string | null | undefined;
    sharingScope?: "private" | "company" | "public_link" | undefined;
}>>;
export declare const companySkillUpdateStatusSchema: z.ZodObject<{
    supported: z.ZodBoolean;
    reason: z.ZodNullable<z.ZodString>;
    trackingRef: z.ZodNullable<z.ZodString>;
    currentRef: z.ZodNullable<z.ZodString>;
    latestRef: z.ZodNullable<z.ZodString>;
    hasUpdate: z.ZodBoolean;
    installedHash: z.ZodNullable<z.ZodString>;
    originHash: z.ZodNullable<z.ZodString>;
    userModifiedAt: z.ZodNullable<z.ZodString>;
    updateHoldReason: z.ZodNullable<z.ZodEnum<["local_modifications", "audit_hard_stop", "origin_unavailable", "compatibility_invalid", "operator_hold"]>>;
    auditVerdict: z.ZodNullable<z.ZodEnum<["pass", "warning", "fail"]>>;
    auditCodes: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    reason: string | null;
    supported: boolean;
    originHash: string | null;
    trackingRef: string | null;
    currentRef: string | null;
    latestRef: string | null;
    hasUpdate: boolean;
    installedHash: string | null;
    userModifiedAt: string | null;
    updateHoldReason: "local_modifications" | "audit_hard_stop" | "origin_unavailable" | "compatibility_invalid" | "operator_hold" | null;
    auditVerdict: "warning" | "pass" | "fail" | null;
    auditCodes: string[];
}, {
    reason: string | null;
    supported: boolean;
    originHash: string | null;
    trackingRef: string | null;
    currentRef: string | null;
    latestRef: string | null;
    hasUpdate: boolean;
    installedHash: string | null;
    userModifiedAt: string | null;
    updateHoldReason: "local_modifications" | "audit_hard_stop" | "origin_unavailable" | "compatibility_invalid" | "operator_hold" | null;
    auditVerdict: "warning" | "pass" | "fail" | null;
    auditCodes: string[];
}>;
export declare const companySkillAuditFindingSchema: z.ZodObject<{
    code: z.ZodString;
    severity: z.ZodEnum<["warning", "error"]>;
    message: z.ZodString;
    path: z.ZodNullable<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    code: string;
    message: string;
    path: string | null;
    severity: "error" | "warning";
}, {
    code: string;
    message: string;
    path: string | null;
    severity: "error" | "warning";
}>;
export declare const companySkillAuditResultSchema: z.ZodObject<{
    skillId: z.ZodString;
    installedHash: z.ZodNullable<z.ZodString>;
    originHash: z.ZodNullable<z.ZodString>;
    verdict: z.ZodEnum<["pass", "warning", "fail"]>;
    codes: z.ZodArray<z.ZodString, "many">;
    findings: z.ZodArray<z.ZodObject<{
        code: z.ZodString;
        severity: z.ZodEnum<["warning", "error"]>;
        message: z.ZodString;
        path: z.ZodNullable<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        code: string;
        message: string;
        path: string | null;
        severity: "error" | "warning";
    }, {
        code: string;
        message: string;
        path: string | null;
        severity: "error" | "warning";
    }>, "many">;
    scannedAt: z.ZodString;
    scanVersion: z.ZodString;
}, "strip", z.ZodTypeAny, {
    skillId: string;
    verdict: "warning" | "pass" | "fail";
    originHash: string | null;
    installedHash: string | null;
    codes: string[];
    findings: {
        code: string;
        message: string;
        path: string | null;
        severity: "error" | "warning";
    }[];
    scannedAt: string;
    scanVersion: string;
}, {
    skillId: string;
    verdict: "warning" | "pass" | "fail";
    originHash: string | null;
    installedHash: string | null;
    codes: string[];
    findings: {
        code: string;
        message: string;
        path: string | null;
        severity: "error" | "warning";
    }[];
    scannedAt: string;
    scanVersion: string;
}>;
export declare const companySkillInstallUpdateSchema: z.ZodDefault<z.ZodObject<{
    force: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    force?: boolean | undefined;
}, {
    force?: boolean | undefined;
}>>;
export declare const companySkillResetSchema: z.ZodDefault<z.ZodObject<{
    force: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    force?: boolean | undefined;
}, {
    force?: boolean | undefined;
}>>;
export declare const companySkillImportSchema: z.ZodObject<{
    source: z.ZodString;
}, "strip", z.ZodTypeAny, {
    source: string;
}, {
    source: string;
}>;
export declare const companySkillProjectScanRequestSchema: z.ZodObject<{
    projectIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    workspaceIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    mode: z.ZodOptional<z.ZodEnum<["import", "preview"]>>;
    selection: z.ZodOptional<z.ZodArray<z.ZodObject<{
        workspaceId: z.ZodString;
        path: z.ZodString;
        slug: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        path: string;
        workspaceId: string;
        slug?: string | undefined;
    }, {
        path: string;
        workspaceId: string;
        slug?: string | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    mode?: "import" | "preview" | undefined;
    projectIds?: string[] | undefined;
    workspaceIds?: string[] | undefined;
    selection?: {
        path: string;
        workspaceId: string;
        slug?: string | undefined;
    }[] | undefined;
}, {
    mode?: "import" | "preview" | undefined;
    projectIds?: string[] | undefined;
    workspaceIds?: string[] | undefined;
    selection?: {
        path: string;
        workspaceId: string;
        slug?: string | undefined;
    }[] | undefined;
}>;
export declare const companySkillProjectScanCandidateSchema: z.ZodObject<{
    slug: z.ZodString;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodString>;
    workspaceId: z.ZodString;
    workspaceName: z.ZodString;
    projectId: z.ZodString;
    projectName: z.ZodString;
    directoryRoot: z.ZodString;
    relativePath: z.ZodString;
    status: z.ZodEnum<["new", "already_imported", "conflict", "skipped"]>;
    existingSkillId: z.ZodOptional<z.ZodString>;
    reason: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    description: string | null;
    status: "skipped" | "conflict" | "new" | "already_imported";
    projectId: string;
    slug: string;
    name: string;
    workspaceId: string;
    workspaceName: string;
    projectName: string;
    directoryRoot: string;
    relativePath: string;
    reason?: string | undefined;
    existingSkillId?: string | undefined;
}, {
    description: string | null;
    status: "skipped" | "conflict" | "new" | "already_imported";
    projectId: string;
    slug: string;
    name: string;
    workspaceId: string;
    workspaceName: string;
    projectName: string;
    directoryRoot: string;
    relativePath: string;
    reason?: string | undefined;
    existingSkillId?: string | undefined;
}>;
export declare const companySkillProjectScanSkippedSchema: z.ZodObject<{
    projectId: z.ZodNullable<z.ZodString>;
    projectName: z.ZodNullable<z.ZodString>;
    workspaceId: z.ZodNullable<z.ZodString>;
    workspaceName: z.ZodNullable<z.ZodString>;
    path: z.ZodNullable<z.ZodString>;
    reason: z.ZodString;
}, "strip", z.ZodTypeAny, {
    projectId: string | null;
    path: string | null;
    reason: string;
    workspaceId: string | null;
    workspaceName: string | null;
    projectName: string | null;
}, {
    projectId: string | null;
    path: string | null;
    reason: string;
    workspaceId: string | null;
    workspaceName: string | null;
    projectName: string | null;
}>;
export declare const companySkillProjectScanConflictSchema: z.ZodObject<{
    slug: z.ZodString;
    key: z.ZodString;
    projectId: z.ZodString;
    projectName: z.ZodString;
    workspaceId: z.ZodString;
    workspaceName: z.ZodString;
    path: z.ZodString;
    existingSkillId: z.ZodString;
    existingSkillKey: z.ZodString;
    existingSourceLocator: z.ZodNullable<z.ZodString>;
    reason: z.ZodString;
}, "strip", z.ZodTypeAny, {
    key: string;
    projectId: string;
    slug: string;
    path: string;
    reason: string;
    workspaceId: string;
    workspaceName: string;
    projectName: string;
    existingSkillId: string;
    existingSkillKey: string;
    existingSourceLocator: string | null;
}, {
    key: string;
    projectId: string;
    slug: string;
    path: string;
    reason: string;
    workspaceId: string;
    workspaceName: string;
    projectName: string;
    existingSkillId: string;
    existingSkillKey: string;
    existingSourceLocator: string | null;
}>;
export declare const companySkillProjectScanResultSchema: z.ZodObject<{
    scannedProjects: z.ZodNumber;
    scannedWorkspaces: z.ZodNumber;
    discovered: z.ZodNumber;
    imported: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        companyId: z.ZodString;
        folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        folderPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        key: z.ZodString;
        slug: z.ZodString;
        name: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        markdown: z.ZodString;
        sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
        sourceLocator: z.ZodNullable<z.ZodString>;
        sourceRef: z.ZodNullable<z.ZodString>;
        trustLevel: z.ZodEnum<["markdown_only", "assets", "scripts_executables"]>;
        compatibility: z.ZodEnum<["compatible", "unknown", "invalid"]>;
        fileInventory: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
        }, "strip", z.ZodTypeAny, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }>, "many">>;
        iconUrl: z.ZodNullable<z.ZodString>;
        color: z.ZodNullable<z.ZodString>;
        tagline: z.ZodNullable<z.ZodString>;
        authorName: z.ZodNullable<z.ZodString>;
        homepageUrl: z.ZodNullable<z.ZodString>;
        categories: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        sharingScope: z.ZodEnum<["private", "company", "public_link"]>;
        publicShareToken: z.ZodNullable<z.ZodString>;
        forkedFromSkillId: z.ZodNullable<z.ZodString>;
        forkedFromCompanyId: z.ZodNullable<z.ZodString>;
        starCount: z.ZodNumber;
        installCount: z.ZodNumber;
        forkCount: z.ZodNumber;
        currentVersionId: z.ZodNullable<z.ZodString>;
        metadata: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        createdAt: z.ZodDate;
        updatedAt: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        categories: string[];
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        fileInventory: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[];
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        folderPath?: string | null | undefined;
    }, {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        categories?: string[] | undefined;
        folderPath?: string | null | undefined;
        fileInventory?: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[] | undefined;
    }>, "many">;
    updated: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        companyId: z.ZodString;
        folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        folderPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        key: z.ZodString;
        slug: z.ZodString;
        name: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        markdown: z.ZodString;
        sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
        sourceLocator: z.ZodNullable<z.ZodString>;
        sourceRef: z.ZodNullable<z.ZodString>;
        trustLevel: z.ZodEnum<["markdown_only", "assets", "scripts_executables"]>;
        compatibility: z.ZodEnum<["compatible", "unknown", "invalid"]>;
        fileInventory: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
        }, "strip", z.ZodTypeAny, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }>, "many">>;
        iconUrl: z.ZodNullable<z.ZodString>;
        color: z.ZodNullable<z.ZodString>;
        tagline: z.ZodNullable<z.ZodString>;
        authorName: z.ZodNullable<z.ZodString>;
        homepageUrl: z.ZodNullable<z.ZodString>;
        categories: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        sharingScope: z.ZodEnum<["private", "company", "public_link"]>;
        publicShareToken: z.ZodNullable<z.ZodString>;
        forkedFromSkillId: z.ZodNullable<z.ZodString>;
        forkedFromCompanyId: z.ZodNullable<z.ZodString>;
        starCount: z.ZodNumber;
        installCount: z.ZodNumber;
        forkCount: z.ZodNumber;
        currentVersionId: z.ZodNullable<z.ZodString>;
        metadata: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        createdAt: z.ZodDate;
        updatedAt: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        categories: string[];
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        fileInventory: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[];
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        folderPath?: string | null | undefined;
    }, {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        categories?: string[] | undefined;
        folderPath?: string | null | undefined;
        fileInventory?: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[] | undefined;
    }>, "many">;
    skipped: z.ZodArray<z.ZodObject<{
        projectId: z.ZodNullable<z.ZodString>;
        projectName: z.ZodNullable<z.ZodString>;
        workspaceId: z.ZodNullable<z.ZodString>;
        workspaceName: z.ZodNullable<z.ZodString>;
        path: z.ZodNullable<z.ZodString>;
        reason: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        projectId: string | null;
        path: string | null;
        reason: string;
        workspaceId: string | null;
        workspaceName: string | null;
        projectName: string | null;
    }, {
        projectId: string | null;
        path: string | null;
        reason: string;
        workspaceId: string | null;
        workspaceName: string | null;
        projectName: string | null;
    }>, "many">;
    conflicts: z.ZodArray<z.ZodObject<{
        slug: z.ZodString;
        key: z.ZodString;
        projectId: z.ZodString;
        projectName: z.ZodString;
        workspaceId: z.ZodString;
        workspaceName: z.ZodString;
        path: z.ZodString;
        existingSkillId: z.ZodString;
        existingSkillKey: z.ZodString;
        existingSourceLocator: z.ZodNullable<z.ZodString>;
        reason: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        key: string;
        projectId: string;
        slug: string;
        path: string;
        reason: string;
        workspaceId: string;
        workspaceName: string;
        projectName: string;
        existingSkillId: string;
        existingSkillKey: string;
        existingSourceLocator: string | null;
    }, {
        key: string;
        projectId: string;
        slug: string;
        path: string;
        reason: string;
        workspaceId: string;
        workspaceName: string;
        projectName: string;
        existingSkillId: string;
        existingSkillKey: string;
        existingSourceLocator: string | null;
    }>, "many">;
    candidates: z.ZodArray<z.ZodObject<{
        slug: z.ZodString;
        name: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        workspaceId: z.ZodString;
        workspaceName: z.ZodString;
        projectId: z.ZodString;
        projectName: z.ZodString;
        directoryRoot: z.ZodString;
        relativePath: z.ZodString;
        status: z.ZodEnum<["new", "already_imported", "conflict", "skipped"]>;
        existingSkillId: z.ZodOptional<z.ZodString>;
        reason: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        description: string | null;
        status: "skipped" | "conflict" | "new" | "already_imported";
        projectId: string;
        slug: string;
        name: string;
        workspaceId: string;
        workspaceName: string;
        projectName: string;
        directoryRoot: string;
        relativePath: string;
        reason?: string | undefined;
        existingSkillId?: string | undefined;
    }, {
        description: string | null;
        status: "skipped" | "conflict" | "new" | "already_imported";
        projectId: string;
        slug: string;
        name: string;
        workspaceId: string;
        workspaceName: string;
        projectName: string;
        directoryRoot: string;
        relativePath: string;
        reason?: string | undefined;
        existingSkillId?: string | undefined;
    }>, "many">;
    warnings: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    skipped: {
        projectId: string | null;
        path: string | null;
        reason: string;
        workspaceId: string | null;
        workspaceName: string | null;
        projectName: string | null;
    }[];
    imported: {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        categories: string[];
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        fileInventory: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[];
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        folderPath?: string | null | undefined;
    }[];
    warnings: string[];
    updated: {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        categories: string[];
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        fileInventory: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[];
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        folderPath?: string | null | undefined;
    }[];
    scannedProjects: number;
    scannedWorkspaces: number;
    discovered: number;
    conflicts: {
        key: string;
        projectId: string;
        slug: string;
        path: string;
        reason: string;
        workspaceId: string;
        workspaceName: string;
        projectName: string;
        existingSkillId: string;
        existingSkillKey: string;
        existingSourceLocator: string | null;
    }[];
    candidates: {
        description: string | null;
        status: "skipped" | "conflict" | "new" | "already_imported";
        projectId: string;
        slug: string;
        name: string;
        workspaceId: string;
        workspaceName: string;
        projectName: string;
        directoryRoot: string;
        relativePath: string;
        reason?: string | undefined;
        existingSkillId?: string | undefined;
    }[];
}, {
    skipped: {
        projectId: string | null;
        path: string | null;
        reason: string;
        workspaceId: string | null;
        workspaceName: string | null;
        projectName: string | null;
    }[];
    imported: {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        categories?: string[] | undefined;
        folderPath?: string | null | undefined;
        fileInventory?: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[] | undefined;
    }[];
    warnings: string[];
    updated: {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        categories?: string[] | undefined;
        folderPath?: string | null | undefined;
        fileInventory?: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[] | undefined;
    }[];
    scannedProjects: number;
    scannedWorkspaces: number;
    discovered: number;
    conflicts: {
        key: string;
        projectId: string;
        slug: string;
        path: string;
        reason: string;
        workspaceId: string;
        workspaceName: string;
        projectName: string;
        existingSkillId: string;
        existingSkillKey: string;
        existingSourceLocator: string | null;
    }[];
    candidates: {
        description: string | null;
        status: "skipped" | "conflict" | "new" | "already_imported";
        projectId: string;
        slug: string;
        name: string;
        workspaceId: string;
        workspaceName: string;
        projectName: string;
        directoryRoot: string;
        relativePath: string;
        reason?: string | undefined;
        existingSkillId?: string | undefined;
    }[];
}>;
export declare const companySkillCreateSchema: z.ZodObject<{
    folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    markdown: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    iconUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    tagline: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    authorName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    homepageUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    categories: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    sharingScope: z.ZodOptional<z.ZodEnum<["private", "company", "public_link"]>>;
    forkedFromSkillId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    description?: string | null | undefined;
    color?: string | null | undefined;
    slug?: string | null | undefined;
    markdown?: string | null | undefined;
    folderId?: string | null | undefined;
    categories?: string[] | undefined;
    iconUrl?: string | null | undefined;
    tagline?: string | null | undefined;
    authorName?: string | null | undefined;
    homepageUrl?: string | null | undefined;
    sharingScope?: "private" | "company" | "public_link" | undefined;
    forkedFromSkillId?: string | null | undefined;
}, {
    name: string;
    description?: string | null | undefined;
    color?: string | null | undefined;
    slug?: string | null | undefined;
    markdown?: string | null | undefined;
    folderId?: string | null | undefined;
    categories?: string[] | undefined;
    iconUrl?: string | null | undefined;
    tagline?: string | null | undefined;
    authorName?: string | null | undefined;
    homepageUrl?: string | null | undefined;
    sharingScope?: "private" | "company" | "public_link" | undefined;
    forkedFromSkillId?: string | null | undefined;
}>;
export declare const companySkillFileDetailSchema: z.ZodObject<{
    skillId: z.ZodString;
    path: z.ZodString;
    kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
    content: z.ZodString;
    language: z.ZodNullable<z.ZodString>;
    markdown: z.ZodBoolean;
    editable: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    skillId: string;
    kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
    markdown: boolean;
    path: string;
    content: string;
    language: string | null;
    editable: boolean;
}, {
    skillId: string;
    kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
    markdown: boolean;
    path: string;
    content: string;
    language: string | null;
    editable: boolean;
}>;
export declare const companySkillFileUpdateSchema: z.ZodObject<{
    path: z.ZodString;
    content: z.ZodString;
}, "strip", z.ZodTypeAny, {
    path: string;
    content: string;
}, {
    path: string;
    content: string;
}>;
export declare const companySkillFileDeleteSchema: z.ZodObject<{
    path: z.ZodString;
    target: z.ZodEnum<["file", "folder"]>;
}, "strip", z.ZodTypeAny, {
    target: "folder" | "file";
    path: string;
}, {
    target: "folder" | "file";
    path: string;
}>;
export declare const companySkillTestRunStatusSchema: z.ZodEnum<["queued", "running", "succeeded", "failed", "cancelled"]>;
export declare const companySkillTestInputSchema: z.ZodObject<{
    id: z.ZodString;
    companyId: z.ZodString;
    skillId: z.ZodString;
    name: z.ZodString;
    content: z.ZodString;
    createdBy: z.ZodNullable<z.ZodString>;
    deletedAt: z.ZodNullable<z.ZodDate>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    companyId: string;
    skillId: string;
    id: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    content: string;
    deletedAt: Date | null;
    createdBy: string | null;
}, {
    companyId: string;
    skillId: string;
    id: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    content: string;
    deletedAt: Date | null;
    createdBy: string | null;
}>;
export declare const companySkillTestInputCreateSchema: z.ZodObject<{
    name: z.ZodString;
    content: z.ZodString;
}, "strip", z.ZodTypeAny, {
    name: string;
    content: string;
}, {
    name: string;
    content: string;
}>;
export declare const companySkillTestInputUpdateSchema: z.ZodEffects<z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    content: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    content?: string | undefined;
}, {
    name?: string | undefined;
    content?: string | undefined;
}>, {
    name?: string | undefined;
    content?: string | undefined;
}, {
    name?: string | undefined;
    content?: string | undefined;
}>;
export declare const companySkillTestRunTemplateSchema: z.ZodObject<{
    id: z.ZodString;
    companyId: z.ZodString;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodString>;
    body: z.ZodString;
    builtIn: z.ZodBoolean;
    createdByAgentId: z.ZodNullable<z.ZodString>;
    createdByUserId: z.ZodNullable<z.ZodString>;
    updatedByAgentId: z.ZodNullable<z.ZodString>;
    updatedByUserId: z.ZodNullable<z.ZodString>;
    deletedAt: z.ZodNullable<z.ZodDate>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    description: string | null;
    companyId: string;
    id: string;
    name: string;
    createdByAgentId: string | null;
    createdByUserId: string | null;
    createdAt: Date;
    updatedAt: Date;
    updatedByAgentId: string | null;
    updatedByUserId: string | null;
    body: string;
    deletedAt: Date | null;
    builtIn: boolean;
}, {
    description: string | null;
    companyId: string;
    id: string;
    name: string;
    createdByAgentId: string | null;
    createdByUserId: string | null;
    createdAt: Date;
    updatedAt: Date;
    updatedByAgentId: string | null;
    updatedByUserId: string | null;
    body: string;
    deletedAt: Date | null;
    builtIn: boolean;
}>;
export declare const companySkillTestRunTemplateCreateSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    body: z.ZodString;
}, "strip", z.ZodTypeAny, {
    name: string;
    body: string;
    description?: string | null | undefined;
}, {
    name: string;
    body: string;
    description?: string | null | undefined;
}>;
export declare const companySkillTestRunTemplateUpdateSchema: z.ZodEffects<z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    body: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    description?: string | null | undefined;
    name?: string | undefined;
    body?: string | undefined;
}, {
    description?: string | null | undefined;
    name?: string | undefined;
    body?: string | undefined;
}>, {
    description?: string | null | undefined;
    name?: string | undefined;
    body?: string | undefined;
}, {
    description?: string | null | undefined;
    name?: string | undefined;
    body?: string | undefined;
}>;
export declare const companySkillTestRunTemplateSnapshotSchema: z.ZodEffects<z.ZodObject<{
    templateId: z.ZodNullable<z.ZodString>;
    templateName: z.ZodNullable<z.ZodString>;
    templateBody: z.ZodNullable<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    templateId: string | null;
    templateName: string | null;
    templateBody: string | null;
}, {
    templateId: string | null;
    templateName: string | null;
    templateBody: string | null;
}>, {
    templateId: string | null;
    templateName: string | null;
    templateBody: string | null;
}, {
    templateId: string | null;
    templateName: string | null;
    templateBody: string | null;
}>;
export declare const companySkillTestRunCostSummarySchema: z.ZodObject<{
    costCents: z.ZodNumber;
    inputTokens: z.ZodNumber;
    cachedInputTokens: z.ZodNumber;
    outputTokens: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    costCents: number;
    inputTokens: number;
    cachedInputTokens: number;
    outputTokens: number;
}, {
    costCents: number;
    inputTokens: number;
    cachedInputTokens: number;
    outputTokens: number;
}>;
export declare const companySkillTestRunSchema: z.ZodObject<{
    id: z.ZodString;
    companyId: z.ZodString;
    skillId: z.ZodString;
    inputId: z.ZodNullable<z.ZodString>;
    inputSnapshot: z.ZodString;
    skillVersionId: z.ZodString;
    agentId: z.ZodString;
    agentConfigSnapshot: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    issueId: z.ZodString;
    templateId: z.ZodNullable<z.ZodString>;
    templateName: z.ZodNullable<z.ZodString>;
    templateBody: z.ZodNullable<z.ZodString>;
    renderedTemplateBody: z.ZodNullable<z.ZodString>;
    harnessIssueDescription: z.ZodString;
    status: z.ZodEnum<["queued", "running", "succeeded", "failed", "cancelled"]>;
    outputDocumentKey: z.ZodString;
    outputSnapshot: z.ZodString;
    error: z.ZodNullable<z.ZodString>;
    deletedAt: z.ZodNullable<z.ZodDate>;
    supersededAt: z.ZodNullable<z.ZodDate>;
    harnessIssueExpiresAt: z.ZodNullable<z.ZodDate>;
    harnessIssueDeletedAt: z.ZodNullable<z.ZodDate>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
    cost: z.ZodObject<{
        costCents: z.ZodNumber;
        inputTokens: z.ZodNumber;
        cachedInputTokens: z.ZodNumber;
        outputTokens: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        costCents: number;
        inputTokens: number;
        cachedInputTokens: number;
        outputTokens: number;
    }, {
        costCents: number;
        inputTokens: number;
        cachedInputTokens: number;
        outputTokens: number;
    }>;
    taskExpired: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    error: string | null;
    companyId: string;
    status: "running" | "cancelled" | "failed" | "succeeded" | "queued";
    agentId: string;
    skillId: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    issueId: string;
    templateId: string | null;
    deletedAt: Date | null;
    templateName: string | null;
    templateBody: string | null;
    inputId: string | null;
    inputSnapshot: string;
    skillVersionId: string;
    agentConfigSnapshot: Record<string, unknown>;
    renderedTemplateBody: string | null;
    harnessIssueDescription: string;
    outputDocumentKey: string;
    outputSnapshot: string;
    supersededAt: Date | null;
    harnessIssueExpiresAt: Date | null;
    harnessIssueDeletedAt: Date | null;
    cost: {
        costCents: number;
        inputTokens: number;
        cachedInputTokens: number;
        outputTokens: number;
    };
    taskExpired: boolean;
}, {
    error: string | null;
    companyId: string;
    status: "running" | "cancelled" | "failed" | "succeeded" | "queued";
    agentId: string;
    skillId: string;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    issueId: string;
    templateId: string | null;
    deletedAt: Date | null;
    templateName: string | null;
    templateBody: string | null;
    inputId: string | null;
    inputSnapshot: string;
    skillVersionId: string;
    agentConfigSnapshot: Record<string, unknown>;
    renderedTemplateBody: string | null;
    harnessIssueDescription: string;
    outputDocumentKey: string;
    outputSnapshot: string;
    supersededAt: Date | null;
    harnessIssueExpiresAt: Date | null;
    harnessIssueDeletedAt: Date | null;
    cost: {
        costCents: number;
        inputTokens: number;
        cachedInputTokens: number;
        outputTokens: number;
    };
    taskExpired: boolean;
}>;
export declare const companySkillTestRunCreateSchema: z.ZodEffects<z.ZodObject<{
    inputId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    content: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agentId: z.ZodString;
    templateId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    templateSnapshot: z.ZodOptional<z.ZodNullable<z.ZodEffects<z.ZodObject<{
        templateId: z.ZodNullable<z.ZodString>;
        templateName: z.ZodNullable<z.ZodString>;
        templateBody: z.ZodNullable<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        templateId: string | null;
        templateName: string | null;
        templateBody: string | null;
    }, {
        templateId: string | null;
        templateName: string | null;
        templateBody: string | null;
    }>, {
        templateId: string | null;
        templateName: string | null;
        templateBody: string | null;
    }, {
        templateId: string | null;
        templateName: string | null;
        templateBody: string | null;
    }>>>;
    skillVersionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    agentId: string;
    content?: string | null | undefined;
    templateId?: string | null | undefined;
    inputId?: string | null | undefined;
    skillVersionId?: string | null | undefined;
    templateSnapshot?: {
        templateId: string | null;
        templateName: string | null;
        templateBody: string | null;
    } | null | undefined;
}, {
    agentId: string;
    content?: string | null | undefined;
    templateId?: string | null | undefined;
    inputId?: string | null | undefined;
    skillVersionId?: string | null | undefined;
    templateSnapshot?: {
        templateId: string | null;
        templateName: string | null;
        templateBody: string | null;
    } | null | undefined;
}>, {
    agentId: string;
    content?: string | null | undefined;
    templateId?: string | null | undefined;
    inputId?: string | null | undefined;
    skillVersionId?: string | null | undefined;
    templateSnapshot?: {
        templateId: string | null;
        templateName: string | null;
        templateBody: string | null;
    } | null | undefined;
}, {
    agentId: string;
    content?: string | null | undefined;
    templateId?: string | null | undefined;
    inputId?: string | null | undefined;
    skillVersionId?: string | null | undefined;
    templateSnapshot?: {
        templateId: string | null;
        templateName: string | null;
        templateBody: string | null;
    } | null | undefined;
}>;
export declare const companySkillTestRunListQuerySchema: z.ZodObject<{
    inputId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    inputId?: string | undefined;
}, {
    inputId?: string | undefined;
}>;
export declare const catalogSkillKindSchema: z.ZodEnum<["bundled", "optional"]>;
export declare const catalogSkillFileSchema: z.ZodObject<{
    path: z.ZodString;
    kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
    sizeBytes: z.ZodNumber;
    sha256: z.ZodString;
}, "strip", z.ZodTypeAny, {
    kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
    path: string;
    sizeBytes: number;
    sha256: string;
}, {
    kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
    path: string;
    sizeBytes: number;
    sha256: string;
}>;
export declare const catalogSkillGitHubSourceSchema: z.ZodObject<{
    type: z.ZodLiteral<"github">;
    hostname: z.ZodString;
    owner: z.ZodString;
    repo: z.ZodString;
    ref: z.ZodString;
    commit: z.ZodString;
    path: z.ZodString;
    url: z.ZodString;
}, "strip", z.ZodTypeAny, {
    owner: string;
    type: "github";
    commit: string;
    path: string;
    url: string;
    hostname: string;
    repo: string;
    ref: string;
}, {
    owner: string;
    type: "github";
    commit: string;
    path: string;
    url: string;
    hostname: string;
    repo: string;
    ref: string;
}>;
export declare const catalogSkillSourceSchema: z.ZodObject<{
    type: z.ZodLiteral<"github">;
    hostname: z.ZodString;
    owner: z.ZodString;
    repo: z.ZodString;
    ref: z.ZodString;
    commit: z.ZodString;
    path: z.ZodString;
    url: z.ZodString;
}, "strip", z.ZodTypeAny, {
    owner: string;
    type: "github";
    commit: string;
    path: string;
    url: string;
    hostname: string;
    repo: string;
    ref: string;
}, {
    owner: string;
    type: "github";
    commit: string;
    path: string;
    url: string;
    hostname: string;
    repo: string;
    ref: string;
}>;
export declare const catalogSkillSchema: z.ZodObject<{
    id: z.ZodString;
    key: z.ZodString;
    kind: z.ZodEnum<["bundled", "optional"]>;
    category: z.ZodString;
    slug: z.ZodString;
    name: z.ZodString;
    description: z.ZodString;
    path: z.ZodString;
    entrypoint: z.ZodLiteral<"SKILL.md">;
    trustLevel: z.ZodEnum<["markdown_only", "assets", "scripts_executables"]>;
    compatibility: z.ZodEnum<["compatible", "unknown", "invalid"]>;
    defaultInstall: z.ZodBoolean;
    recommendedForRoles: z.ZodArray<z.ZodString, "many">;
    requires: z.ZodArray<z.ZodString, "many">;
    tags: z.ZodArray<z.ZodString, "many">;
    files: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
        sizeBytes: z.ZodNumber;
        sha256: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
        sizeBytes: number;
        sha256: string;
    }, {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
        sizeBytes: number;
        sha256: string;
    }>, "many">;
    contentHash: z.ZodString;
    source: z.ZodOptional<z.ZodObject<{
        type: z.ZodLiteral<"github">;
        hostname: z.ZodString;
        owner: z.ZodString;
        repo: z.ZodString;
        ref: z.ZodString;
        commit: z.ZodString;
        path: z.ZodString;
        url: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        owner: string;
        type: "github";
        commit: string;
        path: string;
        url: string;
        hostname: string;
        repo: string;
        ref: string;
    }, {
        owner: string;
        type: "github";
        commit: string;
        path: string;
        url: string;
        hostname: string;
        repo: string;
        ref: string;
    }>>;
    packageName: z.ZodOptional<z.ZodString>;
    packageVersion: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    description: string;
    key: string;
    tags: string[];
    slug: string;
    kind: "bundled" | "optional";
    id: string;
    name: string;
    path: string;
    files: {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
        sizeBytes: number;
        sha256: string;
    }[];
    trustLevel: "markdown_only" | "assets" | "scripts_executables";
    compatibility: "unknown" | "compatible" | "invalid";
    category: string;
    entrypoint: "SKILL.md";
    defaultInstall: boolean;
    recommendedForRoles: string[];
    requires: string[];
    contentHash: string;
    source?: {
        owner: string;
        type: "github";
        commit: string;
        path: string;
        url: string;
        hostname: string;
        repo: string;
        ref: string;
    } | undefined;
    packageName?: string | undefined;
    packageVersion?: string | undefined;
}, {
    description: string;
    key: string;
    tags: string[];
    slug: string;
    kind: "bundled" | "optional";
    id: string;
    name: string;
    path: string;
    files: {
        kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
        path: string;
        sizeBytes: number;
        sha256: string;
    }[];
    trustLevel: "markdown_only" | "assets" | "scripts_executables";
    compatibility: "unknown" | "compatible" | "invalid";
    category: string;
    entrypoint: "SKILL.md";
    defaultInstall: boolean;
    recommendedForRoles: string[];
    requires: string[];
    contentHash: string;
    source?: {
        owner: string;
        type: "github";
        commit: string;
        path: string;
        url: string;
        hostname: string;
        repo: string;
        ref: string;
    } | undefined;
    packageName?: string | undefined;
    packageVersion?: string | undefined;
}>;
export declare const catalogSkillListQuerySchema: z.ZodObject<{
    kind: z.ZodOptional<z.ZodEnum<["bundled", "optional"]>>;
    category: z.ZodOptional<z.ZodString>;
    q: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    kind?: "bundled" | "optional" | undefined;
    q?: string | undefined;
    category?: string | undefined;
}, {
    kind?: "bundled" | "optional" | undefined;
    q?: string | undefined;
    category?: string | undefined;
}>;
export declare const catalogSkillFileDetailSchema: z.ZodObject<{
    catalogSkillId: z.ZodString;
    path: z.ZodString;
    kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
    content: z.ZodString;
    language: z.ZodNullable<z.ZodString>;
    markdown: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
    markdown: boolean;
    path: string;
    content: string;
    language: string | null;
    catalogSkillId: string;
}, {
    kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
    markdown: boolean;
    path: string;
    content: string;
    language: string | null;
    catalogSkillId: string;
}>;
export declare const companySkillInstallCatalogSchema: z.ZodObject<{
    catalogSkillId: z.ZodString;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    force: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    catalogSkillId: string;
    slug?: string | null | undefined;
    force?: boolean | undefined;
}, {
    catalogSkillId: string;
    slug?: string | null | undefined;
    force?: boolean | undefined;
}>;
export declare const companySkillInstallCatalogResultSchema: z.ZodObject<{
    action: z.ZodEnum<["created", "updated", "unchanged"]>;
    skill: z.ZodObject<{
        id: z.ZodString;
        companyId: z.ZodString;
        folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        folderPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        key: z.ZodString;
        slug: z.ZodString;
        name: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        markdown: z.ZodString;
        sourceType: z.ZodEnum<["local_path", "github", "url", "catalog", "skills_sh"]>;
        sourceLocator: z.ZodNullable<z.ZodString>;
        sourceRef: z.ZodNullable<z.ZodString>;
        trustLevel: z.ZodEnum<["markdown_only", "assets", "scripts_executables"]>;
        compatibility: z.ZodEnum<["compatible", "unknown", "invalid"]>;
        fileInventory: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
        }, "strip", z.ZodTypeAny, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }>, "many">>;
        iconUrl: z.ZodNullable<z.ZodString>;
        color: z.ZodNullable<z.ZodString>;
        tagline: z.ZodNullable<z.ZodString>;
        authorName: z.ZodNullable<z.ZodString>;
        homepageUrl: z.ZodNullable<z.ZodString>;
        categories: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        sharingScope: z.ZodEnum<["private", "company", "public_link"]>;
        publicShareToken: z.ZodNullable<z.ZodString>;
        forkedFromSkillId: z.ZodNullable<z.ZodString>;
        forkedFromCompanyId: z.ZodNullable<z.ZodString>;
        starCount: z.ZodNumber;
        installCount: z.ZodNumber;
        forkCount: z.ZodNumber;
        currentVersionId: z.ZodNullable<z.ZodString>;
        metadata: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        createdAt: z.ZodDate;
        updatedAt: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        categories: string[];
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        fileInventory: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[];
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        folderPath?: string | null | undefined;
    }, {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        categories?: string[] | undefined;
        folderPath?: string | null | undefined;
        fileInventory?: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[] | undefined;
    }>;
    catalogSkill: z.ZodObject<{
        id: z.ZodString;
        key: z.ZodString;
        kind: z.ZodEnum<["bundled", "optional"]>;
        category: z.ZodString;
        slug: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
        path: z.ZodString;
        entrypoint: z.ZodLiteral<"SKILL.md">;
        trustLevel: z.ZodEnum<["markdown_only", "assets", "scripts_executables"]>;
        compatibility: z.ZodEnum<["compatible", "unknown", "invalid"]>;
        defaultInstall: z.ZodBoolean;
        recommendedForRoles: z.ZodArray<z.ZodString, "many">;
        requires: z.ZodArray<z.ZodString, "many">;
        tags: z.ZodArray<z.ZodString, "many">;
        files: z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            kind: z.ZodEnum<["skill", "markdown", "reference", "script", "asset", "other"]>;
            sizeBytes: z.ZodNumber;
            sha256: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            sizeBytes: number;
            sha256: string;
        }, {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            sizeBytes: number;
            sha256: string;
        }>, "many">;
        contentHash: z.ZodString;
        source: z.ZodOptional<z.ZodObject<{
            type: z.ZodLiteral<"github">;
            hostname: z.ZodString;
            owner: z.ZodString;
            repo: z.ZodString;
            ref: z.ZodString;
            commit: z.ZodString;
            path: z.ZodString;
            url: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            owner: string;
            type: "github";
            commit: string;
            path: string;
            url: string;
            hostname: string;
            repo: string;
            ref: string;
        }, {
            owner: string;
            type: "github";
            commit: string;
            path: string;
            url: string;
            hostname: string;
            repo: string;
            ref: string;
        }>>;
        packageName: z.ZodOptional<z.ZodString>;
        packageVersion: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        description: string;
        key: string;
        tags: string[];
        slug: string;
        kind: "bundled" | "optional";
        id: string;
        name: string;
        path: string;
        files: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            sizeBytes: number;
            sha256: string;
        }[];
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        category: string;
        entrypoint: "SKILL.md";
        defaultInstall: boolean;
        recommendedForRoles: string[];
        requires: string[];
        contentHash: string;
        source?: {
            owner: string;
            type: "github";
            commit: string;
            path: string;
            url: string;
            hostname: string;
            repo: string;
            ref: string;
        } | undefined;
        packageName?: string | undefined;
        packageVersion?: string | undefined;
    }, {
        description: string;
        key: string;
        tags: string[];
        slug: string;
        kind: "bundled" | "optional";
        id: string;
        name: string;
        path: string;
        files: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            sizeBytes: number;
            sha256: string;
        }[];
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        category: string;
        entrypoint: "SKILL.md";
        defaultInstall: boolean;
        recommendedForRoles: string[];
        requires: string[];
        contentHash: string;
        source?: {
            owner: string;
            type: "github";
            commit: string;
            path: string;
            url: string;
            hostname: string;
            repo: string;
            ref: string;
        } | undefined;
        packageName?: string | undefined;
        packageVersion?: string | undefined;
    }>;
    warnings: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    action: "created" | "updated" | "unchanged";
    skill: {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        categories: string[];
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        fileInventory: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[];
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        folderPath?: string | null | undefined;
    };
    warnings: string[];
    catalogSkill: {
        description: string;
        key: string;
        tags: string[];
        slug: string;
        kind: "bundled" | "optional";
        id: string;
        name: string;
        path: string;
        files: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            sizeBytes: number;
            sha256: string;
        }[];
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        category: string;
        entrypoint: "SKILL.md";
        defaultInstall: boolean;
        recommendedForRoles: string[];
        requires: string[];
        contentHash: string;
        source?: {
            owner: string;
            type: "github";
            commit: string;
            path: string;
            url: string;
            hostname: string;
            repo: string;
            ref: string;
        } | undefined;
        packageName?: string | undefined;
        packageVersion?: string | undefined;
    };
}, {
    action: "created" | "updated" | "unchanged";
    skill: {
        description: string | null;
        key: string;
        companyId: string;
        color: string | null;
        slug: string;
        id: string;
        name: string;
        markdown: string;
        createdAt: Date;
        updatedAt: Date;
        metadata: Record<string, unknown> | null;
        currentVersionId: string | null;
        sourceType: "local_path" | "github" | "url" | "catalog" | "skills_sh";
        sourceLocator: string | null;
        sourceRef: string | null;
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        iconUrl: string | null;
        tagline: string | null;
        authorName: string | null;
        homepageUrl: string | null;
        sharingScope: "private" | "company" | "public_link";
        publicShareToken: string | null;
        forkedFromSkillId: string | null;
        forkedFromCompanyId: string | null;
        starCount: number;
        installCount: number;
        forkCount: number;
        folderId?: string | null | undefined;
        categories?: string[] | undefined;
        folderPath?: string | null | undefined;
        fileInventory?: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
        }[] | undefined;
    };
    warnings: string[];
    catalogSkill: {
        description: string;
        key: string;
        tags: string[];
        slug: string;
        kind: "bundled" | "optional";
        id: string;
        name: string;
        path: string;
        files: {
            kind: "markdown" | "other" | "skill" | "reference" | "script" | "asset";
            path: string;
            sizeBytes: number;
            sha256: string;
        }[];
        trustLevel: "markdown_only" | "assets" | "scripts_executables";
        compatibility: "unknown" | "compatible" | "invalid";
        category: string;
        entrypoint: "SKILL.md";
        defaultInstall: boolean;
        recommendedForRoles: string[];
        requires: string[];
        contentHash: string;
        source?: {
            owner: string;
            type: "github";
            commit: string;
            path: string;
            url: string;
            hostname: string;
            repo: string;
            ref: string;
        } | undefined;
        packageName?: string | undefined;
        packageVersion?: string | undefined;
    };
}>;
export type CompanySkillImport = z.infer<typeof companySkillImportSchema>;
export type CompanySkillListQuery = z.infer<typeof companySkillListQuerySchema>;
export type CompanySkillProjectScan = z.infer<typeof companySkillProjectScanRequestSchema>;
export type CompanySkillCreate = z.infer<typeof companySkillCreateSchema>;
export type CompanySkillFileUpdate = z.infer<typeof companySkillFileUpdateSchema>;
export type CompanySkillFileDelete = z.infer<typeof companySkillFileDeleteSchema>;
export type CompanySkillTestInputCreate = z.infer<typeof companySkillTestInputCreateSchema>;
export type CompanySkillTestInputUpdate = z.infer<typeof companySkillTestInputUpdateSchema>;
export type CompanySkillTestRunTemplateCreate = z.infer<typeof companySkillTestRunTemplateCreateSchema>;
export type CompanySkillTestRunTemplateUpdate = z.infer<typeof companySkillTestRunTemplateUpdateSchema>;
export type CompanySkillTestRunCreate = z.infer<typeof companySkillTestRunCreateSchema>;
export type CompanySkillTestRunListQuery = z.infer<typeof companySkillTestRunListQuerySchema>;
export type CompanySkillVersionCreate = z.infer<typeof companySkillVersionCreateSchema>;
export type CompanySkillCommentCreate = z.infer<typeof companySkillCommentCreateSchema>;
export type CompanySkillCommentUpdate = z.infer<typeof companySkillCommentUpdateSchema>;
export type CompanySkillFork = z.infer<typeof companySkillForkSchema>;
export type CompanySkillUpdate = z.infer<typeof companySkillUpdateSchema>;
export type CatalogSkillListQuery = z.infer<typeof catalogSkillListQuerySchema>;
export type CompanySkillInstallCatalog = z.infer<typeof companySkillInstallCatalogSchema>;
export type CompanySkillInstallUpdate = z.infer<typeof companySkillInstallUpdateSchema>;
export type CompanySkillReset = z.infer<typeof companySkillResetSchema>;
//# sourceMappingURL=company-skill.d.ts.map
import type { ToolConnectionTransport } from "./types/tool-access.js";
export type AppGalleryAuthKind = "oauth" | "api_key" | "none";
export interface AppGalleryCredentialField {
    label: string;
    configPath: string;
    helpUrl: string;
    required?: boolean;
    placement?: "header" | "env";
    key?: string;
    prefix?: string | null;
}
export type AppGalleryTransportTemplate = {
    transport: Extract<ToolConnectionTransport, "remote_http">;
    url: string;
} | {
    transport: Extract<ToolConnectionTransport, "local_stdio">;
    templateKey: string;
};
export interface AppGalleryEntry {
    key: string;
    name: string;
    logoUrl: string;
    tagline: string;
    description?: string;
    authKind: AppGalleryAuthKind;
    transportTemplate: AppGalleryTransportTemplate;
    credentialFields: AppGalleryCredentialField[];
    recommendedDefaults: Record<string, unknown>;
    urlPatterns: string[];
    availability?: {
        available: boolean;
        reason?: string | null;
        robotEmail?: string | null;
    };
    oauth?: {
        provider: string;
        scopes: string[];
        tokenUrl?: string | null;
        metadataUrl?: string | null;
        authorizationUrl?: string | null;
    };
}
export declare const TOOL_APP_GALLERY: ({
    key: string;
    name: string;
    logoUrl: string;
    tagline: string;
    description: string;
    authKind: "api_key";
    transportTemplate: {
        transport: "remote_http";
        url: string;
        templateKey?: undefined;
    };
    credentialFields: {
        label: string;
        configPath: string;
        helpUrl: string;
        required: true;
        placement: "header";
        key: string;
        prefix: string;
    }[];
    recommendedDefaults: {
        access: string;
        askFirstRiskLevels: string[];
    };
    urlPatterns: string[];
    oauth?: undefined;
} | {
    key: string;
    name: string;
    logoUrl: string;
    tagline: string;
    description: string;
    authKind: "oauth";
    transportTemplate: {
        transport: "remote_http";
        url: string;
        templateKey?: undefined;
    };
    credentialFields: never[];
    recommendedDefaults: {
        access: string;
        askFirstRiskLevels: string[];
    };
    urlPatterns: string[];
    oauth: {
        provider: string;
        scopes: string[];
        authorizationUrl: string;
        tokenUrl: string;
    };
} | {
    key: string;
    name: string;
    logoUrl: string;
    tagline: string;
    description: string;
    authKind: "none";
    transportTemplate: {
        transport: "local_stdio";
        templateKey: string;
        url?: undefined;
    };
    credentialFields: never[];
    recommendedDefaults: {
        access: string;
        askFirstRiskLevels: string[];
    };
    urlPatterns: string[];
    oauth?: undefined;
} | {
    key: string;
    name: string;
    logoUrl: string;
    tagline: string;
    description: string;
    authKind: "none";
    transportTemplate: {
        transport: "remote_http";
        url: string;
        templateKey?: undefined;
    };
    credentialFields: never[];
    recommendedDefaults: {
        access: string;
        askFirstRiskLevels: never[];
    };
    urlPatterns: string[];
    oauth?: undefined;
})[];
export type AppGalleryKey = (typeof TOOL_APP_GALLERY)[number]["key"];
export declare function getToolAppGalleryEntry(key: string): AppGalleryEntry | null;
export declare function getToolAppGalleryEntryForUrl(link: string, entries?: readonly AppGalleryEntry[]): AppGalleryEntry | null;
//# sourceMappingURL=tool-app-gallery.d.ts.map
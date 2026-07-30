import type { AppDefinition, ConnectionMethodDef, FieldDef } from "./types/app-definition.js";
import type { ToolConnectionOwnership } from "./types/tool-access.js";
export declare const CONNECTABLE_APP_DEFINITIONS: AppDefinition[];
export declare const DEFAULT_OWNERSHIP_AVAILABILITY: Record<ToolConnectionOwnership, boolean>;
export declare function getConnectableAppDefinition(slug: string): AppDefinition | null;
export declare function getAppDefinitionForUrl(link: string, definitions?: readonly AppDefinition[]): AppDefinition | null;
export declare function getAvailableConnectionMethod(app: AppDefinition): ConnectionMethodDef | null;
export declare function credentialConfigPath(field: FieldDef): string;
export declare function recommendedDefaultsForApp(app: AppDefinition): Record<string, unknown>;
//# sourceMappingURL=app-definitions.d.ts.map
import { APP_DEFINITIONS } from "./app-definitions.generated.js";
const CONNECTABLE_APP_SLUGS = new Set([
    "zapier",
    "github",
    "slack",
    "notion",
    "linear",
    "google-sheets",
    "context7",
]);
export const CONNECTABLE_APP_DEFINITIONS = APP_DEFINITIONS.filter((app) => CONNECTABLE_APP_SLUGS.has(app.slug));
export const DEFAULT_OWNERSHIP_AVAILABILITY = {
    platform_shared: false,
    platform_provisioned: false,
    customer: true,
    dcr: true,
};
export function getConnectableAppDefinition(slug) {
    return CONNECTABLE_APP_DEFINITIONS.find((app) => app.slug === slug) ?? null;
}
function wildcardPatternToRegExp(pattern) {
    const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
    return new RegExp(`^${escaped}$`, "i");
}
export function getAppDefinitionForUrl(link, definitions = CONNECTABLE_APP_DEFINITIONS) {
    let normalized;
    try {
        normalized = new URL(link.trim()).toString();
    }
    catch {
        return null;
    }
    return definitions.find((app) => app.urlPatterns.some((pattern) => wildcardPatternToRegExp(pattern).test(normalized))) ?? null;
}
export function getAvailableConnectionMethod(app) {
    const availability = app.ownershipAvailability ?? DEFAULT_OWNERSHIP_AVAILABILITY;
    return app.methods.find((method) => method.ownershipModes.some((ownership) => availability[ownership] !== false)) ?? null;
}
export function credentialConfigPath(field) {
    return `credentials.${field.key}`;
}
export function recommendedDefaultsForApp(app) {
    const method = getAvailableConnectionMethod(app);
    return {
        access: "all_agents",
        askFirstRiskLevels: method?.riskTier === "S1" ? [] : ["write", "destructive"],
    };
}
//# sourceMappingURL=app-definitions.js.map
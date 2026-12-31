type Outputs = { custom?: { triadUrl?: unknown } };

/** Extracts `custom.triadUrl` from the result of import.meta.glob("/amplify_outputs.json"). */
export function readTriadUrl(modules: Record<string, unknown>): string | null {
  const mod = modules["/amplify_outputs.json"] as { default?: Outputs } & Outputs | undefined;
  const url = (mod?.default ?? mod)?.custom?.triadUrl;
  return typeof url === "string" && url.startsWith("https://") ? url : null;
}

/** Accepts PUBLIC_TRIAD_URL only when it is an https URL. */
export function readEnvTriadUrl(value: unknown): string | null {
  return typeof value === "string" && value.startsWith("https://") ? value : null;
}

/**
 * TRIAD Function URL from amplify_outputs.json (Gen 2 build), else from PUBLIC_TRIAD_URL (the Gen 3
 * app, which has no backend of its own), or null when neither is there.
 */
export function getTriadUrl(): string | null {
  return (
    readTriadUrl(import.meta.glob("/amplify_outputs.json", { eager: true })) ??
    readEnvTriadUrl(import.meta.env.PUBLIC_TRIAD_URL)
  );
}

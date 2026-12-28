// Default route used after login when no valid internal "next" path is provided.
export const DEFAULT_AUTH_REDIRECT = "/membership/profile";

// Fixed placeholder origin used only to verify a path stays strictly internal.
const INTERNAL_ORIGIN = "https://mora-hiking.local";

/**
 * Validate that a redirect target is a safe, relative in-app path.
 * Blocks external URLs, protocol-relative paths ("//..."), backslash bypasses
 * ("/\\...", "\\/..."), and control characters.
 */
export function getValidNextPath(nextParam: string | null | undefined): string | null {
  if (!nextParam) return null;

  const trimmed = nextParam.trim();
  if (!trimmed) return null;

  // Must start with a single "/" and never "//".
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return null;
  }

  // Reject any backslash or ASCII control character (prevents "/\evil.com" bypasses).
  if (trimmed.includes("\\") || /[\u0000-\u001F\u007F]/.test(trimmed)) {
    return null;
  }

  // Parse against a fixed origin as a second layer of protection.
  try {
    const parsed = new URL(trimmed, INTERNAL_ORIGIN);
    if (
      parsed.origin !== INTERNAL_ORIGIN ||
      !parsed.pathname.startsWith("/") ||
      parsed.pathname.startsWith("//")
    ) {
      return null;
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return null;
  }
}

/**
 * Return the validated internal redirect path, or fall back to the default route.
 */
export function getSafeNextPath(
  nextParam: string | null | undefined,
  fallback: string = DEFAULT_AUTH_REDIRECT
): string {
  return getValidNextPath(nextParam) ?? fallback;
}

/**
 * Build a /login or /register URL while preserving a validated "next" parameter.
 */
export function buildAuthHref(
  basePath: "/login" | "/register",
  options?: { next?: string | null; registered?: boolean }
): string {
  const params = new URLSearchParams();

  if (options?.registered) {
    params.set("registered", "1");
  }

  const safeNext = getValidNextPath(options?.next);
  if (safeNext) {
    params.set("next", safeNext);
  }

  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

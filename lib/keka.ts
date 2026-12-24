/**
 * Keka Hire careers embed — config.
 *
 * HR publishes jobs in Keka; the careers page embeds Keka's job widget so new postings appear without a deploy.
 * Both values come from the embed snippet HR generates in Keka (Careers → Embed jobs). They are NOT secrets: they
 * ship to every visitor inside the widget's script URL. They live in env so a regenerated embed (or a different
 * Keka portal) needs a config change, not a code change. NEXT_PUBLIC_* is inlined at build time → redeploy to apply.
 */
export interface KekaEmbedConfig {
  /** Keka careers portal root, always with a trailing slash, e.g. https://<tenant>.keka.com/careers/ */
  careersUrl: string;
  /** Embed identifier from the snippet (`khConfig.identifier`). */
  embedId: string;
}

/** Returns null when either value is unset, so callers can skip the section (same fail-soft as analytics). */
export function getKekaEmbedConfig(): KekaEmbedConfig | null {
  const careersUrl = process.env.NEXT_PUBLIC_KEKA_CAREERS_URL?.trim();
  const embedId = process.env.NEXT_PUBLIC_KEKA_EMBED_ID?.trim();
  if (!careersUrl || !embedId) return null;
  return { careersUrl: careersUrl.endsWith("/") ? careersUrl : `${careersUrl}/`, embedId };
}

/** The global Keka's script reads on load (shape taken from HR's embed snippet). */
export interface KekaWidgetConfig {
  identifier: string;
  domain: string;
  /** CSS selector of the element the widget renders into. */
  targetContainer: string;
}

declare global {
  interface Window {
    khConfig?: KekaWidgetConfig;
  }
}

/** Strip the "01 · " / "02. " prefix the CMS puts on model titles. */
export const cleanTitle = (t: string) => t.replace(/^\s*\d+\s*[·.\-:]\s*/, "").trim();

/** Match a recommended-model label to a model card; fall back to the row position (design: engagement-models/_light/util.ts). */
export function modelIndex(models: string[], label: string, fallback: number) {
  const l = cleanTitle(label).toLowerCase();
  const i = models.findIndex((m) => cleanTitle(m).toLowerCase() === l);
  return i >= 0 ? i : Math.min(fallback, Math.max(models.length - 1, 0));
}

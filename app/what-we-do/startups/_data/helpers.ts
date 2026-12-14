/** The verb of a capability row, from its "01 · Discover" label. */
export function capabilityVerb(stepLabel: string): string {
  const parts = stepLabel.split("·").map((x) => x.trim());
  return parts.length > 1 ? parts[parts.length - 1] : stepLabel.trim();
}

/** Anchor id of a capability row (`cap-discover` …) — the hero staircase links to these. */
export function capabilityAnchor(stepLabel: string): string {
  return `cap-${capabilityVerb(stepLabel).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

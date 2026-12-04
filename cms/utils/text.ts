// Splits a CMS title into (before, highlight, after) around `highlight`, for
// headings that render one substring with the gradient-text treatment —
// mirrors what was previously hardcoded as separate JSX spans per heading.
export function splitHighlight(title: string, highlight: string): { before: string; highlight: string; after: string } {
  const index = highlight ? title.indexOf(highlight) : -1;
  if (index === -1) return { before: title, highlight: "", after: "" };
  return { before: title.slice(0, index), highlight, after: title.slice(index + highlight.length) };
}

// Like splitHighlight, but tolerant of the CMS highlight differing from the title in casing / trailing punctuation
// ("AI-assisted engineering." vs "...AI-Assisted engineering"). Used by the v2 What We Do heroes.
export function splitLoose(title: string, highlight: string): { before: string; highlight: string; after: string } {
  const h = highlight.trim().replace(/[.\s]+$/, "");
  const i = h ? title.toLowerCase().indexOf(h.toLowerCase()) : -1;
  if (i === -1) return { before: title, highlight: "", after: "" };
  return { before: title.slice(0, i), highlight: title.slice(i, i + h.length), after: title.slice(i + h.length) };
}

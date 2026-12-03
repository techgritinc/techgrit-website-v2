import type { ReactNode } from "react";

/** Splits "A. B." into ["A.", "B."] so the two-line headline breaks where the sentence does. */
export function sentenceLines(text: string): ReactNode {
  const parts = text.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g)?.map((s) => s.trim()).filter(Boolean) ?? [text];
  if (parts.length < 2) return text;
  return parts.map((p, i) => (
    <span key={i} className="block">
      {p}
    </span>
  ));
}

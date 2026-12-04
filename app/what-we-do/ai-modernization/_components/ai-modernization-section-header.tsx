import type { ReactNode } from "react";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";

/** Two-column section header (title left, lede right, bottom-aligned) used by challenge / services / strategies. */
export function SectionHeader({
  eyebrow,
  title,
  lede,
  id,
  wide = false,
  extra,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: string;
  id?: string;
  wide?: boolean;
  /** Optional node rendered under the lede (e.g. a text link). */
  extra?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:gap-20">
      <div className={`flex min-w-0 flex-col gap-3 lg:gap-5 ${wide ? "lg:flex-[1.5]" : "flex-1"}`}>
        {eyebrow && <HomeEyebrow>{eyebrow}</HomeEyebrow>}
        <h2 id={id} data-tg="rise" style={tgDelay(80)} className="tg-h2">
          {title}
        </h2>
      </div>
      {lede && (
        <div className="flex min-w-0 flex-1 flex-col gap-4 lg:gap-6">
          <p data-tg="rise" style={tgDelay(160)} className="tg-body whitespace-pre-line text-secondary">
            {lede}
          </p>
          {extra && (
            <div data-tg="rise" style={tgDelay(240)}>
              {extra}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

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

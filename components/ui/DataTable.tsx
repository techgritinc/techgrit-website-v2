import type { TableColumnTone } from "@/cms/types/case-study-detail-types";

// "accent" and "positive" columns read stronger; "muted" (and no tone) is the default body tone.
const TONE_CLASS: Record<TableColumnTone, string> = {
  muted: "text-secondary",
  accent: "font-semibold text-primary",
  positive: "font-semibold text-table-positive",
};

/** Data table (v2): scrolls inside its own bordered box so a wide table never widens the page. */
export function DataTable({
  headers,
  rows,
  caption,
  columnTones,
}: {
  headers: string[];
  rows: string[][];
  caption?: string;
  columnTones?: (TableColumnTone | null)[];
}) {
  if (!headers.length || !rows.length) return null;

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-ink-card" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[520px] border-collapse text-left">
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index} scope="col" className="border-b border-border bg-glass-4 px-[18px] py-[14px] align-top text-[15px] font-semibold leading-[22px] text-primary">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="[&:last-child_td]:border-b-0">
              {row.map((cell, cellIndex) => {
                const tone = columnTones?.[cellIndex];
                return (
                  <td key={cellIndex} className={`border-b border-border px-[18px] py-[14px] align-top text-[15px] leading-[22px] ${tone ? TONE_CLASS[tone] : "text-secondary"}`}>
                    {cell}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

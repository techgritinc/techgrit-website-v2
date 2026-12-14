import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";

// Section header shared by every Startups section (design: eyebrow + H2, optional lede). `split` puts the lede to the right,
// bottom-aligned from lg (checklist, stages); `stack` keeps eyebrow, H2 and lede in one column (capabilities, reasons,
// audiences). `maxWidth` is the design's per-section cap on the title column.
export function StartupsSectionHeader({
  eyebrow,
  title,
  lede,
  layout = "stack",
  maxWidth = "max-w-[760px]",
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  layout?: "split" | "stack";
  maxWidth?: string;
}) {
  const ledeEl = lede ? (
    <p
      data-tg="rise"
      style={tgDelay(160)}
      className={`tg-body m-0 text-secondary ${layout === "split" ? "max-w-[420px]" : ""}`}
    >
      {lede}
    </p>
  ) : null;

  return (
    <div className={layout === "split" ? "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between" : `flex flex-col gap-5 ${maxWidth}`}>
      <div className={`flex flex-col gap-5 ${layout === "split" ? maxWidth : ""}`}>
        {eyebrow && <HomeEyebrow className="m-0">{eyebrow}</HomeEyebrow>}
        {title && (
          <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
            {title}
          </h2>
        )}
        {layout === "stack" && ledeEl}
      </div>
      {layout === "split" && ledeEl}
    </div>
  );
}

// Shared SVG gradient so stroke icons can take the deep accent gradient (design: GradientDefs /
// #hl-grad-deep). Use with stroke="url(#tg-grad-deep)". Stops follow the theme via tokens.
// userSpaceOnUse over the 24-unit icon grid: a bounding-box gradient cannot paint a perfectly
// horizontal stroke (zero-height box), which made arrow shafts disappear.
export default function GradientDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="pointer-events-none absolute">
      <defs>
        <linearGradient id="tg-grad-deep" gradientUnits="userSpaceOnUse" x1="0" y1="24" x2="24" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--color-grad-deep-a)" }} />
          <stop offset="100%" style={{ stopColor: "var(--color-grad-deep-b)" }} />
        </linearGradient>
        {/* Same stops over each glyph's own bounding box, for filled 256-grid glyphs (SparkleIcon, XCircleIcon…). */}
        <linearGradient id="tg-grad-deep-fill" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--color-grad-deep-a)" }} />
          <stop offset="100%" style={{ stopColor: "var(--color-grad-deep-b)" }} />
        </linearGradient>
      </defs>
    </svg>
  );
}

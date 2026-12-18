// Shared SVG gradient definition so v2 glyphs can take the "deep" gradient tone
// (text/icons on light surfaces). Reference with fill="url(#tg-grad-deep)".
// Stops resolve from theme tokens: light = #A84B00 → #8F3F00, dark = accent text → accent hover.
export default function GradientDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="pointer-events-none absolute">
      <defs>
        <linearGradient id="tg-grad-deep" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--tg-text-accent)" }} />
          <stop offset="100%" style={{ stopColor: "var(--tg-accent-hover)" }} />
        </linearGradient>
      </defs>
    </svg>
  );
}

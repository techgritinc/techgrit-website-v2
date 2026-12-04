// Mobile CTA labels must stay on one line. Long labels (mostly CMS copy) get a short phone variant below `sm`
// (560px); desktop keeps the full label. Port of the design's app/_home-light/CtaLabel.tsx.
// TODO(cms): add a per-CTA "mobile label" field (specs/v2-revamp/software-product-engineering — future work).
function shorten(t: string): string {
  const s = t.trim();
  if (s.length <= 24) return s;
  if (/assessment/i.test(s)) return "Book an Assessment";
  if (/case stud/i.test(s)) return "See case studies";
  if (/^(or )?explore/i.test(s)) return s.replace(/^or\s+/i, "").replace(/^explore our /i, "Explore the ");
  if (/^talk to /i.test(s)) return "Talk to an Expert";
  if (/^(schedule|book) /i.test(s)) return "Book a Call";
  return s;
}

export default function CtaLabel({ text }: { text: string }) {
  const short = shorten(text);
  if (short === text.trim()) return <>{text}</>;
  return (
    <>
      <span className="sm:hidden">{short}</span>
      <span className="hidden sm:inline">{text}</span>
    </>
  );
}

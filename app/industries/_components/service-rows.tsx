import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { sectionWrap, rv } from "./section-wrap";

const pad = (n: number) => String(n).padStart(2, "0");

// Engineering-service titles → What We Do pages (Figma note: rows link to the matching service page).
// Unknown titles (e.g. Quality Engineering) render as static rows. Same map as the design's SERVICE_HREF.
const SERVICE_HREF: [RegExp, string][] = [
  [/strategy/i, "/what-we-do/ai-strategy-roadmap"],
  [/modernization/i, "/what-we-do/ai-modernization"],
  [/data/i, "/what-we-do/data-ai-engineering"],
  [/platform/i, "/what-we-do/platform-engineering"],
  [/software|product/i, "/what-we-do/software-product-engineering"],
  [/managed/i, "/what-we-do/managed-services"],
];
const hrefFor = (t: string) => SERVICE_HREF.find(([r]) => r.test(t))?.[1];

/** Engineering services (v2): sticky intro on the left, hairline rows on the right. */
export function ServiceRows({ eyebrow, title, rows, alt }: { eyebrow?: string; title: string; rows: { title: string; description?: string }[]; alt?: boolean }) {
  return (
    <section className={sectionWrap(alt)}>
      <div className="flex flex-col gap-7 lg:flex-row lg:gap-20">
        <div className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-28 lg:w-[400px] lg:shrink-0 lg:self-start">
          {eyebrow && (
            <p data-tg="rise-sm" className="tg-eyebrow tg-grad-text m-0">
              {eyebrow}
            </p>
          )}
          <h2 data-tg="rise" style={{ ["--tg-d" as string]: "80ms" }} className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
            {title}
          </h2>
        </div>
        <ul data-tg="fade" className="tg-rows m-0 min-w-0 flex-1 list-none border-t border-border p-0">
          {rows.map((r, i) => {
            const href = hrefFor(r.title);
            const inner = (
              <>
                <span className="tg-mono-label tg-grad-text">{pad(i + 1)}</span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="tg-row-title text-[20px] font-semibold leading-[28px] text-primary sm:text-[24px] sm:leading-[30px]">{r.title}</span>
                  {r.description && <span className="text-sm leading-6 text-secondary">{r.description}</span>}
                </span>
                {href && <ArrowUpRightIcon width={24} height={24} className="tg-row-arrow" />}
              </>
            );
            return (
              <li key={`${r.title}-${i}`} className="tg-rv" style={rv(i, 60)}>
                {href ? (
                  <Link href={href} className="tg-row tg-row-lg">
                    {inner}
                  </Link>
                ) : (
                  <div className="tg-row tg-row-static">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

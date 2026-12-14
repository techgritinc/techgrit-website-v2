import { HomeButton, HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import { ArrowForwardIcon } from "@/components/ui/icons";
import CtaLabel from "@/components/ui/cta-label";

// v2 What We Do closing CTA card (design: software-product-engineering/_light/Cta.tsx and
// data-ai-engineering/_light/Cta.tsx — shared by Software Product Engineering and Data & AI Engineering).
// A bordered card with a soft glow: eyebrow / headline / lede + a secondary text link on the left, the primary
// button on the right. `variant` carries the two designs' differences (padding, glow strength, entrance).
export default function ServiceCtaCard({
  eyebrow,
  title,
  description,
  primary,
  secondary,
  variant = "spe",
  dedupeLede = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primary: { label: string; href: string };
  /** Secondary text link; omitted when the CMS supplies none. */
  secondary?: { label: string; href: string };
  variant?: "spe" | "dai";
  /** Drops a first sentence that repeats the headline (SPE: the CMS lede opens with it). */
  dedupeLede?: boolean;
}) {
  const headline = title.replace(/[.\s]+$/, "");
  const desc = description.trim();
  const lede =
    dedupeLede && desc.toLowerCase().startsWith(headline.toLowerCase()) ? desc.slice(headline.length).replace(/^[.,\s]+/, "") : desc;
  const dai = variant === "dai";

  return (
    <section
      className={`px-(--container-padding) ${dai ? "pb-10 pt-9 lg:pb-[120px] lg:pt-[120px]" : "pb-10 pt-6 lg:pb-[140px]"}`}
    >
      <div
        data-tg={dai ? "settle" : "rise"}
        className={`tg-svc-cta ${dai ? "tg-svc-cta-dai p-5 sm:p-12" : "p-8 sm:p-12"} flex flex-col gap-7 lg:flex-row lg:items-center lg:gap-16 lg:p-16`}
      >
        {dai && <span aria-hidden="true" className="tg-svc-cta-glow" />}
        <div className={`relative z-[1] flex min-w-0 flex-1 flex-col ${dai ? "gap-4" : "gap-5"}`}>
          {dai ? (
            // Data & AI: the eyebrow is an inline-flex line (the gradient spans only the text), as in the design.
            <p data-tg="rise-sm" className="tg-eyebrow inline-flex items-center gap-3">
              <span className="tg-grad-text">{eyebrow}</span>
            </p>
          ) : (
            <HomeEyebrow>{eyebrow}</HomeEyebrow>
          )}
          <h2 className="tg-h2 max-w-[760px]">{title}</h2>
          {lede && <p className="tg-body max-w-[760px] text-secondary">{lede}</p>}
          {secondary && (
            <a href={secondary.href} className="tg-btn-text mt-1 w-fit">
              <span>
                <CtaLabel text={secondary.label} />
              </span>
              <ArrowForwardIcon />
            </a>
          )}
        </div>

        <div
          className={`relative z-[1] flex shrink-0 flex-col ${dai ? "tg-svc-cta-actions items-stretch lg:items-end [&_a]:justify-center" : "items-start lg:items-end"}`}
          style={dai ? tgDelay(500) : undefined}
        >
          <HomeButton arrow="phosphor" href={primary.href} label={<CtaLabel text={primary.label} />} />
        </div>
      </div>
    </section>
  );
}

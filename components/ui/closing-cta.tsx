import Link from "next/link";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";

// v2 closing CTA ("Step into an AI-first Future") — global component, ported from the design's shared closing-CTA
// card (what-we-do/_light-shared/Cta.tsx, industries/_light IndCta, dai-cta styling). Content comes from the
// page's CMS `cta-banner` section; every part renders only when the CMS supplies it. The old `final-cta.tsx`
// keeps serving pages until each one is revamped onto this component.
export interface ClosingCtaContent {
  eyebrow?: string;
  title: string;
  description?: string;
  ctaLabel: string;
  ctaLink: string;
  secondaryCta?: { label: string; link: string };
}

export function ClosingCta({
  section,
  secondaryStyle = "link",
}: {
  section: ClosingCtaContent;
  /** How the optional secondary action looks: a text link (industries, insights, careers, about) or a button (What We Do, How We Work). */
  secondaryStyle?: "link" | "button";
}) {
  const secondary = section.secondaryCta?.label && section.secondaryCta.link ? section.secondaryCta : null;

  return (
    <section className="px-(--container-padding) pb-[40px] pt-[36px] lg:pb-[120px] lg:pt-[120px]">
      <RevealOnScroll>
        <div className="relative flex flex-col gap-7 overflow-hidden rounded-40 border border-border-orange-35 bg-raised p-5 sm:p-12 lg:flex-row lg:items-center lg:gap-16 lg:p-16">
          <span aria-hidden="true" className="tg-cta-glow" />

          <div className="relative z-[1] flex min-w-0 flex-1 flex-col gap-4">
            {section.eyebrow && (
              <p className="m-0 text-xs font-semibold uppercase leading-5 tracking-[2px]">
                <span className="bg-cta-eyebrow bg-clip-text text-transparent">{section.eyebrow}</span>
              </p>
            )}
            <h2 className="m-0 max-w-[760px] text-[clamp(24px,calc(2.2vw+16px),52px)] font-bold leading-[1.17] tracking-[-0.02em] text-primary">
              {section.title}
            </h2>
            {section.description && <p className="m-0 max-w-[760px] text-body-fluid leading-[1.55] text-secondary">{section.description}</p>}
          </div>

          <div
            className={`relative z-[1] flex shrink-0 flex-col lg:items-end ${
              secondary && secondaryStyle === "button" ? "items-stretch gap-3" : "items-start gap-5"
            }`}
          >
            <Button href={section.ctaLink} variant="primary" size="lg" className={`!bg-brand-70 !leading-6 justify-center max-tg-sm:!px-4${secondaryStyle === "link" ? " max-tg-sm:!w-auto max-tg-sm:!whitespace-nowrap" : ""}`}>
              {section.ctaLabel}
              <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
            </Button>
            {secondary &&
              (secondaryStyle === "button" ? (
                <Button href={secondary.link} variant="ghost" size="lg" className="!leading-6 justify-center max-tg-sm:!px-4">
                  {secondary.label}
                  <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
                </Button>
              ) : (
                <Link
                  href={secondary.link}
                  className="tg-cta-link inline-flex items-center gap-2 whitespace-nowrap py-1 text-base max-tg-sm:text-[16px] font-semibold leading-6 text-primary max-tg-lg:min-h-11"
                >
                  <span>{secondary.label}</span>
                  <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
                </Link>
              ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

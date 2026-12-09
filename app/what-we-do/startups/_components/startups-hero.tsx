import Image from "next/image";
import Link from "next/link";
import HeroTitle from "@/components/ui/HomeHeroTitle";
import { HomeButton, tgDelay } from "@/components/ui/home-ui";
import { CircleCheckIcon, SparkleIcon } from "@/components/ui/icons";
import { withSource } from "@/lib/routes";
import type { HeroSection } from "../_data/types";
import { StartupsHeroVisual } from "./startups-hero-visual";

function splitTitle(title: string, highlight: string) {
  const t = title.trim();
  const h = highlight.trim();
  const i = h && t.includes(h) ? t.indexOf(h) : -1;
  if (i === -1) return [{ text: t }];
  const after = t.slice(i + h.length);
  return [...(i > 0 ? [{ text: t.slice(0, i) }] : []), { text: h, highlight: true }, ...(after.trim() ? [{ text: after }] : [])];
}

// Hero + growth staircase (design: startups/_light/Hero.tsx). Everything comes from the CMS Hero block: pill (badgeLabel),
// headline (title + highlightTitle), lede (subtitle), the CTAs, the staircase (Hero → chips) and its caption
// (visualCaption); each is omitted when empty. The staircase is code (each step is a real link: the chip's own ctaLink,
// else the capability row of the same name, else the capabilities section). Step heights ascend by position; the last
// step carries the brand gradient.
export function StartupsHero({ data }: { data: HeroSection }) {
  const pill = data.eyebrow.trim();
  const headline = splitTitle(data.title, data.titleHighlight);
  const lede = data.subtitle.trim();
  const primaryLabel = data.primaryCtaLabel?.trim() ?? "";
  const secondary = data.secondaryCtaLabel && data.secondaryCtaLink ? { label: data.secondaryCtaLabel, href: data.secondaryCtaLink } : null;

  // A step only links to a row that exists; otherwise it falls back to the capabilities section.
  const anchorFor = (key: string) => (data.capabilityAnchors.includes(key) ? `#${key}` : "#capabilities");
  const steps = data.steps.map((s) => ({
    key: s.id,
    name: s.name,
    sub: s.sub,
    stage: s.stage,
    href: s.href || anchorFor(`cap-${s.name.toLowerCase()}`),
    icon: s.icon?.url,
  }));
  const caption = data.visualCaption?.trim() ?? "";

  return (
    <section id="top" className="relative px-(--container-padding) pb-12 pt-16 lg:pb-24 lg:pt-[104px]">
      <div aria-hidden="true" className="tg-am-hero-glow pointer-events-none absolute right-[-120px] top-[-160px] h-[760px] w-[1000px]" />
      <div className="relative z-[1] flex flex-col gap-8 lg:gap-16">
        <div className="flex flex-col gap-7 md:gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex min-w-0 flex-col items-start gap-6 md:gap-8 lg:max-w-[820px]">
            {pill && (
              <span
                data-tg="rise-sm"
                data-load=""
                className="inline-flex max-w-full items-center gap-[10px] rounded-full border border-hover-orange-border-40 bg-overlay-orange-08 py-2 pl-3 pr-4 text-primary"
              >
                <SparkleIcon width={16} height={16} fill="url(#tg-grad-deep-fill)" className="shrink-0" />
                <span className="tg-mono-label">{pill}</span>
              </span>
            )}
            {data.title.trim() && <HeroTitle hero sizeClass="text-fluid-hero-st" parts={headline} />}
          </div>
          <div className="flex min-w-0 flex-col items-start gap-6 md:gap-8 lg:max-w-[440px]">
            {lede && (
              <p data-tg="rise" data-load="" style={tgDelay(300)} className="tg-body-l m-0 text-secondary">
                {lede}
              </p>
            )}
            <div data-tg="rise-sm" data-load="" style={tgDelay(400)} className="flex flex-wrap items-start gap-4">
              {primaryLabel && <HomeButton arrow="phosphor" href={withSource(data.primaryCtaLink, "startups")} label={primaryLabel} />}
              {secondary && <HomeButton arrow="phosphor" href={secondary.href} label={secondary.label} variant="ghost" />}
            </div>
          </div>
        </div>

        {(data.visual || steps.length > 0 || caption) && (
          <div data-tg="fade" data-load="" className="tg-st-stairs-wrap">
            {/* The CMS animation (Hero → visual) replaces the coded staircase when any file is uploaded. It is decorative,
                so the steps stay available to screen readers as a plain list of the same links. */}
            {data.visual && (
              <>
                <div aria-hidden="true">
                  <StartupsHeroVisual sources={data.visual} />
                </div>
                {steps.length > 0 && (
                  <ol className="sr-only">
                    {steps.map((s) => (
                      <li key={s.key}>
                        <Link href={s.href}>{[s.name, s.sub].filter(Boolean).join(": ")}</Link>
                      </li>
                    ))}
                  </ol>
                )}
              </>
            )}
            {!data.visual && steps.length > 0 && (
              <div className="tg-st-scroll">
                <ol className="tg-st-stairs">
                  {steps.map((s, i) => {
                    const last = i === steps.length - 1;
                    return (
                      <li key={s.key} className="contents">
                        <Link
                          href={s.href}
                          className={`tg-st-step ${last ? "tg-st-step-last" : ""}`}
                          style={{ "--h": `${124 + i * 40}px`, "--i": i } as React.CSSProperties}
                        >
                          <span className={`tg-st-step-ico ${last ? "tg-st-ink" : ""}`}>
                            {s.icon && <Image src={s.icon} alt="" width={22} height={22} unoptimized className="tg-cms-icon tg-cms-icon-accent" style={{ width: 22, height: 22 }} />}
                          </span>
                          <span>
                            <b>{s.name}</b>
                            <small>{s.sub}</small>
                            <span className="tg-st-step-more">Typical engagement at this stage →</span>
                          </span>
                          <em>{s.stage}</em>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}
            {/* The animation already contains the caption chip, so the CMS caption belongs to the coded staircase only. */}
            {caption && !data.visual && (
              <span className="tg-st-chip">
                <CircleCheckIcon width={18} height={18} fill="url(#tg-grad-deep-fill)" />
                {caption}
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

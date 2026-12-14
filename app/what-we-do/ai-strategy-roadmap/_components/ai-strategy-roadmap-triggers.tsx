import Image from "next/image";
import { HomeEyebrow, HomeGradLink, tgDelay } from "@/components/ui/home-ui";
import { withSource } from "@/lib/routes";
import type { IntroSection } from "../_data/types";
import { CTA_SOURCE } from "../_data/tracking";

// "When teams need us" (design: _light/Triggers.tsx): each trigger is a quoted speech bubble with its CMS icon (none while the
// CMS icon is empty). H2 = block `extraTitle` (omitted when empty); eyebrow = block `eyebrow`, else block `title` (as the design);
// the link is the block's ctaLabel (omitted when empty) pointing at its ctaLink, else the hero primary link.
export function AiStrategyRoadmapTriggers({ section, bookHref }: { section: IntroSection; bookHref: string }) {
  if (!section.chips.length) return null;

  return (
    <section className="tg-rule-top px-(--container-padding) py-10 sm:py-12 lg:py-[112px]">
      <div className="mx-auto flex max-w-[960px] flex-col items-center gap-5 text-center">
        <HomeEyebrow className="m-0">{section.eyebrow}</HomeEyebrow>
        {section.title && (
          <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2 m-0">
            {section.title}
          </h2>
        )}
      </div>

      <ul className="m-0 mx-auto mt-7 flex max-w-[1100px] list-none flex-col flex-wrap justify-center gap-4 p-0 sm:flex-row lg:mt-14">
        {section.chips.map((c, i) => (
          <li key={c.id} data-tg="settle" style={tgDelay(200 + i * 90)} className="flex max-w-full">
            <div className="tg-cto-bubble w-full">
              {c.icon && (
              <span className="tg-cto-bico">
                <Image
                  src={c.icon.url}
                  alt=""
                  width={24}
                  height={24}
                  unoptimized
                  className="tg-cms-icon"
                  style={{ width: 24, height: 24 }}
                />
              </span>
              )}
              <span className="text-[18px] font-semibold leading-[26px] text-primary sm:text-[22px] sm:leading-[30px] lg:text-[24px]">
                “{c.label}”
              </span>
            </div>
          </li>
        ))}
      </ul>

      {section.ctaLabel && (
        <div className="mt-7 flex justify-center md:mt-10">
          <HomeGradLink
            arrow="phosphor"
            href={withSource(section.ctaLink || bookHref, CTA_SOURCE)}
            label={section.ctaLabel}
            sizeClass="text-center text-[18px]"
            style={tgDelay(800)}
          />
        </div>
      )}
    </section>
  );
}

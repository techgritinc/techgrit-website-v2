import SectionHeader from "@/components/ui/SectionHeader";
import { Bento, BentoFeature, BentoTile } from "@/components/ui/Bento";
import { CheckBoldIcon } from "@/components/ui/icons";
import type { IdealForSection, ServiceDetailSection } from "@/cms/types/discovery-sprints-types";

const paras = (s: string) =>
  s
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

/**
 * Ideal for + Why TechGrit (v2 bento; design: discovery-sprints/_light/Sections.tsx `IdealWhy`): the CMS "why" service-detail (title + paragraphs) as the feature
 * card beside the CMS "ideal for" items as tick tiles. Either side can be missing; the other then renders alone.
 */
export function DiscoverySprintsIdealWhy({ ideal, why }: { ideal?: IdealForSection; why?: ServiceDetailSection }) {
  if (!ideal && !why) return null;
  const body = why ? paras(why.subtitle ?? "") : [];

  return (
    <section className="tg-band scroll-mt-24 px-(--container-padding) py-[32px] lg:py-[120px]">
      {ideal && <SectionHeader title={ideal.title} wide />}
      <Bento size="lg">
        {why && (
          <BentoFeature label={why.title}>
            {body.map((p, i) => (
              <p
                key={i}
                className={`relative z-[1] m-0 ${i === 0 ? "text-h3-fluid leading-[1.2] font-semibold tracking-[-0.5px] text-primary" : "text-body-fluid leading-[1.55] text-secondary"}`}
              >
                {p}
              </p>
            ))}
          </BentoFeature>
        )}
        {ideal && (
          <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2">
            {ideal.items.map((it, i) => (
              <BentoTile key={it.id} as="li" index={i} step={60} className="flex min-h-[112px] items-start gap-4 p-6">
                <span className="tg-chipico">
                  <CheckBoldIcon fill="url(#tg-grad-deep)" />
                </span>
                <p className="m-0 text-[19px] leading-[26px] font-semibold text-primary">{it.label}</p>
              </BentoTile>
            ))}
          </ul>
        )}
      </Bento>
    </section>
  );
}

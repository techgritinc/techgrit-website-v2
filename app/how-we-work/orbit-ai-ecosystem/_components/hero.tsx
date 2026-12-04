import PageHero from "@/components/ui/PageHero";
import { HeroActions } from "@/components/ui/HeroActions";
import MediaSlot from "@/components/ui/MediaSlot";
import { withSource } from "@/lib/routes";
import type { HeroSection, IntegratedPathSection } from "@/cms/types/orbit-ai-ecosystem-types";

const SOURCE = "orbit-ai";

/**
 * Hero (v2; design: how-we-work/orbit-ai-ecosystem/_light/Hero.tsx): badge, headline with the CMS highlight, CMS lede, primary button + optional second
 * button (CMS `secondaryBtn*`), and a chip row of the five framework names (the CMS "One Integrated Path" cells, first five; none render without them).
 * The right side keeps the CMS hero image for now — the design's animated orbit diagram is a later swap (Decision 3).
 */
export function OrbitAiHero({ data, path }: { data: HeroSection; path?: IntegratedPathSection }) {
  const names = (path?.features ?? []).map((f) => f.title).slice(0, 5);

  return (
    <PageHero
      roomy
      tall
      asideNarrow="orbit"
      eyebrow={data.badgeLabel}
      title={data.title.trim()}
      highlight={data.titleHighlight}
      lede={data.subtitle}
      aside={
        data.image ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-4xl border border-border-14">
            <MediaSlot src={data.image.url} alt={data.image.alternativeText} priority fill sizes="(max-width: 1280px) 100vw, 480px" className="object-cover" />
          </div>
        ) : undefined
      }
    >
      <HeroActions
        secondaryStyle="button"
        primary={{ label: data.primaryCtaLabel, href: withSource(data.primaryCtaLink, SOURCE) }}
        secondary={data.secondaryCtaLabel && data.secondaryCtaLink ? { label: data.secondaryCtaLabel, href: data.secondaryCtaLink } : undefined}
      />
      {names.length > 0 && (
        <ul className="m-0 mt-6 flex w-full list-none flex-wrap gap-[10px] border-t border-border-14 p-0 pt-7 md:mt-8">
          {names.map((n, k) => (
            <li key={`${n}-${k}`} data-tg="fade" data-load style={{ ["--tg-d" as string]: `${500 + k * 40}ms` }} className="tg-pill tg-caption px-[14px] py-2">
              {n}
            </li>
          ))}
        </ul>
      )}
    </PageHero>
  );
}

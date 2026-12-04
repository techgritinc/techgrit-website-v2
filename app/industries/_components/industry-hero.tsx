import PageHero from "@/components/ui/PageHero";
import { HeroActions } from "@/components/ui/HeroActions";
import type { HeroPanelContent } from "@/cms/shared/reusable-sections";

type Action = { label: string; href: string };

/** Hero visual: illustrative workflow panel (decorative, hidden from assistive tech). Design: industries/_light/Hero.tsx. */
function IndustryHeroPanel({ panel }: { panel: HeroPanelContent }) {
  return (
    <div aria-hidden="true" className="tg-panel flex flex-col gap-3 p-5 sm:p-7">
      <div className="relative z-[1] flex items-center gap-2 pb-2">
        <span className="tg-pdot" />
        <span className="tg-pdot" />
        <span className="tg-pdot" />
        <span className="tg-eyebrow tg-grad-text ml-2 min-w-0">{panel.title}</span>
      </div>
      {panel.rows.map((r, n) => (
        <div key={`${r.label}-${n}`} data-tg="rise-sm" data-load style={{ ["--tg-d" as string]: `${520 + n * 70}ms` }} className="tg-prow relative z-[1]">
          <span className="tg-mono-label tg-grad-text">{String(n + 1).padStart(2, "0")}</span>
          <span className="min-w-0 flex-1 text-[17px] font-medium leading-6 text-primary">{r.label}</span>
          {r.status && (
            <span className="tg-status" data-tone={r.tone ?? (n % 2 ? "warn" : "ok")}>
              <i className="tg-dot" />
              {r.status}
            </span>
          )}
        </div>
      ))}
      {panel.foot && <p className="tg-caption relative z-[1] m-0 pt-1 text-right text-muted">{panel.foot}</p>}
    </div>
  );
}

/** Industries hero (v2): badge, headline, lede, primary button + optional text link, chip row; panel right from xl. */
export function IndustryHero({
  eyebrow,
  title,
  highlight,
  lede,
  primary,
  secondary,
  chips,
  panel,
}: {
  eyebrow: string;
  title: string;
  highlight?: string | null;
  lede: string;
  primary: Action;
  secondary?: Action;
  chips: string[];
  panel?: HeroPanelContent;
}) {
  return (
    <PageHero roomy eyebrow={eyebrow} title={title.trim()} highlight={highlight} lede={lede} aside={panel ? <IndustryHeroPanel panel={panel} /> : undefined}>
      <HeroActions primary={primary} secondary={secondary} />
      {chips.length > 0 && (
        <ul className="m-0 mt-6 flex w-full list-none md:mt-8 flex-wrap gap-[10px] border-t border-border-14 p-0 pt-7">
          {chips.map((c, k) => (
            <li key={`${c}-${k}`} data-tg="fade" data-load style={{ ["--tg-d" as string]: `${500 + k * 40}ms` }} className="tg-pill tg-caption px-[14px] py-2">
              {c}
            </li>
          ))}
        </ul>
      )}
    </PageHero>
  );
}

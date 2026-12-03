import Image from "next/image";
import type { WhoWeHelpSection } from "../_data/types";
import { AUDIENCES_TITLE } from "../_data/fallbacks";
import { StartupsSectionHeader } from "./startups-section-header";

const norm = (v?: string | null) => (v ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

// Who we work with (design: startups/_light/Audiences.tsx) — four hairline columns with the CMS icon, name and description;
// the accent rule draws across the top on reveal. The design H2 shows while the CMS title only repeats the eyebrow ("Who we
// work with" twice today); a distinct CMS title takes over with no code change. The block subtitle is not rendered.
export function StartupsWhoWeHelp({ section }: { section: WhoWeHelpSection }) {
  const segments = [...section.segments].sort((a, b) => a.order - b.order).slice(0, 4);
  if (!segments.length) return null;
  const title = section.title.trim() && norm(section.title) !== norm(section.eyebrow) ? section.title : AUDIENCES_TITLE;

  return (
    <section className="tg-rule-top px-(--container-padding) py-10 sm:py-12 lg:py-[112px]">
      <StartupsSectionHeader eyebrow={section.eyebrow} title={title} maxWidth="max-w-[905px]" />
      <ul data-tg="fade" className="tg-st-acols">
        {segments.map((s) => (
          <li key={s.id} className="tg-st-acol">
            {s.icon ? (
              <Image src={s.icon.url} alt="" width={32} height={32} unoptimized className="tg-cms-icon tg-cms-icon-accent" style={{ width: 32, height: 32 }} />
            ) : (
              <span style={{ width: 32, height: 32 }} />
            )}
            <h3 className="m-0 text-[22px] font-semibold leading-[28px] text-primary">{s.name}</h3>
            <p className="tg-body-s m-0 text-secondary">{s.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

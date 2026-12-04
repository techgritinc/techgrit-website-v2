import Image from "next/image";
import { tgDelay } from "@/components/ui/home-ui";
import type { WhySection } from "../_data/types";
import { StartupsSectionHeader } from "./startups-section-header";

// Why founders choose us (design: startups/_light/Reasons.tsx) — 3×2 cards with a gradient icon tile. Eyebrow, H2 and every
// reason (title, description, icon) are CMS, exactly as entered; the icon (rendered in ink on the gradient tile) shows only
// once uploaded.
export function StartupsWhy({ section }: { section: WhySection }) {
  const tiles = [...section.tiles].sort((a, b) => a.order - b.order);
  const items = tiles.map((t) => ({ key: t.id, title: t.title, text: t.description, icon: t.icon?.url }));

  return (
    <section className="tg-rule-top px-(--container-padding) py-10 sm:py-12 lg:py-[112px]">
      <StartupsSectionHeader eyebrow={section.eyebrow} title={section.title} maxWidth="max-w-[900px]" />
      <ul className="tg-st-rgrid">
        {items.map((r, i) => (
          <li key={r.key} data-tg="fade" style={tgDelay(i * 70)}>
            <div className="tg-st-rcard">
              <span className="tg-st-rico tg-st-ink">
                {r.icon && <Image src={r.icon} alt="" width={28} height={28} unoptimized className="tg-cms-icon" style={{ width: 28, height: 28 }} />}
              </span>
              <h3 className="m-0 text-[22px] font-semibold leading-[28px] text-primary">{r.title}</h3>
              <p className="tg-body-s m-0 text-secondary">{r.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

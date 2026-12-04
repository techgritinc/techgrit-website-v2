import Image from "next/image";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import type { CSSProperties } from "react";
import type { WhySection } from "../_data/types";

// Why leaders choose TechGrit (3x2 hairline grid; design: _light/Reasons.tsx). Eyebrow, H2 and every reason (title,
// description, icon) are the CMS block's, exactly as entered; an icon renders only when the CMS has one.
export function AiStrategyRoadmapWhy({ section }: { section: WhySection }) {
  const items = section.tiles.map((t) => ({ key: t.id, title: t.title, text: t.description, icon: t.icon }));

  return (
    <section className="px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <div className="flex max-w-[900px] flex-col gap-5">
        <HomeEyebrow className="m-0">{section.eyebrow}</HomeEyebrow>
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2 m-0">
          {section.title}
        </h2>
      </div>

      <ul data-tg="fade" className="tg-cto-rgrid m-0 mt-7 list-none p-0 lg:mt-14">
        {items.map((r, i) => (
          <li key={r.key} className="tg-cto-rcell" style={{ "--i": i } as CSSProperties}>
            {r.icon && (
              <Image src={r.icon.url} alt="" width={32} height={32} unoptimized className="tg-cms-icon" style={{ width: 32, height: 32 }} />
            )}
            <h3 className="m-0 text-[22px] font-semibold leading-[28px] text-primary sm:text-[24px] sm:leading-[30px]">{r.title}</h3>
            <p className="tg-body-s m-0 text-secondary">{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

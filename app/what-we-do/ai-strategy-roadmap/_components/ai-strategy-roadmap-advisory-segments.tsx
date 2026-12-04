import Image from "next/image";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import type { AdvisorySegmentsSection } from "../_data/types";

// Who we advise (design: _light/Audiences.tsx): four cards (CMS icon, name, description) that lift on hover.
export function AiStrategyRoadmapAdvisorySegments({ section }: { section: AdvisorySegmentsSection }) {
  const cards = section.cards.slice(0, 4);
  if (!cards.length) return null;

  return (
    <section className="tg-rule-top px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <div className="flex max-w-[905px] flex-col gap-5">
        <HomeEyebrow className="m-0">{section.eyebrow}</HomeEyebrow>
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2 m-0">
          {section.title}
        </h2>
      </div>

      <ul className="m-0 mt-7 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {cards.map((c, i) => (
          <li key={c.id} data-tg="rise" style={tgDelay(i * 80)} className="flex">
            <div className="tg-cto-aud w-full">
              <span className="tg-cto-aud-ico">
                {c.icon && (
                  <Image src={c.icon.url} alt="" width={28} height={28} unoptimized className="tg-cms-icon" style={{ width: 28, height: 28 }} />
                )}
              </span>
              <h3 className="m-0 mt-2 text-[22px] font-semibold leading-[28px] text-primary sm:text-[24px] sm:leading-[30px]">{c.name}</h3>
              <p className="tg-body-s m-0 text-secondary">{c.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

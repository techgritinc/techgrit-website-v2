import type { CapabilitiesSection } from "../_data/types";
import { capabilityAnchor, capabilityVerb } from "../_data/helpers";
import { StartupsSectionHeader } from "./startups-section-header";

// Giant-verb rows (design: startups/_light/Capabilities.tsx). Everything is CMS: "01 · Discover" gives the number + verb, then
// title, lede and the tag chips. Each row carries an anchor (#cap-discover …) that the hero staircase links to; the section
// itself is #capabilities (the staircase's fallback target).
export function StartupsCapabilities({ section }: { section: CapabilitiesSection }) {
  const rows = [...section.capabilities].sort((a, b) => a.order - b.order);
  if (!rows.length) return null;

  return (
    <section id="capabilities" className="tg-rule-top px-(--container-padding) py-10 sm:py-12 lg:py-[112px]">
      <StartupsSectionHeader eyebrow={section.eyebrow} title={section.title} lede={section.description} maxWidth="max-w-[860px]" />
      <div className="mt-7 lg:mt-14">
        {rows.map((c) => {
          const verb = capabilityVerb(c.stepLabel);
          const num = c.stepLabel.includes("·") ? c.stepLabel.split("·")[0].trim() : "";
          return (
            <article key={c.id} id={capabilityAnchor(c.stepLabel)} className="tg-st-cap">
              <div data-tg="fade" className="flex flex-col gap-2">
                {num ? <span className="tg-st-cap-n">{num}</span> : null}
                <h3 className="tg-st-verb">{verb}</h3>
              </div>
              <div data-tg="rise-sm" className="flex flex-col gap-4">
                <h4 className="m-0 text-[22px] font-semibold leading-[30px] text-primary">{c.title}</h4>
                <p className="tg-body m-0 text-secondary">{c.lede}</p>
                <ul className="tg-st-tags">
                  {c.bullets.map((b) => (
                    <li key={b.id}>{b.text}</li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

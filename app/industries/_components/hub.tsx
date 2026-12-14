import SectionHeader from "@/components/ui/SectionHeader";
import { sectionWrap, rv } from "./section-wrap";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Lifecycle hub (v2, Construction): hub-and-spoke diagram from `lg` (core card with the nodes placed on an ellipse, dashed spokes),
 * core card + numbered node list below. Eyebrow, title, core label/sub-label and node names are CMS. Pure CSS/SVG (no animation asset).
 * Design: industries/_light/Hub.tsx.
 */
export function Hub({ id, eyebrow, title, engineLabel, engineSubLabel, nodes, alt }: { id?: string; eyebrow?: string; title: string; engineLabel: string; engineSubLabel?: string; nodes: string[]; alt?: boolean }) {
  const n = nodes.length;
  // Ellipse positions in % of the container (start at the top, clockwise).
  const pos = nodes.map((_, i) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    return { x: 50 + 40 * Math.cos(a), y: 50 + 38 * Math.sin(a) };
  });
  return (
    <section id={id} className={sectionWrap(alt)}>
      <SectionHeader eyebrow={eyebrow} title={title} wide />

      <div data-tg="fade" className="tg-hub mt-8 hidden h-[560px] md:mt-12 lg:block xl:h-[620px]">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {pos.map((p, i) => (
            <line key={i} className="tg-hub-line" x1="50" y1="50" x2={p.x} y2={p.y} />
          ))}
        </svg>
        <div className="tg-core">
          <div>
            <p className="m-0 text-[20px] font-semibold leading-6">{engineLabel}</p>
            {engineSubLabel && <p className="m-0 mt-1 text-[14px] leading-5">{engineSubLabel}</p>}
          </div>
        </div>
        {nodes.map((name, i) => (
          <div key={`${name}-${i}`} className="tg-nw" style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%` }}>
            <span className="tg-hubnode" style={{ ["--i" as string]: i }}>
              <span className="tg-mono-label tg-grad-text">{pad(i + 1)}</span>
              {name}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-4 md:mt-12 lg:hidden">
        <div data-tg="rise" className="tg-core-card rounded-[24px] bg-brand-70 p-6 text-center text-on-brand">
          <p className="m-0 text-[20px] font-semibold leading-6">{engineLabel}</p>
          {engineSubLabel && <p className="m-0 mt-1 text-[14px] leading-5">{engineSubLabel}</p>}
        </div>
        <ul data-tg="fade" className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {nodes.map((name, i) => (
            <li key={`${name}-${i}`} className="tg-pain tg-rv" style={rv(i, 50)}>
              <span className="tg-mono-label tg-grad-text">{pad(i + 1)}</span>
              <span className="text-[17px] font-medium leading-6 text-primary">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Image from "next/image";
import type { ValuesSection } from "@/cms/types/our-story-types";

const pad = (n: number) => String(n).padStart(2, "0");

/** Values (v2): sticky intro left from lg, numbered hairline rows right. The CMS icon (when supplied) sits before each title. */
export function AboutUsValues({ section, alt }: { section: ValuesSection; alt?: boolean }) {
  return (
    <section id="values" className={`${alt ? "tg-band " : ""}px-(--container-padding) py-[32px] lg:py-[120px]`}>
      <div className="flex flex-col gap-7 lg:flex-row lg:gap-20">
        <div className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-28 lg:w-[400px] lg:shrink-0 lg:self-start">
          <p data-tg="rise-sm" className="tg-eyebrow tg-grad-text m-0">
            {section.eyebrow}
          </p>
          <h2 data-tg="rise" style={{ ["--tg-d" as string]: "80ms" }} className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
            {section.title}
          </h2>
        </div>
        <ul data-tg="fade" className="tg-rows m-0 min-w-0 flex-1 list-none border-t border-border p-0">
          {section.values.map((value, i) => (
            <li key={`${value.title}-${i}`} className="tg-rv" style={{ ["--tg-d" as string]: `${i * 60}ms` }}>
              <div className="tg-row tg-row-static">
                <span className="tg-mono-label tg-grad-text">{pad(i + 1)}</span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="flex items-center gap-3">
                    {value.icon && <Image className="tg-icon shrink-0" src={value.icon.url} alt="" width={22} height={22} aria-hidden="true" />}
                    <span className="text-[22px] font-semibold leading-[28px] text-primary sm:text-[26px] sm:leading-[32px]">{value.title}</span>
                  </span>
                  <span className="text-sm leading-6 text-secondary">{value.description}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

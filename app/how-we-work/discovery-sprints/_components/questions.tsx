import Image from "next/image";
import { Statement } from "@/components/ui/Statement";
import type { IntroSection } from "@/cms/types/discovery-sprints-types";

/**
 * Why start (v2 "principle" pattern; design: discovery-sprints/_light/Sections.tsx `Questions`): centred statement + lede, then the CMS questions as
 * hairline-topped columns with their CMS icons. Eyebrow, title, lede, intro label and questions are all CMS.
 */
export function DiscoverySprintsQuestions({ section }: { section: IntroSection }) {
  return (
    <Statement eyebrow={section.eyebrow} title={section.title} lede={section.subtitle || undefined} ruled tight>
      {section.chipsLabel && (
        <p data-tg="fade" className="tg-eyebrow m-0 mt-8 text-center text-muted md:mt-12">
          {section.chipsLabel}
        </p>
      )}
      <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
        {section.chips.map((c, i) => (
          <li key={c.id} data-tg="rise" style={{ ["--tg-d" as string]: `${300 + i * 70}ms` }} className="tg-req flex flex-col gap-3 pt-6">
            {c.icon && <Image src={c.icon.url} alt={c.icon.alternativeText} width={32} height={32} className="tg-cms-icon tg-cms-icon-accent h-8 w-8" unoptimized />}
            <p className="m-0 text-[24px] leading-[30px] font-semibold text-primary">{c.label}</p>
          </li>
        ))}
      </ul>
    </Statement>
  );
}

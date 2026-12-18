import SectionHeader from "@/components/ui/SectionHeader";
import type { NextStepsSection } from "@/cms/types/contact-types";

/** "What happens next": hairline numbered columns on a tinted band (v2 "Principle" columns). */
export default function NextSteps({ section }: { section: NextStepsSection }) {
  const grid =
    section.steps.length === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : section.steps.length === 2 ? "sm:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3";
  return (
    <section className="tg-band px-(--container-padding) py-[28px] lg:py-[88px]">
      <SectionHeader title={section.title} wide />
      <ul data-tg="fade" className={`m-0 mt-8 grid list-none gap-x-10 gap-y-7 p-0 md:mt-12 md:gap-y-10 ${grid}`}>
        {section.steps.map((s, i) => (
          <li key={s.order} className="tg-req tg-rv flex flex-col gap-3 pt-6" style={{ ["--tg-d" as string]: `${i * 80}ms` }}>
            <span className="tg-mono-label tg-grad-text">{s.stepLabel}</span>
            <p className="m-0 text-[22px] font-semibold leading-[28px] text-primary">{s.title}</p>
            {s.subtitle && <p className="m-0 text-[16px] leading-6 text-secondary">{s.subtitle}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

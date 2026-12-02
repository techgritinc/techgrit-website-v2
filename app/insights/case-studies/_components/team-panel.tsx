import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { TeamCompositionSection } from "@/cms/types/case-study-detail-types";

/** Team composition (v2): sticky card from 1140 listing each role and its headcount, with a button. */
export function TeamPanel({ section }: { section: TeamCompositionSection }) {
  return (
    <aside className="order-first lg:sticky lg:top-28 lg:order-none lg:w-[300px] lg:shrink-0 lg:self-start">
      <div data-tg="rise-sm" className="tg-panel flex flex-col gap-5 p-6">
        <p className="tg-eyebrow tg-grad-text relative z-[1] m-0">{section.title}</p>
        <ul className="relative z-[1] m-0 flex list-none flex-col gap-3 p-0">
          {section.members.map((member) => (
            <li key={member.order} className="flex items-center justify-between gap-4 border-b border-border pb-3 last:border-0 last:pb-0">
              <span className="text-sm leading-6 text-secondary">{member.role}</span>
              <span className="tg-grad-text text-[20px] font-semibold leading-6">{member.count}</span>
            </li>
          ))}
        </ul>
        <Button href={section.ctaLink} variant="primary" size="lg" gradient="v2" className="relative z-[1] justify-center !whitespace-normal !leading-6">
          {section.ctaLabel}
          <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
        </Button>
      </div>
    </aside>
  );
}

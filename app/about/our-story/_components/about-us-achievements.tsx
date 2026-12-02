import AnimatedStat from "@/components/ui/AnimatedStat";
import type { AchievementsSection } from "@/cms/types/our-story-types";

// "60+" → prefix "", 60, suffix "+". Whole numbers count up; years (4 digits) and decimals render as-is.
const SPLIT = /^(\D*)(\d+(?:\.\d+)?)(.*)$/;

function Metric({ value }: { value: string }) {
  const m = SPLIT.exec(value.trim());
  const countable = m && !m[2].includes(".") && !/^\d{4}$/.test(m[2]);
  return (
    <span className="tg-metric tg-grad-text">
      {countable ? (
        <>
          {m[1]}
          <AnimatedStat target={Number(m[2])} />
          {m[3]}
        </>
      ) : (
        value
      )}
    </span>
  );
}

/** Stats band (v2): count-up values in a hairline panel, directly under the hero. */
export function AboutUsAchievements({ section }: { section: AchievementsSection }) {
  const cols = section.stats.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3";
  return (
    <section className="px-(--container-padding) pb-[36px] pt-2 lg:pb-[96px]">
      <div data-tg="settle" className="tg-panel overflow-hidden p-0">
        <div className={`tg-stats relative z-[1] ${cols}`}>
          {section.stats.map((stat) => (
            <div key={stat.order} className="tg-stat flex flex-col gap-2">
              <Metric value={stat.value} />
              <span className="text-sm leading-6 text-secondary">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

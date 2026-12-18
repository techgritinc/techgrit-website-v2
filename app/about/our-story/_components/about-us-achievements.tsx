import StatsBand from "@/components/ui/StatsBand";
import type { AchievementsSection } from "@/cms/types/our-story-types";

/** Stats band (v2): count-up values in a hairline panel, directly under the hero. */
export function AboutUsAchievements({ section }: { section: AchievementsSection }) {
  return <StatsBand stats={section.stats.map((stat) => ({ value: stat.value, label: stat.label }))} />;
}

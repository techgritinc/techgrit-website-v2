import AnimatedStat from "@/components/ui/AnimatedStat";
import type { Stat } from "@/cms/types/careers-types";

// Whole-number values with an optional prefix/suffix ("50+", "$2M") count up; years and anything with decimals render as-is.
function StatValue({ value }: { value: string }) {
  const m = /^(\D*)(\d+)(\D*)$/.exec(value.trim());
  if (!m || /^\d{4}$/.test(m[2])) return <>{value}</>;
  return (
    <>
      {m[1]}
      <AnimatedStat target={Number(m[2])} />
      {m[3]}
    </>
  );
}

/** Stats (v2): compact row inside the hero: the CMS Statistics block, counting up. */
export function StatsStrip({ stats }: { stats: Stat[] }) {
  if (!stats.length) return null;
  return (
    <dl className="m-0 grid w-full max-w-[560px] grid-cols-2 gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-[repeat(4,minmax(min-content,1fr))]">
      {stats.map((s, i) => (
        <div key={`${s.label}-${i}`} className="flex min-w-0 flex-col gap-1">
          <dt className="tg-caption order-2 text-secondary">{s.label}</dt>
          <dd className="tg-grad-text m-0 w-fit whitespace-nowrap text-[30px] leading-9 font-semibold tracking-[-0.5px]">
            <StatValue value={s.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

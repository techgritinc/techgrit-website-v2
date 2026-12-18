import type { LeaderProfile } from "@/cms/types/leadership-types";
import { LeaderAvatar } from "./leader-avatar";

/** Hero visual: the CMS leaders as a roster panel (decorative, hidden from assistive tech). */
export function LeaderRoster({ profiles }: { profiles: LeaderProfile[] }) {
  if (!profiles.length) return null;
  return (
    <div aria-hidden="true" className="tg-panel flex flex-col gap-3 p-5 sm:p-7">
      <div className="relative z-[1] flex items-center gap-2 pb-2">
        <span className="tg-pdot" />
        <span className="tg-pdot" />
        <span className="tg-pdot" />
      </div>
      {profiles.slice(0, 5).map((p, i) => (
        <div key={p.order} data-tg="rise-sm" data-load style={{ ["--tg-d" as string]: `${520 + i * 70}ms` }} className="tg-prow relative z-[1]">
          <LeaderAvatar profile={p} size={40} className="!h-10 !w-10" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[17px] font-medium leading-6 text-primary">{p.name}</span>
            <span className="tg-caption block truncate text-muted">{p.role}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

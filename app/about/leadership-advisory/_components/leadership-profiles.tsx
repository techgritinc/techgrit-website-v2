import { LinkedInIcon } from "@/components/ui/icons";
import { LeaderAvatar } from "./leader-avatar";
import type { LeaderProfile } from "@/cms/types/leadership-types";

/** Leader rows (v2): large avatar + name/role + full bio, hairline separated. */
export function LeadershipProfiles({ profiles }: { profiles: LeaderProfile[] }) {
  if (!profiles.length) return null;
  return (
    <section className="px-(--container-padding) pb-[32px] pt-4 lg:pb-[120px]">
      <ul data-tg="fade" className="m-0 list-none border-t border-border p-0">
        {profiles.map((p, i) => (
          <li
            key={p.order}
            className="tg-rv grid grid-cols-1 gap-6 border-b border-border py-10 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-10 lg:grid-cols-[160px_minmax(0,320px)_minmax(0,1fr)] lg:gap-14 lg:py-14"
            style={{ ["--tg-d" as string]: `${i * 90}ms` }}
          >
            <LeaderAvatar profile={p} size={160} className="!h-[120px] !w-[120px] !text-[32px] lg:!h-[160px] lg:!w-[160px]" />
            <div className="flex min-w-0 flex-col gap-2 sm:justify-center">
              <h3 className="m-0 font-heading-calibri text-[28px] font-semibold leading-[34px] tracking-[-0.5px] text-primary">{p.name}</h3>
              <p className="tg-eyebrow tg-grad-text m-0">{p.role}</p>
              {p.linkedInUrl && (
                <a href={p.linkedInUrl} target="_blank" rel="noopener noreferrer" className="tg-btn-text mt-3 w-fit">
                  <LinkedInIcon width={16} height={16} />
                  <span>LinkedIn</span>
                  <span className="sr-only"> profile of {p.name} (opens in a new tab)</span>
                </a>
              )}
            </div>
            <p className="m-0 text-body-fluid leading-[1.55] text-secondary sm:col-span-2 lg:col-span-1 lg:self-center">{p.bio}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, ClockIcon, LocationIcon } from "@/components/ui/icons";
import type { OpenRole } from "@/cms/types/careers-types";

/** One role row (v2): numbered hairline row, the whole row links to the role. Meta icons are the CMS per-job icons. */
export function RoleCard({ role, index }: { role: OpenRole; index: number }) {
  return (
    <li>
      <Link href={role.ctaLink} className="tg-row">
        <span className="tg-mono-label tg-grad-text">{String(index + 1).padStart(2, "0")}</span>
        <span className="flex min-w-0 flex-col gap-1.5">
          <span className="tg-row-title text-[20px] leading-[26px] font-semibold text-primary sm:text-[22px]">{role.title}</span>
          <span className="tg-caption flex flex-wrap items-center gap-x-4 gap-y-1 text-secondary">
            <span className="capitalize">{role.department}</span>
            <span className="inline-flex items-center gap-1.5">
              {role.locationIcon ? (
                <Image className="tg-icon" src={role.locationIcon.url} alt="" width={14} height={14} />
              ) : (
                <LocationIcon width={14} height={14} />
              )}
              {role.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              {role.clockIcon ? (
                <Image className="tg-icon" src={role.clockIcon.url} alt="" width={14} height={14} />
              ) : (
                <ClockIcon width={14} height={14} />
              )}
              {role.type}
            </span>
          </span>
        </span>
        <ArrowUpRightIcon width={24} height={24} className="tg-row-arrow" />
        <span className="sr-only">{role.ctaLabel}</span>
      </Link>
    </li>
  );
}

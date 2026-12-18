import { ArrowRightIcon, BroadcastIcon } from "@/components/ui/icons";

export type AnnouncementBadge = { label: string; text: string; href: string };

// v2 announcement strip (design: components/layout/SiteAnnouncementStrip.tsx). The whole strip is one link,
// pinned flush under the fixed header bar; the in-flow spacer keeps its height in the page layout.
export default function SiteAnnouncementStrip({ badge }: { badge: AnnouncementBadge }) {
  return (
    <div role="region" aria-label="Announcement" className="h-announce bg-ink">
      <div className="tg-announce-fixed h-announce overflow-hidden bg-ink">
        <a
          href={badge.href || "#"}
          className="tg-announce-link flex h-announce items-center justify-center gap-3 bg-announce-tint px-4 py-2.5 text-primary no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-amber-light"
        >
          <span className="tg-announce-pill inline-flex flex-none items-center gap-1.5 whitespace-nowrap rounded-pill bg-live-pill py-[3px] pr-2.5 pl-2 text-xs leading-5 text-pure-white">
            <BroadcastIcon width={16} height={16} />
            {badge.label}
          </span>
          <span className="min-w-0 truncate text-sm leading-6">{badge.text}</span>
          <ArrowRightIcon width={16} height={16} strokeWidth={1.8} className="tg-announce-arrow flex-none text-amber-light transition-transform duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]" />
        </a>
      </div>
    </div>
  );
}

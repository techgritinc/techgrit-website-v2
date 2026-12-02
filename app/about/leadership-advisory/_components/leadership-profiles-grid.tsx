import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { LinkedInIcon } from "@/components/ui/icons";
import type { LeaderProfile } from "@/cms/types/leadership-types";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

/**
 * Author / team tiles (v2): optional shared header, then a bento of photo-or-initials, name, role, clamped bio and LinkedIn.
 * Used by Whitepapers (and Testimonials, which keeps importing it by this name).
 */
export function LeadershipProfilesGrid({
  title,
  subtitle,
  profiles,
  alt,
}: {
  title?: string;
  subtitle?: string;
  profiles: LeaderProfile[];
  /** Tinted band background (v2 alternating sections). */
  alt?: boolean;
}) {
  if (!profiles.length) return null;
  return (
    <section className={`${alt ? "tg-band " : ""}px-(--container-padding) py-[32px] lg:py-[120px]`}>
      {title && <SectionHeader title={title} lede={subtitle} wide />}
      <div data-tg="fade" className={`grid gap-5 md:grid-cols-2 xl:grid-cols-3 ${title ? "mt-12" : ""}`}>
        {profiles.map((p, i) => (
          <article key={p.order} className="tg-tile tg-tile-lift tg-rv flex flex-col gap-4 p-7" style={{ ["--tg-d" as string]: `${i * 70}ms` }}>
            <div className="flex items-center gap-4">
              {p.image ? (
                <Image src={p.image.url} alt={p.image.alternativeText || p.name} width={64} height={64} className="h-16 w-16 rounded-full object-cover" />
              ) : (
                <span className="tg-avatar !h-16 !w-16 !text-[18px]" aria-hidden="true">
                  {initials(p.name)}
                </span>
              )}
              <div className="min-w-0">
                <h3 className="m-0 font-heading-calibri tracking-[-0.02em] text-[20px] font-semibold leading-[26px] text-primary">{p.name}</h3>
                <p className="m-0 text-sm leading-6 text-muted">{p.role}</p>
              </div>
            </div>
            {p.bio && <p className="line-clamp-3 m-0 text-sm leading-6 text-secondary">{p.bio}</p>}
            {p.linkedInUrl && (
              <a href={p.linkedInUrl} target="_blank" rel="noopener noreferrer" className="tg-btn-text mt-auto w-fit">
                <LinkedInIcon width={16} height={16} />
                <span>LinkedIn</span>
                <span className="sr-only"> profile of {p.name} (opens in a new tab)</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

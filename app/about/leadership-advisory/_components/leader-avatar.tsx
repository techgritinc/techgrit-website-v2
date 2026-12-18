import Image from "next/image";
import type { LeaderProfile } from "@/cms/types/leadership-types";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

/** Leader photo (CMS) or, when none is uploaded, the gradient initials avatar. `size` is the pixel box of the photo; `className` sizes the initials badge too. */
export function LeaderAvatar({ profile, size, className = "" }: { profile: LeaderProfile; size: number; className?: string }) {
  if (profile.image) {
    return (
      <Image
        src={profile.image.url}
        alt={profile.image.alternativeText || profile.name}
        width={size}
        height={size}
        className={`shrink-0 rounded-full object-cover ${className}`}
      />
    );
  }
  return (
    <span className={`tg-avatar ${className}`} aria-hidden="true">
      {initials(profile.name)}
    </span>
  );
}

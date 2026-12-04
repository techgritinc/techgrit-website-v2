"use client";

import { useState } from "react";
import { parseYouTubeId } from "@/cms/utils/youtube";

/**
 * Session thumbnail (v2): the YouTube thumbnail of the recording link (max-res, falling back to the standard one when the
 * video has no max-res frame), else the CMS image for non-YouTube links, else nothing (the card shows its placeholder).
 */
export function SessionThumb({ link, fallback, zoom }: { link: string; fallback?: { url: string; alt: string } | null; zoom?: boolean }) {
  const id = parseYouTubeId(link);
  const [hq, setHq] = useState(false);
  const src = id ? `https://i.ytimg.com/vi/${id}/${hq ? "hqdefault" : "maxresdefault"}.jpg` : fallback?.url;
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full object-cover ${zoom ? "transition-transform duration-[400ms] ease-enter group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100" : ""}`}
      onLoad={(e) => {
        if (id && !hq && e.currentTarget.naturalWidth <= 120) setHq(true);
      }}
      onError={() => {
        if (id && !hq) setHq(true);
      }}
    />
  );
}

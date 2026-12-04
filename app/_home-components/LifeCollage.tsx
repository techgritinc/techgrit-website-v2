"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import AutoplayVideo from "@/components/ui/AutoplayVideo";
import YouTubePreview from "@/components/ui/YouTubePreview";
import { CloseIcon } from "@/components/ui/icons";
import { disableYouTubeCaptions, youTubePlayerSrc } from "@/cms/utils/youtube";
import type { CultureGalleryData, CultureGalleryImage } from "@/cms/api/home/culture-gallery";
import { HomeButton, HomeEyebrow, tgDelay } from "@/components/ui/home-ui";

// S11 · Life at TechGrit (design: app/_home-light/LifeGallery.tsx). Copy + two CMS buttons beside a
// three-tile collage: phones = snap carousel, 560–1279px = grid (large tile over two), 1280px+ =
// absolute collage. The video takes the large tile (the design's CMS order puts it first); clicking it
// opens the player with sound. Hover: tile lifts 4px, media scales.
const SLOTS = [
  { l: "0px", t: "0px", w: "50.4%", h: "440px" },
  { l: "52.9%", t: "0px", w: "47.1%", h: "210px" },
  { l: "52.9%", t: "230px", w: "47.1%", h: "210px" },
] as const;

export default function LifeCollage({ data }: { data: CultureGalleryData }) {
  const usable = data.images.filter((i) => i.src || i.youtubeId);
  const videos = usable.filter((i) => i.type === "video");
  const photos = usable.filter((i) => i.type !== "video");
  const tiles = [...videos.slice(0, 1), ...photos, ...videos.slice(1)].slice(0, SLOTS.length);
  const [open, setOpen] = useState<CultureGalleryImage | null>(null);
  const [modalVideoContainer, setModalVideoContainer] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!tiles.length) return null;

  return (
    <section className="flex flex-col gap-7 px-(--container-padding) py-10 sm:py-12 lg:py-[120px] xl:flex-row xl:items-center xl:gap-20">
      <div className="flex w-full flex-col items-start gap-5 xl:w-[440px] xl:shrink-0 xl:gap-6">
        {data.badgeLabel && <HomeEyebrow>{data.badgeLabel}</HomeEyebrow>}
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
          {data.title.replace(/\.$/, "")}
        </h2>
        <p data-tg="rise" style={tgDelay(160)} className="tg-body-l text-secondary">
          {data.subtitle}
        </p>
        <div data-tg="rise" style={tgDelay(240)} className="flex w-full flex-wrap gap-3 sm:w-auto sm:gap-4">
          {data.primaryBtn.label && <HomeButton href={data.primaryBtn.href} label={data.primaryBtn.label} />}
          {data.secondaryBtn.label && <HomeButton href={data.secondaryBtn.href} label={data.secondaryBtn.label.trim()} variant="ghost" />}
        </div>
      </div>

      <div
        data-tg="settle"
        className="tg-gallery scrollbar-none -mx-(--container-padding) flex w-auto min-w-0 snap-x snap-mandatory scroll-px-(--container-padding) gap-4 overflow-x-auto px-(--container-padding) pb-2 sm:mx-0 sm:grid sm:w-full sm:snap-none sm:grid-cols-2 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0 xl:relative xl:block xl:h-[440px] xl:flex-1"
      >
        {tiles.map((item, i) => {
          const slot = SLOTS[i];
          const isVideo = item.type === "video";
          const Tag = isVideo ? "button" : "div";
          return (
            <Tag
              key={item.id}
              {...(isVideo ? { type: "button" as const, onClick: () => setOpen(item), "aria-label": item.alt || "Play video" } : {})}
              className="tg-photo tg-slot text-left"
              style={{ "--l": slot.l, "--t": slot.t, "--w": slot.w, "--h": slot.h } as CSSProperties}
            >
              <span className="tg-photo-media block">
                {item.youtubeId ? (
                  <YouTubePreview id={item.youtubeId} thumbnailUrl={item.thumbnailUrl} showThumbnail />
                ) : isVideo && item.src ? (
                  <AutoplayVideo
                    src={item.src}
                    className="pointer-events-none absolute inset-0 size-full object-cover"
                    previewClassName="size-full"
                    portalTarget={open?.id === item.id ? modalVideoContainer : undefined}
                  />
                ) : item.src ? (
                  <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1280px) 30vw, (min-width: 560px) 50vw, 78vw" className="object-cover" />
                ) : null}
              </span>
              {item.alt && <span className="tg-photo-cap">{item.alt}</span>}
            </Tag>
          );
        })}
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Life at TechGrit video"
          className="fixed inset-0 z-modal flex items-center justify-center bg-pure-black/70 p-4 sm:p-10"
          onClick={() => setOpen(null)}
        >
          <div className="tg-modal-in relative w-full max-w-[960px]" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Close video"
              onClick={() => setOpen(null)}
              className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full bg-pure-white text-on-brand"
            >
              <CloseIcon width={20} height={20} />
            </button>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-pure-black">
              {open.youtubeId ? (
                <iframe
                  src={youTubePlayerSrc(open.youtubeId)}
                  onLoad={disableYouTubeCaptions}
                  title={open.alt || "Life at TechGrit video"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 size-full border-0"
                />
              ) : (
                <div ref={setModalVideoContainer} className="size-full" />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

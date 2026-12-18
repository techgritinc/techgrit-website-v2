"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import MediaSlot from "@/components/ui/MediaSlot";
import AutoplayVideo from "@/components/ui/AutoplayVideo";
import YouTubePreview from "@/components/ui/YouTubePreview";
import { disableYouTubeCaptions, youTubePlayerSrc } from "@/cms/utils/youtube";
import { CloseIcon, PlayIcon } from "@/components/ui/icons";
import PageHero from "@/components/ui/PageHero";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { StatsStrip } from "./StatsStrip";
import type { CareersHeroContent, CollageImage, Stat } from "@/cms/types/careers-types";

const COLLAGE_SPAN_CLASSES: Record<CollageImage["span"], string> = {
  tall: "row-span-2",
  default: "",
  wide: "col-span-2",
};

/** Hero visual (v2): the CMS collage (tall / default / default / wide) inside the standard panel frame.
 *  Video tiles keep production's behaviour: YouTube links preview on hover, every video opens a lightbox with sound. */
function HeroCollage({ images }: { images: CollageImage[] }) {
  const [previewImage, setPreviewImage] = useState<CollageImage | null>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [modalVideoContainer, setModalVideoContainer] = useState<HTMLDivElement | null>(null);

  function openPreview(image: CollageImage, index: number) {
    setPreviewImage(image);
    setPreviewIndex(index);
  }

  function closePreview() {
    setPreviewImage(null);
    setPreviewIndex(null);
  }

  useEffect(() => {
    if (!previewImage) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closePreview();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [previewImage]);

  if (!images.length) return null;

  return (
    <div className="tg-panel p-3 sm:p-4">
      <div className="relative z-[1] grid auto-rows-[130px] grid-cols-2 gap-3 sm:auto-rows-[170px] sm:gap-4 xl:auto-rows-[160px]">
        {images.map((image, index) => {
          const isVideo = image.type === "video";
          // YouTube tiles show a thumbnail and play only on hover, with the play button hidden.
          const hideOnHover = image.youtubeId ? "group-hover:opacity-0" : "";
          return (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={isVideo ? () => openPreview(image, index) : undefined}
              onKeyDown={
                isVideo
                  ? (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openPreview(image, index);
                      }
                    }
                  : undefined
              }
              role={isVideo ? "button" : undefined}
              tabIndex={isVideo ? 0 : undefined}
              aria-label={isVideo ? `Play ${image.alt || "video"} with sound` : undefined}
              className={["group relative overflow-hidden rounded-2xl bg-glass", COLLAGE_SPAN_CLASSES[image.span], isVideo ? "cursor-pointer" : ""]
                .filter(Boolean)
                .join(" ")}
            >
              {isVideo ? (
                <>
                  {image.youtubeId ? (
                    <YouTubePreview
                      id={image.youtubeId}
                      playing={hoveredIndex === index}
                      thumbnailUrl={image.thumbnailUrl}
                      showThumbnail
                      thumbnailClassName={image.span === "wide" ? "object-[50%_25%]" : ""}
                    />
                  ) : (
                    <AutoplayVideo
                      src={image.src}
                      className={`absolute inset-0 h-full w-full object-cover ${image.span === "wide" ? "object-[50%_25%]" : ""}`}
                      previewClassName="h-full w-full"
                      portalTarget={previewIndex === index ? modalVideoContainer : undefined}
                    />
                  )}
                  <div aria-hidden="true" className={`absolute inset-0 bg-black/15 transition-all duration-200 hover:bg-black/30 ${hideOnHover}`} />
                  <div aria-hidden="true" className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${hideOnHover}`}>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(255,255,255,0.95)] shadow-[0_10px_24px_rgba(0,0,0,0.4)]">
                      <PlayIcon className="text-orange" width={18} height={18} />
                    </div>
                  </div>
                </>
              ) : (
                // The wide tile is much shorter than the source photo, so object-cover only shows a
                // slice; anchoring at 25% keeps headroom above faces.
                <MediaSlot
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={index < 2}
                  sizes="(min-width: 1280px) 260px, 50vw"
                  className={image.span === "wide" ? "object-[50%_25%]" : undefined}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Portaled to <body>: inside the hero panel (its own stacking layer) the lightbox would sit under the fixed header and announcement strip. */}
      {previewImage &&
        createPortal(
        <div
          onClick={closePreview}
          role="dialog"
          aria-modal="true"
          aria-label={`${previewImage.alt || "Video"} preview`}
          // Backdrop is dark in both themes (--color-modal-backdrop), so pin the dark theme for the close button.
          data-theme="dark"
          className="fixed inset-0 z-[var(--z-lightbox)] flex items-center justify-center bg-modal-backdrop p-6 backdrop-blur-md"
        >
          <div onClick={(event) => event.stopPropagation()} className="relative w-full max-w-[900px]">
            <button
              type="button"
              onClick={closePreview}
              aria-label="Close"
              className="absolute -top-12 right-0 flex h-10.5 w-10.5 items-center justify-center rounded-full border border-border-22 bg-glass-10 text-white outline-none"
            >
              <CloseIcon />
            </button>
            {previewImage.youtubeId ? (
              <div className="relative aspect-video overflow-hidden rounded-xl bg-ink">
                <iframe
                  src={youTubePlayerSrc(previewImage.youtubeId)}
                  onLoad={disableYouTubeCaptions}
                  title={`${previewImage.alt || "Life at TechGrit"} video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            ) : (
              <div ref={setModalVideoContainer} className="relative aspect-video overflow-hidden rounded-xl bg-ink" />
            )}
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}

type Action = { label: string; href: string };

/** Hero actions (v2): one primary button + an optional secondary text link (rendered only when the CMS supplies a label). */
function HeroActions({ primary, secondary }: { primary: Action; secondary?: Action }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <Button href={primary.href} variant="primary" size="hero" gradient="v2" className="!leading-6 justify-center">
        {primary.label}
        <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
      </Button>
      {secondary && secondary.label && (
        <Link href={secondary.href} className="tg-btn-text">
          <span>{secondary.label}</span>
          <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
        </Link>
      )}
    </div>
  );
}


/** Careers hero (v2): shared PageHero with the collage as the aside; actions + stats under the lede. */
export function CareersHero({ content, stats }: { content: CareersHeroContent; stats: Stat[] }) {
  return (
    <PageHero fit eyebrow={content.eyebrow} title={content.heading} highlight={content.headingHighlight} lede={content.lead} aside={<HeroCollage images={content.images} />}>
      <div className="flex flex-col gap-6 md:gap-8">
        <HeroActions primary={content.primaryCta} secondary={content.secondaryCta} />
        <StatsStrip stats={stats} />
      </div>
    </PageHero>
  );
}

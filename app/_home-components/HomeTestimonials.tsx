"use client";

import { useEffect, useRef, useState } from "react";
import AutoplayVideo from "@/components/ui/AutoplayVideo";
import YouTubePreview from "@/components/ui/YouTubePreview";
import { CarouselArrowLeftIcon, ArrowRightIcon, CloseIcon, PlayIcon, QuoteIcon } from "@/components/ui/icons";
import { disableYouTubeCaptions, youTubePlayerSrc } from "@/cms/utils/youtube";
import type { ReviewsData } from "@/cms/api/home/reviews";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";

// S7 · Testimonials (design: app/_home-light/Testimonials.tsx). Carousel with drag/swipe and prev/next
// buttons; a video card previews on hover and opens a player (Esc / backdrop closes). Video playback
// keeps production's mechanism: YouTube links (thumbnail -> hover preview -> iframe player) and
// uploaded files via AutoplayVideo, which hands its playing <video> to the player without restarting.
// The shared TestimonialsSection (Insights pages) is untouched.
export default function HomeTestimonials({ data }: { data: ReviewsData }) {
  const items = data.testimonials;
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [modalVideoContainer, setModalVideoContainer] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenIndex(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex]);

  if (!items.length) return null;
  const by = (dir: 1 | -1) => scroller.current?.scrollBy({ left: dir * 444, behavior: "smooth" });
  const current = openIndex !== null ? items[openIndex] : null;

  return (
    <section className="flex flex-col gap-6 px-(--container-padding) py-10 sm:py-12 lg:gap-12 lg:py-[120px]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-20">
        <div className="flex flex-1 flex-col gap-5">
          {data.badgeLabel && <HomeEyebrow>{data.badgeLabel}</HomeEyebrow>}
          <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
            {data.title}
          </h2>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-4 lg:gap-10">
          {data.metrics.map((s, i) => {
            const n = Number(s.value);
            return (
              <div key={s.id} data-tg="rise-sm" style={tgDelay(i * 100)} className="flex flex-col gap-1 whitespace-nowrap">
                <p className="tg-home-stat tg-grad-text" {...(Number.isFinite(n) ? { "data-count": n, "data-count-suffix": s.suffix ?? "" } : {})}>
                  {s.value}
                  {s.suffix}
                </p>
                <p className="tg-caption text-muted">{s.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div
        ref={scroller}
        data-tg="rise"
        data-drag={dragging}
        className="tg-scroller -mr-(--container-padding)"
        onPointerDown={(e) => {
          const el = scroller.current!;
          drag.current = { down: true, x: e.clientX, left: el.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.down) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 5) {
            d.moved = true;
            setDragging(true);
          }
          if (d.moved) scroller.current!.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => {
          drag.current.down = false;
          setTimeout(() => setDragging(false), 0);
        }}
        onPointerLeave={() => {
          drag.current.down = false;
          setDragging(false);
        }}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
      >
        {items.map((t, index) =>
          t.type === "video" ? (
            <button
              key={t.id}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Play video testimonial from ${t.name}`}
              onMouseEnter={() => setHovered(t.id)}
              onMouseLeave={() => setHovered((h) => (h === t.id ? null : h))}
              onFocus={() => setHovered(t.id)}
              onBlur={() => setHovered((h) => (h === t.id ? null : h))}
              className="tg-video-card relative h-[400px] w-[min(420px,82vw)] shrink-0 overflow-hidden rounded-[24px] border border-border-14 text-left sm:h-[440px] sm:rounded-28"
            >
              {t.youtubeId ? (
                <YouTubePreview id={t.youtubeId} playing={hovered === t.id} thumbnailUrl={t.thumbnailUrl} showThumbnail />
              ) : t.videoUrl ? (
                <AutoplayVideo
                  src={t.videoUrl}
                  className="pointer-events-none absolute inset-0 size-full object-cover"
                  previewClassName="size-full"
                  portalTarget={openIndex === index ? modalVideoContainer : undefined}
                />
              ) : null}
              <span className="tg-video-scrim pointer-events-none absolute inset-0" />
              {t.videoDuration && (
                <span className="absolute left-[23px] top-[23px] rounded-lg bg-pure-white/70 px-[10px] py-1 text-xs leading-5 text-on-brand">
                  Video · {t.videoDuration}
                </span>
              )}
              <span className="pointer-events-none absolute bottom-[23px] left-[23px] right-[23px] flex flex-col items-start gap-3">
                <span
                  className={`tg-play flex size-[60px] items-center justify-center rounded-full bg-brand-83 text-primary ${hovered === t.id ? "opacity-0" : ""}`}
                >
                  <PlayIcon width={24} height={24} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
                </span>
                <span className="tg-h3 text-pure-white">“{t.quote}”</span>
                <span className="tg-video-byline text-sm leading-6">{[t.name, t.role].filter(Boolean).join(" · ")}</span>
              </span>
            </button>
          ) : (
            <figure
              key={t.id}
              className="tg-lift-card flex h-[400px] w-[min(400px,82vw)] shrink-0 flex-col justify-between rounded-[24px] border border-border bg-raised p-6 sm:h-[440px] sm:rounded-28 sm:p-8"
            >
              <div className="flex flex-col gap-4">
                <QuoteIcon width={32} height={32} fill="url(#tg-grad-deep)" />
                <blockquote className="tg-h4">“{t.quote}”</blockquote>
              </div>
              <figcaption className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-overlay-orange text-xs font-semibold text-amber-light">{t.initials}</span>
                <span className="flex flex-col gap-[2px]">
                  <span className="tg-h5">{t.name}</span>
                  <span className="tg-caption text-muted">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ),
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous stories"
          onClick={() => by(-1)}
          className="tg-icon-btn flex size-11 items-center justify-center rounded-full border border-border-ghost text-primary hover:border-orange hover:bg-glass"
        >
          <CarouselArrowLeftIcon width={20} height={20} strokeWidth={1.6} />
        </button>
        <button
          type="button"
          aria-label="Next stories"
          onClick={() => by(1)}
          className="tg-icon-btn flex size-11 items-center justify-center rounded-full border border-border-ghost text-primary hover:border-orange hover:bg-glass"
        >
          <ArrowRightIcon width={20} height={20} strokeWidth={1.6} />
        </button>
        <p className="tg-caption text-muted">Drag to explore more stories</p>
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Video testimonial"
          className="fixed inset-0 z-modal flex items-center justify-center bg-pure-black/70 p-4 sm:p-10"
          onClick={() => setOpenIndex(null)}
        >
          <div className="tg-modal-in relative w-full max-w-[960px]" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Close video"
              onClick={() => setOpenIndex(null)}
              className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full bg-pure-white text-on-brand"
            >
              <CloseIcon width={20} height={20} />
            </button>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-pure-black">
              {current.youtubeId ? (
                <iframe
                  src={youTubePlayerSrc(current.youtubeId)}
                  onLoad={disableYouTubeCaptions}
                  title={`${current.name} testimonial video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 size-full border-0"
                />
              ) : current.videoUrl ? (
                <div ref={setModalVideoContainer} className="size-full" />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

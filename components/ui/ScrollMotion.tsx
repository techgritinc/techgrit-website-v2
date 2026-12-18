"use client";

import { useLayoutEffect } from "react";

// One entrance-motion system for the v2 light pages (design: HomeMotion; Figma "Motion spec").
// - trigger: IntersectionObserver · threshold 0.15 · once (never re-animates on scroll up)
// - above-the-fold elements carry `data-load` and animate on page load instead of on scroll
// - content is visible on the server; the hidden pre-enter state only exists once `.tg-js` is on
//   the `.tg-motion` root (inline script in MotionShell, confirmed here), so nothing stays
//   invisible if JS fails
// - only transform/opacity are animated; prefers-reduced-motion is handled in globals.css
export default function ScrollMotion() {
  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>(".tg-motion");
    if (!root) return;
    (window as unknown as { __tgReady?: boolean }).__tgReady = true;
    root.classList.add("tg-js");

    const show = (el: Element) => el.setAttribute("data-in", "");
    const loadItems = root.querySelectorAll<HTMLElement>("[data-tg][data-load]");
    const scrollItems = root.querySelectorAll<HTMLElement>("[data-tg]:not([data-load])");

    // Above the fold: start the load sequence after first paint.
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => loadItems.forEach(show)));

    if (!("IntersectionObserver" in window)) {
      scrollItems.forEach(show);
      return () => cancelAnimationFrame(raf);
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          // An element taller than ~6.7 viewports can never reach 15% visible (long articles), so a 15%-of-viewport slice also counts (hence the fine-grained thresholds: a tall element only re-fires on ratio steps).
          const vh = entry.rootBounds?.height ?? window.innerHeight;
          if (entry.intersectionRatio < 0.15 && entry.intersectionRect.height < vh * 0.15) return;
          show(entry.target);
          io.unobserve(entry.target);
        });
      },
      { threshold: Array.from({ length: 101 }, (_, i) => i / 100) },
    );
    scrollItems.forEach((el) => io.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return null;
}

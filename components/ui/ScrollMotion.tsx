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
          show(entry.target);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );
    scrollItems.forEach((el) => io.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return null;
}

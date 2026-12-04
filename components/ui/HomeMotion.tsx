"use client";

import { useEffect } from "react";

// One motion system for the homepage (ported from the design's app/_home-light/HomeMotion.tsx).
// - Scroll reveals: IntersectionObserver, threshold 0.15, once.
// - Above-the-fold elements carry `data-load` and animate on page load instead of on scroll.
// - Content is rendered visible on the server; the hidden pre-enter state only exists while the
//   `tg-js` class is on `.tg-home` (added by the inline script in page.tsx, confirmed here).
// - Numbers (`data-count`) count up once from 0 when >= 50% visible; the real number is in the
//   DOM from the start, so screen readers get the final value.
// - prefers-reduced-motion: no movement, 150ms fades, counters show final values.

const easeEnter = (t: number) => 1 - Math.pow(1 - t, 5);

type CountEl = HTMLElement & { __tgCounted?: boolean };

function runCount(el: CountEl, reduce: boolean) {
  if (el.__tgCounted) return;
  el.__tgCounted = true;
  const target = parseFloat(el.dataset.count ?? "");
  if (Number.isNaN(target) || reduce) return;
  const suffix = el.dataset.countSuffix ?? "";
  const fmt = (n: number) => `${n.toFixed(0)}${suffix}`;
  el.textContent = fmt(0);
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(Math.max((now - start) / 900, 0), 1);
    el.textContent = fmt(target * easeEnter(t));
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = fmt(target);
  };
  requestAnimationFrame(tick);
}

export default function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".tg-home");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    (window as unknown as { __tgReady?: boolean }).__tgReady = true;
    root.classList.add("tg-js");

    const show = (el: Element) => el.setAttribute("data-in", "");
    const loadItems = root.querySelectorAll<HTMLElement>("[data-tg][data-load]");
    const scrollItems = root.querySelectorAll<HTMLElement>("[data-tg]:not([data-load])");
    const counters = root.querySelectorAll<CountEl>("[data-count]");

    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        loadItems.forEach(show);
        counters.forEach((c) => {
          if (c.closest("[data-load]")) runCount(c, reduce);
        });
      }),
    );

    if (!("IntersectionObserver" in window)) {
      scrollItems.forEach(show);
      return () => cancelAnimationFrame(raf);
    }

    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          show(entry.target);
          revealIO.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );
    scrollItems.forEach((el) => revealIO.observe(el));

    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCount(entry.target as CountEl, reduce);
          countIO.unobserve(entry.target);
        });
      },
      { threshold: 0.5 },
    );
    counters.forEach((c) => {
      if (!c.closest("[data-load]")) countIO.observe(c);
    });

    return () => {
      cancelAnimationFrame(raf);
      revealIO.disconnect();
      countIO.disconnect();
    };
  }, []);

  return null;
}

"use client";

import { useEffect, useRef } from "react";
import type { KekaEmbedConfig } from "./keka";

/**
 * DOM ids shared by the careers KekaJobsEmbed component, the Keka block in app/globals.css and Keka's own script.
 * Internal wiring, not config: if you rename one, update the selectors in the globals.css Keka block too.
 */
export const KEKA_CONTAINER_ID = "khembedjobs"; // where Keka renders (passed to it as `targetContainer`)
export const KEKA_FILTERS_SLOT_ID = "khfilterslot"; // our left-column slot the filter panel is moved into
const KEKA_FILTERS_ID = "kh-embed-jobs-filters"; // Keka's filter panel (id set by Keka's script)

/**
 * Loads Keka's job widget into `containerRef` and moves its filter panel into `filtersSlotRef`
 * (v2 layout: heading + filters on the left, roles on the right).
 */
export function useKekaEmbed(config: KekaEmbedConfig) {
  const containerRef = useRef<HTMLDivElement>(null);
  const filtersSlotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const slot = filtersSlotRef.current;
    // Strict Mode (dev) runs effects twice on the same DOM node, and a <script> already inserted still executes
    // even if removed, so guard on the node rather than cleaning up. A real remount gets a fresh node.
    if (!container || !slot || container.dataset.kekaLoaded) return;
    container.dataset.kekaLoaded = "true";

    // Keka builds its filter panel inside its own container; move it into our left column as soon as it appears.
    // Keka looks its filter inputs up document-wide (by id/name), so filtering keeps working after the move.
    const observer = new MutationObserver(() => {
      const filters = container.querySelector(`#${KEKA_FILTERS_ID}`);
      if (filters) {
        slot.appendChild(filters);
        observer.disconnect();
      }
    });
    observer.observe(container, { childList: true, subtree: true });

    window.khConfig = { identifier: config.embedId, domain: config.careersUrl, targetContainer: `#${KEKA_CONTAINER_ID}` };

    // Keka's script is an IIFE that renders once when it executes, so inject a fresh copy on every mount
    // (cache-busted); otherwise client-side navigation back to /careers would leave the container empty.
    const script = document.createElement("script");
    script.src = `${config.careersUrl}api/embedjobs/js/${config.embedId}?t=${Date.now()}`;
    script.defer = true;
    document.body.appendChild(script);
  }, [config.careersUrl, config.embedId]);

  return { containerRef, filtersSlotRef };
}

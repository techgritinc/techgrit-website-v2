"use client";

import type { KekaEmbedConfig } from "@/lib/keka";
import type { OpenRolesContent } from "@/cms/types/careers-types";
import { KEKA_CONTAINER_ID, KEKA_FILTERS_SLOT_ID, useKekaEmbed } from "@/lib/use-keka-embed";

/**
 * Open roles (v2), powered by Keka Hire: HR posts jobs in Keka and they appear here without a deploy.
 * Same section shell as the v2 open-roles layout — CMS heading/subtitle with Keka's filters (moved in by
 * useKekaEmbed) on the left, Keka's job list on the right. Keka's markup is re-skinned by the "KEKA HIRE JOB WIDGET" block in app/globals.css.
 */
export function KekaJobsEmbed({ content, config }: { content: OpenRolesContent; config: KekaEmbedConfig }) {
  const { containerRef, filtersSlotRef } = useKekaEmbed(config);

  return (
    <section id="roles" className="tg-band px-(--container-padding) py-[32px] lg:py-[96px]">
      <div className="flex flex-col gap-6 xl:flex-row xl:gap-14">
        <div className="flex min-w-0 flex-col gap-5 xl:sticky xl:top-28 xl:w-[400px] xl:shrink-0 xl:self-start">
          <h2 className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">{content.heading}</h2>
          {content.subtitle && <p className="m-0 text-body-fluid leading-[1.55] text-secondary">{content.subtitle}</p>}
          <div id={KEKA_FILTERS_SLOT_ID} ref={filtersSlotRef} className="mt-2" />
        </div>

        <div className="min-w-0 flex-1">
          <div id={KEKA_CONTAINER_ID} ref={containerRef} />
        </div>
      </div>
    </section>
  );
}

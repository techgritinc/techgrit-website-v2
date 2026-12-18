"use client";

import { useMemo, useState } from "react";
import { RoleFilters } from "./role-filters";
import { RoleCard } from "./role-card";
import type { DepartmentFilter, OpenRole, OpenRolesContent } from "@/cms/types/careers-types";

/** Open roles (v2): intro + filter chips left (sticky from xl), hairline role rows right, on a tinted band. */
export function OpenRolesSection({
  content,
  filters,
  roles,
}: {
  content: OpenRolesContent;
  filters: DepartmentFilter[];
  roles: OpenRole[];
}) {
  const [activeFilter, setActiveFilter] = useState<string>(filters.find((f) => f.isDefault)?.value ?? filters[0]?.value ?? "all");
  const visibleRoles = useMemo(
    () => (activeFilter === "all" ? roles : roles.filter((role) => role.department === activeFilter)),
    [activeFilter, roles],
  );

  return (
    <section id="roles" className="tg-band px-(--container-padding) py-[32px] lg:py-[96px]">
      <div className="flex flex-col gap-6 xl:flex-row xl:gap-14">
        <div className="flex min-w-0 flex-col gap-5 xl:sticky xl:top-28 xl:w-[400px] xl:shrink-0 xl:self-start">
          <h2 data-tg="rise" className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
            {content.heading}
          </h2>
          {content.subtitle && (
            <p data-tg="rise" style={{ ["--tg-d" as string]: "100ms" }} className="m-0 text-body-fluid leading-[1.55] text-secondary">
              {content.subtitle}
            </p>
          )}
          {filters.length > 1 && (
            <div data-tg="fade" className="mt-2 flex flex-col gap-3">
              <p className="tg-mono-label m-0 text-muted">{content.filterLabel}</p>
              <RoleFilters filters={filters} activeFilter={activeFilter} onSelect={setActiveFilter} />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <ul data-tg="fade" className="tg-rows m-0 list-none border-t border-border p-0">
            {visibleRoles.map((role, index) => (
              <RoleCard key={role.slug} role={role} index={index} />
            ))}
          </ul>
          {visibleRoles.length === 0 && <p className="m-0 py-10 text-body-fluid leading-[1.55] text-secondary">No roles match this filter right now.</p>}
        </div>
      </div>
    </section>
  );
}

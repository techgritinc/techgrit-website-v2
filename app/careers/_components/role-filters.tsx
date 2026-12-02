import type { DepartmentFilter } from "@/cms/types/careers-types";

/** Department filter chips (v2). */
export function RoleFilters({
  filters,
  activeFilter,
  onSelect,
}: {
  filters: DepartmentFilter[];
  activeFilter: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div role="group" aria-label="Filter roles by department" className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <button key={filter.value} type="button" className="tg-chip" aria-pressed={filter.value === activeFilter} onClick={() => onSelect(filter.value)}>
          {filter.label}
        </button>
      ))}
    </div>
  );
}

"use client";

import type { Department } from "@/lib/types";

interface DepartmentFilterProps {
  departments: Department[];
  selectedDepartmentId: string | null;
  onSelect: (departmentId: string | null) => void;
}

export default function DepartmentFilter({
  departments,
  selectedDepartmentId,
  onSelect,
}: DepartmentFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by department">
      <button
        type="button"
        onClick={() => onSelect(null)}
        aria-pressed={selectedDepartmentId === null}
        className={`rounded-sm px-3 py-1.5 text-sm font-medium transition ${
          selectedDepartmentId === null
            ? "bg-ink text-white"
            : "bg-white text-ink-soft border border-line hover:text-ink"
        }`}
      >
        All departments
      </button>
      {departments.map((dept) => {
        const isActive = selectedDepartmentId === dept.id;
        return (
          <button
            key={dept.id}
            type="button"
            onClick={() => onSelect(isActive ? null : dept.id)}
            aria-pressed={isActive}
            className={`flex items-center gap-2 rounded-sm border px-3 py-1.5 text-sm font-medium transition ${
              isActive ? "border-transparent text-white" : "border-line bg-white text-ink-soft hover:text-ink"
            }`}
            style={isActive ? { backgroundColor: dept.color } : undefined}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: isActive ? "white" : dept.color }}
              aria-hidden="true"
            />
            {dept.shortName}
          </button>
        );
      })}
    </div>
  );
}

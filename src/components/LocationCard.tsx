"use client";

import type { Location } from "@/lib/types";
import { departments, services } from "@/lib/data";
import StatusBadge from "./StatusBadge";

interface LocationCardProps {
  location: Location;
  isActive: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}

export default function LocationCard({ location, isActive, onHover, onSelect }: LocationCardProps) {
  const locDepartments = departments.filter((d) => location.departmentIds.includes(d.id));
  const locServices = services.filter((s) => location.serviceIds.includes(s.id));
  const primaryColor = locDepartments[0]?.color ?? "#1D4E5F";

  return (
    <button
      type="button"
      onMouseEnter={() => onHover(location.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(location.id)}
      onClick={() => onSelect(location.id)}
      className={`w-full rounded-lg border bg-white p-4 text-left transition ${
        isActive ? "border-primary shadow-md" : "border-line hover:border-primary/40"
      }`}
      style={{ borderLeftWidth: 4, borderLeftColor: primaryColor }}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-base font-bold leading-snug text-ink">{location.name}</h3>
        <StatusBadge hours={location.hours} />
      </div>

      <p className="mt-1 text-sm text-ink-soft">
        {location.address.line1}
        {location.address.line2 ? `, ${location.address.line2}` : ""}, {location.address.city},{" "}
        {location.address.state} {location.address.zip}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {locDepartments.map((dept) => (
          <span
            key={dept.id}
            className="rounded-sm px-2 py-0.5 text-xs font-medium text-white"
            style={{ backgroundColor: dept.color }}
          >
            {dept.shortName}
          </span>
        ))}
      </div>

      <div className="mt-2 flex flex-wrap gap-1.5">
        {locServices.map((service) => (
          <span
            key={service.id}
            className="rounded-sm border border-line bg-paper px-2 py-0.5 text-xs text-ink-soft"
          >
            {service.name}
          </span>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-soft">
        <a
          href={`tel:${location.phone.replace(/[^\d+]/g, "")}`}
          onClick={(e) => e.stopPropagation()}
          className="hover:text-primary hover:underline"
        >
          {location.phone}
        </a>
        {location.website && (
          <a
            href={location.website}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="hover:text-primary hover:underline"
          >
            Website ↗
          </a>
        )}
      </div>

      {location.notes && <p className="mt-2 text-xs italic text-ink-soft">{location.notes}</p>}
    </button>
  );
}

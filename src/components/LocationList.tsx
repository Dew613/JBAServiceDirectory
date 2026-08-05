"use client";

import type { Location } from "@/lib/types";
import LocationCard from "./LocationCard";
import EmptyState from "./EmptyState";

interface LocationListProps {
  locations: Location[];
  activeLocationId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}

export default function LocationList({ locations, activeLocationId, onHover, onSelect }: LocationListProps) {
  if (locations.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="flex flex-col gap-3" role="list" aria-label="Matching locations">
      <p className="text-sm text-ink-soft">
        {locations.length} location{locations.length === 1 ? "" : "s"} found
      </p>
      {locations.map((location) => (
        <div role="listitem" key={location.id}>
          <LocationCard
            location={location}
            isActive={activeLocationId === location.id}
            onHover={onHover}
            onSelect={onSelect}
          />
        </div>
      ))}
    </div>
  );
}

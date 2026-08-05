"use client";

import type { Location } from "@/lib/types";
import LocationList from "./LocationList";
import MapView from "./MapView";

interface ResultsViewProps {
  locations: Location[];
  activeLocationId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}

export default function ResultsView({ locations, activeLocationId, onHover, onSelect }: ResultsViewProps) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(320px,420px)_1fr]">
      <div className="max-h-[70vh] overflow-y-auto pr-1 lg:max-h-[calc(100vh-320px)]">
        <LocationList
          locations={locations}
          activeLocationId={activeLocationId}
          onHover={onHover}
          onSelect={onSelect}
        />
      </div>
      <div className="h-[50vh] lg:h-auto lg:min-h-[calc(100vh-320px)]">
        <MapView
          locations={locations}
          activeLocationId={activeLocationId}
          onHover={onHover}
          onSelect={onSelect}
        />
      </div>
    </div>
  );
}

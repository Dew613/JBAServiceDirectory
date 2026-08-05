"use client";

import dynamic from "next/dynamic";
import type { Location } from "@/lib/types";

interface MapViewProps {
  locations: Location[];
  activeLocationId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}

// leaflet touches window on import — keep it out of the server bundle
const MapInner = dynamic(() => import("./MapInner"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-lg border border-line bg-white">
      <p className="text-sm text-ink-soft">Loading map…</p>
    </div>
  ),
});

export default function MapView(props: MapViewProps) {
  return (
    <div className="h-full w-full overflow-hidden rounded-lg border border-line">
      <MapInner {...props} />
    </div>
  );
}

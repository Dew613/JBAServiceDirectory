"use client";

import { useEffect, useMemo, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import type { Location } from "@/lib/types";
import { departments } from "@/lib/data";
import StatusBadge from "./StatusBadge";

interface MapInnerProps {
  locations: Location[];
  activeLocationId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}

const DEFAULT_CENTER: [number, number] = [40.73, -73.94]; // NYC-ish default
const DEFAULT_ZOOM = 11;

function pinIcon(color: string, isActive: boolean) {
  return L.divIcon({
    className: "",
    html: `<div class="directory-pin${isActive ? " is-active" : ""}" style="background:${color};width:${
      isActive ? 30 : 24
    }px;height:${isActive ? 30 : 24}px;"><div class="directory-pin-inner"></div></div>`,
    iconSize: [isActive ? 30 : 24, isActive ? 30 : 24],
    iconAnchor: [isActive ? 15 : 12, isActive ? 30 : 24],
    popupAnchor: [0, -24],
  });
}

function FitBounds({ locations }: { locations: Location[] }) {
  const map = useMap();

  useEffect(() => {
    if (locations.length === 0) return;
    if (locations.length === 1) {
      map.setView([locations[0].coordinates.lat, locations[0].coordinates.lng], 14, {
        animate: true,
      });
      return;
    }
    const bounds = L.latLngBounds(
      locations.map((loc) => [loc.coordinates.lat, loc.coordinates.lng] as [number, number])
    );
    map.fitBounds(bounds, { padding: [48, 48], maxZoom: 14 });
  }, [locations, map]);

  return null;
}

function PanToActive({ location }: { location: Location | undefined }) {
  const map = useMap();
  useEffect(() => {
    if (!location) return;
    map.panTo([location.coordinates.lat, location.coordinates.lng], { animate: true });
  }, [location, map]);
  return null;
}

export default function MapInner({ locations, activeLocationId, onHover, onSelect }: MapInnerProps) {
  const markerRefs = useRef<Record<string, L.Marker | null>>({});

  const activeLocation = useMemo(
    () => locations.find((l) => l.id === activeLocationId),
    [locations, activeLocationId]
  );

  useEffect(() => {
    if (activeLocationId && markerRefs.current[activeLocationId]) {
      markerRefs.current[activeLocationId]?.openPopup();
    }
  }, [activeLocationId]);

  return (
    <MapContainer
      center={DEFAULT_CENTER}
      zoom={DEFAULT_ZOOM}
      scrollWheelZoom
      className="h-full w-full rounded-lg"
      attributionControl
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitBounds locations={locations} />
      <PanToActive location={activeLocation} />

      {locations.map((location) => {
        const dept = departments.find((d) => location.departmentIds.includes(d.id));
        const color = dept?.color ?? "#1D4E5F";
        const isActive = activeLocationId === location.id;

        return (
          <Marker
            key={location.id}
            position={[location.coordinates.lat, location.coordinates.lng]}
            icon={pinIcon(color, isActive)}
            ref={(el) => {
              markerRefs.current[location.id] = el;
            }}
            eventHandlers={{
              mouseover: () => onHover(location.id),
              mouseout: () => onHover(null),
              click: () => onSelect(location.id),
            }}
          >
            <Popup>
              <div className="p-3">
                <p className="font-display text-sm font-bold text-ink">{location.name}</p>
                <p className="mt-1 text-xs text-ink-soft">
                  {location.address.line1}, {location.address.city}, {location.address.state}
                </p>
                <div className="mt-2">
                  <StatusBadge hours={location.hours} />
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}

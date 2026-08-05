"use client";

import type { Service } from "@/lib/types";

interface FilterChipsProps {
  services: Service[];
  selectedServiceId: string | null;
  onSelect: (serviceId: string | null) => void;
}

// most-requested searches, shown as one-tap chips under the search bar
const FEATURED_SERVICE_IDS = [
  "resume-building",
  "esol",
  "immigration-assistance",
  "job-assistance",
  "hha-training",
  "security-guard-training",
  "osha-training",
];

export default function FilterChips({ services, selectedServiceId, onSelect }: FilterChipsProps) {
  const featured = FEATURED_SERVICE_IDS
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is Service => Boolean(s));

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Quick filters">
      {featured.map((service) => {
        const isActive = selectedServiceId === service.id;
        return (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelect(isActive ? null : service.id)}
            aria-pressed={isActive}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
              isActive
                ? "border-primary bg-primary text-white"
                : "border-line bg-white text-ink-soft hover:border-primary/40 hover:text-ink"
            }`}
          >
            {service.name}
          </button>
        );
      })}
    </div>
  );
}

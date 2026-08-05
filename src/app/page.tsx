"use client";

import { useMemo, useState } from "react";
import SearchBar from "@/components/SearchBar";
import FilterChips from "@/components/FilterChips";
import DepartmentFilter from "@/components/DepartmentFilter";
import ResultsView from "@/components/ResultsView";
import { departments, services, locations } from "@/lib/data";
import { filterLocations } from "@/lib/search";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeLocationId = hoveredId ?? selectedId;

  const filteredLocations = useMemo(
    () =>
      filterLocations(locations, {
        query,
        serviceId: selectedServiceId,
        departmentId: selectedDepartmentId,
      }),
    [query, selectedServiceId, selectedDepartmentId]
  );

  const selectedService = selectedServiceId ? services.find((s) => s.id === selectedServiceId) : null;
  const hasActiveFilters = Boolean(query || selectedServiceId || selectedDepartmentId);

  function handleQueryChange(value: string) {
    setQuery(value);
    if (value) setSelectedServiceId(null);
  }

  function handleServiceSelect(serviceId: string | null) {
    setSelectedServiceId(serviceId);
    setQuery("");
  }

  function clearFilters() {
    setQuery("");
    setSelectedServiceId(null);
    setSelectedDepartmentId(null);
  }

  return (
    <main className="min-h-screen bg-paper">
      <header className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Service Directory</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Find a program near you
          </h1>
          <p className="mt-2 max-w-xl text-ink-soft">
            Search by service, then narrow by department to see hours, contact info, and locations on the
            map.
          </p>

          <div className="mt-6 flex flex-col gap-4">
            <SearchBar value={query} onChange={handleQueryChange} />
            <FilterChips
              services={services}
              selectedServiceId={selectedServiceId}
              onSelect={handleServiceSelect}
            />
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <DepartmentFilter
            departments={departments}
            selectedDepartmentId={selectedDepartmentId}
            onSelect={setSelectedDepartmentId}
          />
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="self-start text-sm font-medium text-primary hover:underline sm:self-auto"
            >
              Clear all filters
            </button>
          )}
        </div>

        {selectedService && (
          <p className="mt-3 text-sm text-ink-soft">
            Showing locations offering <span className="font-semibold text-ink">{selectedService.name}</span>
          </p>
        )}

        <div className="mt-6">
          <ResultsView
            locations={filteredLocations}
            activeLocationId={activeLocationId}
            onHover={setHoveredId}
            onSelect={setSelectedId}
          />
        </div>
      </section>

      <footer className="border-t border-line bg-white py-6">
        <div className="mx-auto max-w-6xl px-6 text-xs text-ink-soft">
          Data last updated by staff — edit <code className="font-mono">data/locations.json</code> to keep
          this current.
        </div>
      </footer>
    </main>
  );
}

import type { Location, Service } from "./types";
import { services } from "./data";

export function searchServices(query: string): Service[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return services.filter((service) => {
    if (service.name.toLowerCase().includes(q)) return true;
    return service.keywords.some((k) => k.toLowerCase().includes(q));
  });
}

export interface FilterOptions {
  query: string;
  serviceId: string | null;
  departmentId: string | null;
}

// All active filters must match — query, service, and department are AND'd together.
export function filterLocations(locations: Location[], opts: FilterOptions): Location[] {
  const { query, serviceId, departmentId } = opts;
  const q = query.trim().toLowerCase();

  return locations.filter((location) => {
    if (departmentId && !location.departmentIds.includes(departmentId)) {
      return false;
    }

    if (serviceId && !location.serviceIds.includes(serviceId)) {
      return false;
    }

    if (q && !serviceId) {
      // no service chip selected yet — match against location name/city or its services
      const matchesLocationText =
        location.name.toLowerCase().includes(q) ||
        location.address.city.toLowerCase().includes(q);

      const matchesService = location.serviceIds.some((id) => {
        const service = services.find((s) => s.id === id);
        if (!service) return false;
        return (
          service.name.toLowerCase().includes(q) ||
          service.keywords.some((k) => k.toLowerCase().includes(q))
        );
      });

      if (!matchesLocationText && !matchesService) return false;
    }

    return true;
  });
}

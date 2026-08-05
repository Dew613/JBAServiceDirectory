import departmentsRaw from "../../data/departments.json";
import servicesRaw from "../../data/services.json";
import locationsRaw from "../../data/locations.json";
import type { Department, Service, Location } from "./types";

// Typed once here so the rest of the app can just import these.
export const departments = departmentsRaw as Department[];
export const services = servicesRaw as Service[];
export const locations = locationsRaw as Location[];

export function getDepartmentById(id: string): Department | undefined {
  return departments.find((d) => d.id === id);
}

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

export function getDepartmentsForService(serviceId: string): Department[] {
  const service = getServiceById(serviceId);
  if (!service) return [];
  return departments.filter((d) => service.departmentIds.includes(d.id));
}

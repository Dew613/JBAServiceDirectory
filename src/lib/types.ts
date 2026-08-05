export interface Department {
  id: string;
  name: string;
  shortName: string;
  color: string;
  description: string;
}

export interface Service {
  id: string;
  name: string;
  keywords: string[];
  departmentIds: string[];
}

export interface DayHours {
  open: string; // "HH:MM" 24-hour
  close: string; // "HH:MM" 24-hour
}

export type WeeklyHours = {
  monday: DayHours | null;
  tuesday: DayHours | null;
  wednesday: DayHours | null;
  thursday: DayHours | null;
  friday: DayHours | null;
  saturday: DayHours | null;
  sunday: DayHours | null;
};

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Location {
  id: string;
  name: string;
  departmentIds: string[];
  serviceIds: string[];
  address: Address;
  coordinates: Coordinates;
  phone: string;
  email: string;
  website: string;
  hours: WeeklyHours;
  notes: string;
}

export type OpenStatus = "open" | "closed" | "closing-soon";

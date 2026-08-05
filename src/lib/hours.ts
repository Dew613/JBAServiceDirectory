import type { WeeklyHours, DayHours, OpenStatus } from "./types";

const DAY_KEYS: (keyof WeeklyHours)[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

const DAY_LABELS: Record<keyof WeeklyHours, string> = {
  sunday: "Sunday",
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
};

// All locations are assumed to share this timezone.
export const ORG_TIMEZONE = "America/New_York";

function minutesSinceMidnight(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function getOrgNow(): { dayIndex: number; minutes: number } {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: ORG_TIMEZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const weekdayShort = parts.find((p) => p.type === "weekday")?.value ?? "Sun";
  let hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  if (hour === 24) hour = 0; // some environments return 24 for midnight

  const shortToIndex: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    dayIndex: shortToIndex[weekdayShort] ?? 0,
    minutes: hour * 60 + minute,
  };
}

export interface StatusResult {
  status: OpenStatus;
  label: string;
}

const CLOSING_SOON_WINDOW_MINUTES = 30;

export function getOpenStatus(hours: WeeklyHours): StatusResult {
  const { dayIndex, minutes } = getOrgNow();
  const todayKey = DAY_KEYS[dayIndex];
  const today = hours[todayKey];

  if (today) {
    const openMin = minutesSinceMidnight(today.open);
    const closeMin = minutesSinceMidnight(today.close);
    if (minutes >= openMin && minutes < closeMin) {
      if (closeMin - minutes <= CLOSING_SOON_WINDOW_MINUTES) {
        return { status: "closing-soon", label: `Closes ${formatTime(today.close)}` };
      }
      return { status: "open", label: `Open until ${formatTime(today.close)}` };
    }
  }

  // walk forward to the next day with hours set
  for (let offset = 1; offset <= 7; offset++) {
    const nextIndex = (dayIndex + offset) % 7;
    const nextKey = DAY_KEYS[nextIndex];
    const nextHours = hours[nextKey];
    if (nextHours) {
      const dayLabel = offset === 1 ? "tomorrow" : DAY_LABELS[nextKey];
      return {
        status: "closed",
        label: `Closed · Opens ${dayLabel} ${formatTime(nextHours.open)}`,
      };
    }
  }

  return { status: "closed", label: "Closed" };
}

export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12} ${period}` : `${hour12}:${String(m).padStart(2, "0")} ${period}`;
}

export function formatDayHours(day: DayHours | null): string {
  if (!day) return "Closed";
  return `${formatTime(day.open)} – ${formatTime(day.close)}`;
}

export function getWeeklyScheduleList(hours: WeeklyHours): { label: string; hours: string }[] {
  return DAY_KEYS.slice(1)
    .concat(DAY_KEYS[0])
    .map((key) => ({ label: DAY_LABELS[key], hours: formatDayHours(hours[key]) }));
}

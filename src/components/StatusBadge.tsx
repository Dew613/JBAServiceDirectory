import type { WeeklyHours } from "@/lib/types";
import { getOpenStatus } from "@/lib/hours";

const STATUS_STYLES: Record<string, string> = {
  open: "bg-signal-open/10 text-signal-open",
  "closing-soon": "bg-signal-soon/15 text-[#8a6415]",
  closed: "bg-signal-closed/10 text-signal-closed",
};

export default function StatusBadge({ hours }: { hours: WeeklyHours }) {
  const { status, label } = getOpenStatus(hours);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs font-mono font-medium ${STATUS_STYLES[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "open"
            ? "bg-signal-open"
            : status === "closing-soon"
            ? "bg-signal-soon"
            : "bg-signal-closed"
        }`}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

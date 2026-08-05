export default function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-line bg-white/60 px-6 py-14 text-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="28"
        height="28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-ink-soft"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <p className="font-display text-base font-bold text-ink">No locations match yet</p>
      <p className="max-w-xs text-sm text-ink-soft">
        Try a different search term, or clear the department filter to see more results.
      </p>
    </div>
  );
}

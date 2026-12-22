import type { TripStatus } from "../types/TripStatus";

const statusStyles: Record<TripStatus, string> = {
  planning: "bg-amber-50 text-amber-700 ring-amber-200",
  booked: "bg-sky-50 text-sky-700 ring-sky-200",
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

export default function StatusBadge({ status }: { status: TripStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold capitalize ring-1 ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

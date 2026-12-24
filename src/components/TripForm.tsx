import { useNavigate } from "react-router";
import { useState } from "react";
import type { TripStatus } from "../types/TripStatus";
import type { Trip } from "../types/Trip";

export default function TripForm({
  trip,
  type,
  onSave,
}: {
  trip?: Trip;
  type: "add" | "update";
  onSave: (trip: Trip) => Promise<void>;
}) {
  const navigate = useNavigate();

  const [destination, setDestination] = useState(trip?.destination ?? "");
  const [country, setCountry] = useState(trip?.country ?? "");
  const [startDate, setStartDate] = useState(trip?.startDate ?? "");
  const [endDate, setEndDate] = useState(trip?.endDate ?? "");
  const [budget, setBudget] = useState(trip?.budget?.toString() ?? "");
  const [status, setStatus] = useState<TripStatus>(trip?.status ?? "planning");
  const [error, setError] = useState("");
  const statuses: TripStatus[] = ["planning", "booked", "completed"];
  const statusStyles: Record<TripStatus, string> = {
    planning: "border-amber-300 bg-amber-50 text-amber-700",
    booked: "border-sky-300 bg-sky-50 text-sky-700",
    completed: "border-emerald-300 bg-emerald-50 text-emerald-700",
  };
  const labelClass = "block text-sm font-medium text-slate-700";
  const inputClass =
    "mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 transition outline-none focus:border-pink-400 focus:bg-white focus:ring-4 focus:ring-pink-100";

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!destination || !country || !startDate || !endDate || !budget) {
      setError("Please fill in every field.");
      return;
    }
    if (endDate < startDate) {
      setError("The end date can't be before the start date.");
      return;
    }

    const newTrip: Trip = {
      id: trip?.id ?? crypto.randomUUID(),
      destination,
      country,
      startDate,
      endDate,
      budget: Number(budget),
      status,
    };

    await onSave(newTrip);
    navigate("/");
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-12 mb-6 w-full max-w-2xl rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-pink-100/50 md:p-10"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
          {type === "add" ? "Plan a new trip" : "Edit your trip"}
        </h2>
        <p className="mt-1 text-slate-500">
          {type === "add"
            ? "Where are you off to next?"
            : "Update the details of your trip."}
        </p>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <label className={labelClass}>
            Destination
            <input
              className={inputClass}
              placeholder="e.g. Tbilisi"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </label>

          <label className={labelClass}>
            Country
            <input
              className={inputClass}
              placeholder="e.g. Georgia"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <label className={labelClass}>
            Start date
            <input
              type="date"
              className={inputClass}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </label>

          <label className={labelClass}>
            End date
            <input
              type="date"
              min={startDate || undefined}
              className={inputClass}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </label>
        </div>

        <label className={labelClass}>
          Budget
          <div className="relative mt-1">
            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm font-semibold text-slate-400">
              AED
            </span>
            <input
              type="number"
              min="0"
              placeholder="5000"
              className={`${inputClass} w-50% mt-0 pl-14`}
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
          </div>
        </label>

        <fieldset>
          <legend className={labelClass}>Status</legend>
          <div className="mt-2 grid grid-cols-3 gap-3">
            {statuses.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setStatus(option)}
                aria-pressed={status === option}
                className={`rounded-xl border-2 px-3 py-2.5 text-sm font-semibold capitalize transition ${
                  status === option
                    ? statusStyles[option]
                    : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {error && (
        <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-8 w-full rounded-xl bg-pink-500 py-3 text-base font-semibold text-white shadow-lg shadow-pink-200 transition hover:bg-pink-600 focus:ring-4 focus:ring-pink-200 focus:outline-none active:scale-[0.99]"
      >
        {type === "add" ? "Save trip" : "Save changes"}
      </button>
    </form>
  );
}

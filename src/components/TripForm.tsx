import { useNavigate } from "react-router";
import { useState } from "react";
import type { Trip } from "../types/Trip";
import type { TripStatus } from "../types/TripStatus";

type AddTripPageProps = {
  onAdd: (trip: Trip) => void;
};

export default function TripForm({
  trip,
  type,
  onAdd,
}: {
  trip?: Trip | null;
  type: string;
  onAdd: AddTripPageProps;
}) {
  const navigate = useNavigate();

  const [destination, setDestination] = useState(trip?.destination ?? "");
  const [country, setCountry] = useState(trip?.country ?? "");
  const [startDate, setStartDate] = useState(trip?.startDate ?? "");
  const [endDate, setEndDate] = useState(trip?.endDate ?? "");
  const [budget, setBudget] = useState(trip?.budget?.toString() ?? "");
  const [status, setStatus] = useState<TripStatus>(trip?.status ?? "planning");
  const [error, setError] = useState("");
  const inputClass =
    "w-full rounded-lg border border-slate-300 px-3 py-2 bg-white";

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    if (type === "add") {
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
        id: crypto.randomUUID(),
        destination,
        country,
        startDate,
        endDate,
        budget: Number(budget),
        status,
      };
      onAdd(newTrip);
      navigate("/");
    } else {
      if (endDate < startDate) {
        setError("The end date can't be before the start date.");
        return;
      }
      const newTrip: Trip = {
        id: crypto.randomUUID(),
        destination,
        country,
        startDate,
        endDate,
        budget: Number(budget),
        status,
      };
      onAdd(newTrip);
      navigate("/");
    }
  }
  return (
    <form className="align-center mx-auto mt-20 h-fit max-w-3xl rounded-2xl bg-blue-100 px-10 py-10">
      <label>
        Destination
        <input
          className={inputClass}
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
      </label>

      <label>
        Country
        <input
          className={inputClass}
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
      </label>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label>
          Start date
          <input
            type="date"
            className={inputClass}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </label>

        <label>
          End date
          <input
            type="date"
            className={inputClass}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </label>
      </div>

      <label>
        Budget (AED)
        <input
          type="number"
          min="0"
          className={inputClass}
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />
      </label>

      <label>
        Status
        <select
          className={inputClass}
          value={status}
          onChange={(e) => setStatus(e.target.value as TripStatus)}
        >
          <option value="planning">Planning</option>
          <option value="booked">Booked</option>
          <option value="completed">Completed</option>
        </select>
      </label>

      {error && <p className="text-red-600">{error}</p>}

      <button
        type="submit"
        className="mt-5 rounded-lg bg-pink-500 px-2 py-2 text-white hover:bg-pink-600"
        onSubmit={(e) => handleSubmit(e)}
      >
        {type} trip
      </button>
    </form>
  );
}

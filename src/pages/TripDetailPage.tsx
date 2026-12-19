import { useParams } from "react-router";
import { start, end } from "../data/Trips";
import type { Trip } from "../types/Trip";

import BackButton from "../components/BackButton";
import type { ApiTrip } from "../api/trips";

export default function TripDetailPage({
  trips,
  onDelete,
  onEdit,
}: {
  trips: ApiTrip[];
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}) {
  const { id } = useParams();

  let result: ApiTrip | undefined = trips.find((t) => t.id === id);
  let trip = result;
  if (!trip) {
    return <p>Trip not found</p>;
  }

  const startdate = new Date(trip.start_date);
  const enddate = new Date(trip.end_date);

  const utc1 = Date.UTC(
    startdate.getFullYear(),
    startdate.getMonth(),
    startdate.getDate(),
  );
  const utc2 = Date.UTC(
    enddate.getFullYear(),
    enddate.getMonth(),
    enddate.getDate(),
  );

  return (
    <>
      <div className="align-center mx-auto mt-20 h-fit max-w-3xl rounded-2xl bg-blue-100 py-10">
        <div className="grid gap-10 px-10 py-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <div className="col-span-3 pb-10 text-center text-4xl md:text-5xl">
            Your trip to{" "}
            <div className="inline bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 bg-clip-text text-center text-4xl font-bold text-transparent md:text-5xl">
              {trip.country}
            </div>
          </div>{" "}
          <div className="col-span-2 text-blue-800">
            <div className="text-xl font-bold">
              {" "}
              {trip.destination}, {trip.country}
            </div>
          </div>
          <div className="col-span-1 text-left">[ {trip.status} ]</div>
          <div>
            <div className="font-bold">
              <span role="img" aria-label="calendar">
                🗓️
              </span>{" "}
              Dates
            </div>
            <div>
              {startdate.toLocaleDateString("en-US", start)} -{" "}
              {enddate.toLocaleDateString("en-US", end)}
            </div>
          </div>
          <div>
            <div className="font-bold">
              <span role="img" aria-label="clock">
                🕒
              </span>{" "}
              Duration
            </div>
            <div>
              {" "}
              {Math.abs(Math.floor((utc2 - utc1) / (1000 * 60 * 60 * 24)))}
              days
            </div>
          </div>
          <div>
            <div className="font-bold">
              <span role="img" aria-label="money">
                💰
              </span>{" "}
              Budget
            </div>
            <div>{trip.budget}</div>
          </div>
          <div className="col-span-3">weather</div>
          <div className="col-span-3">Currency</div>
          <div className="col-span-3">
            {" "}
            <button className="w-1/2" onClick={() => onEdit(trip.id)}>
              Edit trip
            </button>
            <button className="w-1/2" onClick={() => onDelete(trip.id)}>
              Delete trip
            </button>
          </div>
        </div>
      </div>
      <BackButton />
    </>
  );
}

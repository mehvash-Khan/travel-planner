import TripCard from "../components/TripCard";
import { Link } from "react-router";
import type { ApiTrip } from "../api/trips";

export default function ShowAllTripsPage({
  alltrips,
}: {
  alltrips: ApiTrip[];
}) {
  return (
    <>
      <div className="grid gap-4 px-40 pt-20 sm:grid-cols-1 md:grid-cols-2 md:px-20 lg:grid-cols-3">
        {alltrips.map((trip: ApiTrip) => (
          <TripCard key={trip.id} trip={trip} />
        ))}

        <Link
          to="/trips/new"
          className="flex items-center justify-center rounded-2xl border border-pink-400 py-5 text-center text-5xl text-pink-400"
        >
          +
        </Link>
      </div>
    </>
  );
}

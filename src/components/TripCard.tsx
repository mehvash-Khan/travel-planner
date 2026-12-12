import type { Trip } from "../types/Trip";

export default function TripCard({ trip }: { trip: Trip }) {
  return (
    <div className="h-50 text-center">
      <h5>{trip.destination}</h5>
    </div>
  );
}

import type { Trip } from "../types/Trip";
import BackButton from "../components/BackButton";
import TripForm from "../components/TripForm";
import { useParams } from "react-router";

export default function AddTripPage({
  type,
  onSave,
  trips,
}: {
  type: string;
  onSave: (trip: Trip) => void;
  trips?: Trip[];
}) {
  const { id } = useParams();
  let trip: Trip = trips.find((t: Trip) => t.id === id);
  return (
    <>
      <TripForm type={type} trip={trip} onSave={onSave} />
      <BackButton />
    </>
  );
}

import type { Trip } from "../types/Trip";
import BackButton from "../components/BackButton";
import TripForm from "../components/TripForm";
import { useParams } from "react-router";
import TripNotFound from "./TripNotFound";

export default function AddTripPage({
  type,
  onSave,
  trips,
}: {
  type: "add" | "update";
  onSave: (trip: Trip) => void;
  trips?: Trip[];
}) {
  const { id } = useParams();

  let trip: Trip | undefined = trips?.find((t: Trip) => t.id === id);

  if (type === "update" && !trip) return <TripNotFound />;

  return (
    <>
      <TripForm type={type} trip={trip} onSave={onSave} />
      <BackButton />
    </>
  );
}
1;

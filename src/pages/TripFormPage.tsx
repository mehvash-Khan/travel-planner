import type { Trip } from "../types/Trip";
import BackButton from "../components/BackButton";
import TripForm from "../components/TripForm";
import { useParams } from "react-router";
import TripNotFound from "./TripNotFound";
import type { ApiTrip } from "../api/trips";

export default function TripFormPage({
  type,
  onSave,
  trips,
}: {
  type: "add" | "update";
  onSave: (trip: ApiTrip) => void;
  trips?: ApiTrip[];
}) {
  const { id } = useParams();

  let trip: ApiTrip | undefined = trips?.find((t: ApiTrip) => t.id === id);

  if (type === "update" && !trip) return <TripNotFound />;

  return (
    <>
      <TripForm type={type} trip={trip} onSave={onSave} />
      <BackButton />
    </>
  );
}

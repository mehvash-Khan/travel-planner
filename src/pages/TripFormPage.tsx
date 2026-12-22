import BackButton from "../components/BackButton";
import TripForm from "../components/TripForm";
import { useParams } from "react-router";
import TripNotFound from "./TripNotFound";
import type { Trip } from "../types/Trip";

export default function TripFormPage({
  type,
  onSave,
  trips,
}: {
  type: "add" | "update";
  onSave: (trip: Trip) => Promise<void>;
  trips?: Trip[];
}) {
  const { id } = useParams();

  let trip: Trip | undefined = trips?.find((t: Trip) => t.id === id);

  if (type === "update" && !trip) return <TripNotFound />;

  return (
    <>
      <div className="mx-auto w-full max-w-3xl px-4 pt-3">
        <BackButton />
      </div>
      <TripForm type={type} trip={trip} onSave={onSave} />
    </>
  );
}

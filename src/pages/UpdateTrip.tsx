import type { Trip } from "../types/Trip";
import BackButton from "../components/BackButton";
import TripForm from "../components/TripForm";
import { useParams } from "react-router";

type AddTripPageProps = {
  onAdd: (trip: Trip) => void;
};
export default function UpdateTrip({
  onAdd,
  trips,
}: {
  onAdd: AddTripPageProps;
  trips: Trip[];
}) {
  const { id } = useParams();
  let trip: Trip = trips.find((t: Trip) => t.id === id);
  return (
    <>
      <TripForm trip={trip} type="update" onAdd={onAdd} />
      <BackButton />
    </>
  );
}

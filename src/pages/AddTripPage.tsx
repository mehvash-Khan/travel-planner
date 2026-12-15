import type { Trip } from "../types/Trip";
import BackButton from "../components/BackButton";
import TripForm from "../components/TripForm";

type AddTripPageProps = {
  onAdd: (trip: Trip) => void;
};
export default function AddTripPage({ onAdd }: AddTripPageProps) {
  return (
    <>
      <TripForm trip={null} type="add" onAdd={onAdd} />
      <BackButton />
    </>
  );
}

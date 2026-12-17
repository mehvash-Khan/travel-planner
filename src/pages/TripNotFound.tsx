import { TfiFaceSad } from "react-icons/tfi";
import BackButton from "../components/BackButton";
export default function TripNotFound() {
  return (
    <>
      <BackButton />
      <h1 className="flex items-center justify-center py-30 text-center text-2xl">
        Trip not found <TfiFaceSad size={30} />
      </h1>
    </>
  );
}

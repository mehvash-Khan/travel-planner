import type { Trip } from "../types/Trip";
import { FaHourglassEnd } from "react-icons/fa";
import { MdOutlineDoneOutline } from "react-icons/md";
import { SlCalender } from "react-icons/sl";

export default function TripCard({ trip }: { trip: Trip }) {
  return (
    <div className="h-50 rounded-2xl border border-pink-400 py-5 text-center">
      <div className="grid grid-cols-2">
        <div className="cols-span-1 py-2 pl-5 text-left">
          Destination : {trip.destination}
        </div>
        <div
          className={`cols-span-1 py-2 pr-5 text-right ${trip.status ? "completed" : "text-green"}`}
        >
          {trip.status === "planning" && (
            <FaHourglassEnd className="inline" size={12} />
          )}
          {trip.status === "completed" && (
            <MdOutlineDoneOutline className="inline" size={12} />
          )}
          {trip.status === "booked" && (
            <SlCalender className="inline" size={12} />
          )}{" "}
          {trip.status}
        </div>
      </div>
      <hr></hr>
      <div className="py-1 pl-5 text-left">
        starting date {trip.startDate}
        <div>{trip.budget}</div>
        <div>{trip.country}</div>
      </div>
    </div>
  );
}

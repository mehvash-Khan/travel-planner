import type { Trip } from "../types/Trip";
import { FaHourglassEnd } from "react-icons/fa";
import { MdOutlineDoneOutline } from "react-icons/md";
import { SlCalender } from "react-icons/sl";

export default function TripCard({ trip }: { trip: Trip }) {
  const startdate = new Date(trip.startDate);
  const enddate = new Date(trip.endDate);

  const start = {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  };

  const end = {
    day: "numeric",
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  };

  return (
    <div className="h-50 rounded-2xl border border-pink-400 py-5 text-center">
      <div className="grid grid-cols-2">
        <div className="col-span-1 py-2 pl-5 text-left">
          Destination : {trip.destination}
        </div>
        <div
          className={`col-span-1 py-2 pr-5 text-right ${trip.status ? "completed" : "text-green"}`}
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
      <div className="grid grid-cols-2 py-1 pl-5">
        <div className="col-span-1 text-left">date</div>
        <div className="col-span-1 pr-5 text-right">
          {startdate.toLocaleDateString("en-US", start)} -{" "}
          {enddate.toLocaleDateString("en-US", end)}
        </div>
      </div>
      <div className="grid grid-cols-2 py-1 pl-5">
        <div className="col-span-1 text-left">budget</div>
        <div className="col-span-1 pr-5 text-right">{trip.budget}</div>
      </div>

      <div className="grid grid-cols-2 py-1 pl-5">
        <div className="col-span-1 text-left">Country</div>
        <div className="col-span-1 pr-5 text-right">{trip.country}</div>
      </div>
    </div>
  );
}

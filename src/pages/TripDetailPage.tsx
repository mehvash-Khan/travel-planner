import { Link, useParams } from "react-router";
import { trips, start, end } from "../data/Trips";
import type { Trip } from "../types/Trip";
import { IoMdArrowBack } from "react-icons/io";

export default function TripDetailPage() {
  const { id } = useParams();

  let result: Trip[] = trips.filter((t) => t.id === id);
  let trip = result[0];
  const startdate = new Date(trip.startDate);
  const enddate = new Date(trip.endDate);

  const utc1 = Date.UTC(
    startdate.getFullYear(),
    startdate.getMonth(),
    startdate.getDate(),
  );
  const utc2 = Date.UTC(
    enddate.getFullYear(),
    enddate.getMonth(),
    enddate.getDate(),
  );

  return (
    <>
      <div className="align-center m-10 h-fit w-3/4 rounded-2xl bg-blue-100 py-10">
        <Link to="/" className="inline-flex items-center gap-1 pl-4">
          <IoMdArrowBack size={15} /> <span>Back to trips</span>
        </Link>
        <div className="grid grid-cols-3 gap-10 px-10 py-10">
          <div className="font col-span-3 bg-clip-text pb-10 text-center text-4xl md:text-5xl">
            Your trip to{" "}
            <div className="inline bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 bg-clip-text text-center text-4xl font-bold text-transparent md:text-5xl">
              {trip.country}
            </div>
          </div>{" "}
          <div className="col-span-2 text-blue-800">
            <div className="text-xl font-bold">
              {" "}
              {trip.destination}, {trip.country}
            </div>
          </div>
          <div className="col-span-1 text-left">[ {trip.status} ]</div>
          <div>
            <div className="font-bold">
              <span role="img" aria-label="calendar">
                🗓️
              </span>{" "}
              Dates
            </div>
            <div>
              {startdate.toLocaleDateString("en-US", start)} -{" "}
              {enddate.toLocaleDateString("en-US", end)}
            </div>
          </div>
          <div>
            <div className="font-bold">
              <span role="img" aria-label="clock">
                🕒
              </span>{" "}
              Duration
            </div>
            <div>
              {" "}
              {Math.abs(Math.floor((utc2 - utc1) / (1000 * 60 * 60 * 24)))} days
            </div>
          </div>
          <div>
            <div className="font-bold">
              <span role="img" aria-label="money">
                💰
              </span>{" "}
              Budget
            </div>
            <div>{trip.budget}</div>
          </div>
          <div className="col-span-3">weather</div>
          <div className="col-span-3">Currency</div>
          <div className="col-span-3">
            {" "}
            <button className="w-1/2">Edit trip</button>
            <button className="w-1/2">Delete trip</button>
          </div>
        </div>
      </div>
    </>
  );
}

import { useParams } from "react-router";
import { start, end } from "../data/Trips";
import StatusBadge from "../components/StatusBadge";
import {
  FiCalendar,
  FiClock,
  FiCreditCard,
  FiCloud,
  FiRepeat,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";
import BackButton from "../components/BackButton";

import type { Trip } from "../types/Trip";
import { useContext } from "react";
import { CurrencyContext } from "../context/CurrencyProvider";

export default function TripDetailPage({
  trips,
  onDelete,
  onEdit,
}: {
  trips: Trip[];
  onDelete: (id: string) => Promise<void>;
  onEdit: (id: string) => void;
}) {
  const { id } = useParams();

  const { currency, setCurrency } = useContext(CurrencyContext);

  let result: Trip | undefined = trips.find((t) => t.id === id);
  let trip = result;
  if (!trip) {
    return <p>Trip not found</p>;
  }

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

  const days = Math.abs(Math.floor((utc2 - utc1) / (1000 * 60 * 60 * 24)));
  const budget = new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 0,
  }).format(trip.budget);

  const tileClass = "rounded-2xl bg-slate-50 p-5";
  const tileLabelClass =
    "flex items-center gap-2 text-sm font-medium text-slate-500";
  const tileValueClass = "mt-2 text-lg font-semibold text-slate-900";

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <BackButton />

      <article className="mt-4 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl shadow-pink-100/50">
        <header className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 px-6 py-10 text-white md:px-10">
          <p className="text-sm font-medium tracking-widest text-white/80 uppercase">
            Your trip to
          </p>
          <h2 className="mt-1 text-4xl font-bold md:text-5xl">
            {trip.destination}
          </h2>
          <p className="mt-1 text-lg text-white/90">{trip.country}</p>
        </header>

        <div className="space-y-8 p-6 md:p-10">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">
              Trip details
            </h3>
            <StatusBadge status={trip.status} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className={tileClass}>
              <p className={tileLabelClass}>
                <FiCalendar /> Dates
              </p>
              <p className={tileValueClass}>
                {startdate.toLocaleDateString("en-US", start)} –{" "}
                {enddate.toLocaleDateString("en-US", end)}
              </p>
            </div>
            <div className={tileClass}>
              <p className={tileLabelClass}>
                <FiClock /> Duration
              </p>
              <p className={tileValueClass}>
                {days} {days === 1 ? "day" : "days"}
              </p>
            </div>
            <div className={tileClass}>
              <p className={tileLabelClass}>
                <FiCreditCard /> Budget
              </p>
              <p className={tileValueClass}>{budget}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-dashed border-slate-200 p-5 text-slate-400">
              <p className="flex items-center gap-2 font-medium">
                <FiCloud /> Weather
              </p>
              <p className="mt-1 text-sm">Coming soon</p>
            </div>
            <div className="rounded-2xl border-2 border-dashed border-slate-200 p-5 text-slate-400">
              <p className="flex items-center gap-2 font-medium">
                <FiRepeat /> Currency
              </p>
              <p className="mt-1 text-sm">Coming soon</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row">
            <button
              onClick={() => onEdit(trip.id)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-pink-500 py-3 font-semibold text-white shadow-lg shadow-pink-200 transition hover:bg-pink-600"
            >
              <FiEdit2 /> Edit trip
            </button>
            <button
              onClick={() => onDelete(trip.id)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-red-200 py-3 font-semibold text-red-600 transition hover:bg-red-50"
            >
              <FiTrash2 /> Delete trip
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

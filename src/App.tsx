import { useState } from "react";
import TripCard from "./components/TripCard";
import { trips } from "./data/Trips";
import type { Trip } from "./types/Trip";

function App() {
  return (
    <>
      <h1 className="bg-pink-500 py-10 text-center text-6xl font-bold text-white">
        Your Trip planner
      </h1>
      <hr></hr>
      <br />
      <br />

      <div className="grid gap-4 px-40 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {trips.map((trip: Trip) => (
          <TripCard key={trip.id} trip={trip} />
        ))}
      </div>
    </>
  );
}

export default App;

import { useState } from "react";
import TripCard from "./components/TripCard";
import { trips } from "./data/Trips";
import type { Trip } from "./types/Trip";

import "./App.css";

function App() {
  return (
    <>
      <h1 className="text-6xl font-bold text-blue-600 text-center py-10">
        Your Trip planner
      </h1>
      <div className="grid grid-cols-3 gap-4">
        {trips.map((trip: Trip) => (
          <TripCard trip={trip} />
        ))}
      </div>
    </>
  );
}

export default App;

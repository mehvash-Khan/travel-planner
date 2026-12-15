import { useState } from "react";
import TripCard from "./components/TripCard";
import { trips } from "./data/Trips";
import type { Trip } from "./types/Trip";
import { Routes, Route } from "react-router";
import TripDetailPage from "./pages/TripDetailPage";
import AddTripPage from "./pages/AddTripPage";

function App() {
  let [alltrips, setAllTrips] = useState<Trip[]>(trips);
  return (
    <>
      <h1 className="bg-pink-500 px-15 py-10 text-center text-6xl font-bold text-white">
        Your Trip planner
      </h1>
      <hr></hr>
      <Routes>
        <Route
          path="/"
          element={
            <div className="grid gap-4 px-40 pt-20 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {alltrips.map((trip: Trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          }
        />
        <Route
          path="/trips/:id"

          element={<TripDetailPage trips={alltrips} />}
        />
        <Route
          path="/trips/new"
          element={
            <AddTripPage
              onAdd={(newTrip) => setAllTrips([...alltrips, newTrip])}
            />
          }
        />
        <Route path="*" element={<p>Page not found</p>} />
      </Routes>
    </>
  );
}

export default App;

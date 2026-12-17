import { useState } from "react";
import TripCard from "./components/TripCard";
import { trips } from "./data/Trips";
import type { Trip } from "./types/Trip";
import { Routes, Route, Link, useNavigate } from "react-router";
import TripDetailPage from "./pages/TripDetailPage";
import AddTripPage from "./pages/AddTripPage";

function App() {
  let [alltrips, setAllTrips] = useState<Trip[]>(trips);
  const navigate = useNavigate();

  function deleteTrip(id: string) {
    let trips = alltrips.filter((trip) => trip.id !== id);
    setAllTrips(trips);
    navigate("/");
  }

  function editTrip(id: string) {
    navigate(`/trips/${id}/update`);
  }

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
            <>
              <div className="grid gap-4 px-40 pt-20 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {alltrips.map((trip: Trip) => (
                  <TripCard key={trip.id} trip={trip} />
                ))}

                <Link
                  to="/trips/new"
                  className="flex items-center justify-center rounded-2xl border border-pink-400 py-5 text-center text-5xl text-pink-400"
                >
                  +
                </Link>
              </div>
            </>
          }
        />

        <Route
          path="/trips/:id"

          element={
            <TripDetailPage
              trips={alltrips}
              onDelete={deleteTrip}
              onEdit={editTrip}
            />
          }
        />
        <Route
          path="/trips/new"
          element={
            <AddTripPage
              type="add"
              onSave={(newTrip) => setAllTrips([...alltrips, newTrip])}
            />
          }
        />
        <Route
          path="/trips/:id/update"
          element={
            <AddTripPage
              type="update"
              trips={alltrips}
              onSave={(newTrip) => {
                console.log(newTrip);
                setAllTrips(
                  alltrips.map((trip) =>
                    trip.id === newTrip.id ? newTrip : trip,
                  ),
                );
              }}
            />
          }
        />
        <Route path="*" element={<p>Page not found</p>} />
      </Routes>
    </>
  );
}

export default App;

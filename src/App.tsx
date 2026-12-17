import { useState } from "react";
import TripCard from "./components/TripCard";
import { trips } from "./data/Trips";
import type { Trip } from "./types/Trip";
import { Routes, Route, Link, useNavigate } from "react-router";
import TripDetailPage from "./pages/TripDetailPage";
import TripFormPage from "./pages/TripFormPage";
import ShowAllTripsPage from "./pages/ShowAllTripsPage";

function App() {
  const [alltrips, setAllTrips] = useState<Trip[]>(trips);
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
        <Route path="/" element={<ShowAllTripsPage alltrips={alltrips} />} />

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
            <TripFormPage
              trips={alltrips}
              type="add"
              onSave={(newTrip) => setAllTrips([...alltrips, newTrip])}
            />
          }
        />
        <Route
          path="/trips/:id/update"
          element={
            <TripFormPage
              type="update"
              trips={alltrips}
              onSave={(newTrip) => {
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

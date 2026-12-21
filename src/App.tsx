import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router";
import TripDetailPage from "./pages/TripDetailPage";
import TripFormPage from "./pages/TripFormPage";
import ShowAllTripsPage from "./pages/ShowAllTripsPage";
import type { Trip } from "./types/Trip";

import { createTrip, getTrips, updateTrip, removeTrip } from "./api/trips";

function App() {
  const [alltrips, setAllTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>(null);

  useEffect(() => {
    async function load() {
      try {
        const tripsResponse = await getTrips();
        setAllTrips(tripsResponse);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const navigate = useNavigate();

  async function deleteTrip(id: string) {
    try {
      await removeTrip(id);
      setAllTrips(alltrips.filter((trip) => trip.id !== id));
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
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
      {loading && <p className="p-8 text-center">Loading trips…</p>}
      {error && <p className="p-8 text-center">Error…</p>}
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
              onSave={async (newTrip) => {
                const saved = await createTrip(newTrip);
                setAllTrips([...alltrips, saved]);
              }}
            />
          }
        />
        <Route
          path="/trips/:id/update"
          element={
            <TripFormPage
              type="update"
              trips={alltrips}
              onSave={async (newTrip) => {
                const saved = await updateTrip(newTrip);
                setAllTrips(
                  alltrips.map((trip) => (trip.id === saved.id ? saved : trip)),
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

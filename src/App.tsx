import { Routes, Route, useNavigate } from "react-router";
import TripDetailPage from "./pages/TripDetailPage";
import TripFormPage from "./pages/TripFormPage";
import ShowAllTripsPage from "./pages/ShowAllTripsPage";

import { createTrip, getTrips, updateTrip, removeTrip } from "./api/trips";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import getWeather from "./api/weather";

function App() {
  const [error, setError] = useState("");
  const client = useQueryClient();
  const {
    data: trips,
    isPending: tripsLoading,
    error: tripsError,
  } = useQuery({ queryKey: ["trips"], queryFn: getTrips });

  const navigate = useNavigate();
  const alltrips = trips ?? [];

  async function deleteTrip(id: string) {
    try {
      await removeTrip(id);
      await client.invalidateQueries({ queryKey: ["trips"] });
      navigate("/");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not delete the trip",
      );
    }
  }

  function editTrip(id: string) {
    navigate(`/trips/${id}/update`);
  }

  getWeather("Dubai");

  return (
    <>
      <h1 className="bg-pink-500 px-15 py-10 text-center text-6xl font-bold text-white">
        Your Trip planner
      </h1>
      <hr></hr>
      {tripsLoading && <p className="p-8 text-center">Loading trips…</p>}
      {tripsError && <p className="p-8 text-center">{tripsError.message}</p>}
      {error && <p className="p-8 text-center">{error}</p>}
      {!tripsLoading && (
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
                  await createTrip(newTrip);
                  await client.invalidateQueries({ queryKey: ["trips"] });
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
                  await updateTrip(newTrip);
                  await client.invalidateQueries({ queryKey: ["trips"] });
                }}
              />
            }
          />
          <Route path="*" element={<p>Page not found</p>} />
        </Routes>
      )}
    </>
  );
}

export default App;

import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router";
import TripDetailPage from "./pages/TripDetailPage";
import TripFormPage from "./pages/TripFormPage";
import ShowAllTripsPage from "./pages/ShowAllTripsPage";
import type { Trip } from "./types/Trip";

import { createTrip, getTrips, updateTrip, removeTrip } from "./api/trips";
import { useQuery, useQueryClient } from "@tanstack/react-query";

function App() {
  const { data, isPending, error } = useQuery({
    queryKey: ["trips"],
    queryFn: getTrips,
  });

  const alltrips = data ?? [];
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  async function deleteTrip(id: string) {
    await removeTrip(id);
    await queryClient.invalidateQueries({ queryKey: ["trips"] });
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
      {isPending && <p className="p-8 text-center">Loading trips…</p>}
      {error && <p className="p-8 text-center">{error?.message}</p>}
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
                await queryClient.invalidateQueries({ queryKey: ["trips"] });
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
                await queryClient.invalidateQueries({ queryKey: ["trips"] });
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

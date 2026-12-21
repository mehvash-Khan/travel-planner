import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router";
import TripDetailPage from "./pages/TripDetailPage";
import TripFormPage from "./pages/TripFormPage";
import ShowAllTripsPage from "./pages/ShowAllTripsPage";
import { getTrip, type ApiTrip } from "./api/trips";

function App() {
  const [alltrips, setAllTrips] = useState<ApiTrip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const tripsResponse = await getTrip();
        if (!tripsResponse) throw new Error();
        setAllTrips(tripsResponse);
      } catch (Error) {
        console.log(Error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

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

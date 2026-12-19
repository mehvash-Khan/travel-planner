const API_URL = import.meta.env.VITE_API_URL;

export type ApiTrip = {
  id: string;
  destination: string;
  country: string;
  start_date: string;
  end_date: string;
  budget: string;
  status: string;
};

export async function getTrip() {
  const tripResponse = await fetch(`${API_URL}/trips`);
  try {
    if (!tripResponse.ok) {
      throw new Error();
    }
    const trips: ApiTrip[] = await tripResponse.json();
    return trips;
  } catch (error) {
    console.log(error);
  }
}

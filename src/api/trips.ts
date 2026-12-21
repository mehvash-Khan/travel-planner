import type { TripStatus } from "../types/TripStatus";

const API_URL = import.meta.env.VITE_API_URL;

export type ApiTrip = {
  id: string;
  destination: string;
  country: string;
  start_date: string;
  end_date: string;
  budget: string;
  status: TripStatus;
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

export async function createTrip(trip: ApiTrip): Promise<ApiTrip> {
  const { id: _id, ...body } = trip;
  const response = await fetch(`${API_URL}/trips`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`Could not save the trip (${response.status})`);
  }
  return response.json();
}

export async function updateTrip(trip: ApiTrip): Promise<ApiTrip> {
  const response = await fetch(`${API_URL}/trips/${trip.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(trip),
  });
  if (!response.ok) {
    throw new Error(`Could not update the trip (${response.status})`);
  }
  return response.json();
}

export async function removeTrip(id: string) {
  const response = await fetch(`${API_URL}/trips/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(`Could not delete the trip (${response.status})`);
  }
}

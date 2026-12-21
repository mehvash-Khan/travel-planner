import type { Trip } from "../types/Trip";
import type { TripStatus } from "../types/TripStatus";

const API_URL = import.meta.env.VITE_API_URL;

// What the API sends and receives (database column names)
type ApiTrip = {
  id: string;
  destination: string;
  country: string;
  start_date: string;
  end_date: string;
  budget: string;
  status: TripStatus;
};

function toTrip(apiTrip: ApiTrip): Trip {
  return {
    id: apiTrip.id,
    destination: apiTrip.destination,
    country: apiTrip.country,
    startDate: apiTrip.start_date,
    endDate: apiTrip.end_date,
    budget: Number(apiTrip.budget),
    status: apiTrip.status,
  };
}

function toApiBody(trip: Trip) {
  return {
    destination: trip.destination,
    country: trip.country,
    start_date: trip.startDate,
    end_date: trip.endDate,
    budget: String(trip.budget),
    status: trip.status,
  };
}

export async function getTrips(): Promise<Trip[]> {
  const response = await fetch(`${API_URL}/trips`);
  if (!response.ok) {
    throw new Error(`Could not load trips (${response.status})`);
  }
  const data: ApiTrip[] = await response.json();
  return data.map(toTrip);
}

export async function createTrip(trip: Trip): Promise<Trip> {
  const response = await fetch(`${API_URL}/trips`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(toApiBody(trip)),
  });
  if (!response.ok) {
    throw new Error(`Could not save the trip (${response.status})`);
  }
  return toTrip(await response.json());
}

export async function updateTrip(trip: Trip): Promise<Trip> {
  const response = await fetch(`${API_URL}/trips/${trip.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(toApiBody(trip)),
  });
  if (!response.ok) {
    throw new Error(`Could not update the trip (${response.status})`);
  }
  return toTrip(await response.json());
}

export async function removeTrip(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/trips/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(`Could not delete the trip (${response.status})`);
  }
}

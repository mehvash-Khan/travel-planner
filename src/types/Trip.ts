import type { TripStatus } from "./TripStatus";

export type Trip = {
  id: string;
  destination: string;
  country: string;
  startDate: string;
  endDate: string;
  budget: number;
  status: TripStatus;
};

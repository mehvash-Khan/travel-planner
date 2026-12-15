import type { Trip } from "../types/Trip";

export const start: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
};

export const end: Intl.DateTimeFormatOptions = {
  day: "numeric",
  year: "numeric",
  month: "short",
  timeZone: "UTC",
};

export const trips: Trip[] = [
  {
    id: "1",
    destination: "Cairo",
    country: "Egypt",
    startDate: "2026-11-02",
    endDate: "2026-11-09",
    budget: 6500,
    status: "completed",
  },
  {
    id: "2",
    destination: "Muscat",
    country: "Oman",
    startDate: "2026-12-26",
    endDate: "2026-12-29",
    budget: 2500,
    status: "booked",
  },
  {
    id: "3",
    destination: "Tbilisi",
    country: "Georgia",
    startDate: "2027-03-14",
    endDate: "2027-03-20",
    budget: 5000,
    status: "booked",
  },
  {
    id: "4",
    destination: "Istanbul",
    country: "Turkey",
    startDate: "2027-05-08",
    endDate: "2027-05-15",
    budget: 7000,
    status: "planning",
  },
  {
    id: "5",
    destination: "Tokyo",
    country: "Japan",
    startDate: "2027-10-01",
    endDate: "2027-10-12",
    budget: 15000,
    status: "planning",
  },
];

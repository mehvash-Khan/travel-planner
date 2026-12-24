import { createContext, useContext, useState } from "react";

export type Currency = "AED" | "USD" | "EUR" | "INR";
export type CurrencyContextValue = {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
};
export const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export default function CurrencyContextProvider({ children }) {
  const [currency, setCurrency] = useState("AED" as Currency);
  return (
    <CurrencyContext value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext>
  );
}

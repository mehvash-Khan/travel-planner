import { createContext, useContext } from "react";

export type Currency = "AED" | "USD" | "EUR" | "INR";

export type CurrencyContextValue = {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
};

export const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "AED",
  setCurrency() {},
});

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used inside CurrencyProvider");
  }
  return context;
}

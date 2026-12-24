import { createContext, useContext, useState } from "react";
import { CurrencyContext, type Currency } from "./CurrencyContext";

export default function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState("AED" as Currency);
  return (
    <CurrencyContext value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext>
  );
}

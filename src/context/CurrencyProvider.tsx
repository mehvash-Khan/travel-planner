import { useState } from "react";
import { CurrencyContext, type Currency } from "./CurrencyContext";

export default function CurrencyProvider({ children }: { children: any }) {
  const [currency, setCurrency] = useState("AED" as Currency);
  return (
    <CurrencyContext value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext>
  );
}

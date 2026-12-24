import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CurrencyContextProvider from "./context/CurrencyContext.tsx";

const client = new QueryClient();
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <CurrencyContextProvider>
          <App />
        </CurrencyContextProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);

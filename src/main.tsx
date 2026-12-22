import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "@/App";
import { loadTracking } from "@/lib/load-tracking";
import "@/styles/index.css";

loadTracking();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

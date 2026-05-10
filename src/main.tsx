import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Hello from "./HelloWorld.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Hello />
  </StrictMode>,
);

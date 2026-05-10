import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Container from "./Container.tsx";
import Counter from "./Counter.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Container>
      <Counter />
      <Counter />
    </Container>
  </StrictMode>,
);

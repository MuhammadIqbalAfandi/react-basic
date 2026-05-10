import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Hello from "./HelloWorld.tsx";
import Container from "./Container.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Container>
      <Hello />
    </Container>
  </StrictMode>,
);

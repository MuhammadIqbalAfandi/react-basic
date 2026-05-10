import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Container from "./Container.tsx";
import Task from "./Tasks/Task.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Container>
      <Task />
    </Container>
  </StrictMode>,
);

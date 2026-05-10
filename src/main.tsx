import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Todo from "./TodoList/TodoList.tsx";
import Container from "./Container.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Container>
      <Todo />
    </Container>
  </StrictMode>,
);

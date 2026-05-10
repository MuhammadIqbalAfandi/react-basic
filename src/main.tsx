import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Todo from "./TodoList/TodoList.tsx";
import Container from "./Container.tsx";
import AlertButton from "./Button/AlertButton.tsx";
import MyButton from "./Button/MyButton.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Container>
      <Todo />
      <AlertButton text="Click me" message="Hello how are you" />
      <MyButton text="Ask me" handler={() => alert("What are you?")} />
    </Container>
  </StrictMode>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Todo from "./TodoList/TodoList.tsx";
import Container from "./Container.tsx";
import AlertButton from "./Components/Button/AlertButton.tsx";
import MyButton from "./Components/Button/MyButton.tsx";
import Toolbar from "./Components/Toolbar.tsx";
import SearchForm from "./Components/SearhForm.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Container>
      <Toolbar
        handler={(e) => {
          e.stopPropagation();
          alert("Toolbar clicked!");
        }}
      />
      <SearchForm
        onClick={(e) => {
          e.preventDefault();
          alert("Waiting for result");
        }}
      />
      <Todo />
      <AlertButton text="Click me" message="Hello how are you" />
      <MyButton text="Ask me" handler={() => alert("What are you?")} />
    </Container>
  </StrictMode>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Container from "./Container.tsx";
import ContactForm from "./Contacts/ContactForm.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Container>
      <ContactForm />
    </Container>
  </StrictMode>,
);

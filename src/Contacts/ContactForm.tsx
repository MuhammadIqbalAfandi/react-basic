import { useState } from "react";

type Contact = {
  name: string;
  message: string;
};

const initialValues: Contact = {
  name: "",
  message: "",
};

export default function ContactForm() {
  const [contact, setContact] = useState<Contact>(initialValues);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setContact({
      ...contact,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <main>
      <form>
        <input
          type="text"
          placeholder="name"
          name="name"
          value={contact.name}
          onChange={handleChange}
        />
        <br />
        <input
          type="text"
          placeholder="message"
          name="message"
          value={contact.message}
          onChange={handleChange}
        />
      </form>

      <h1>Contact Detail</h1>
      <p>Name: {contact.name}</p>
      <p>Message: {contact.message}</p>
    </main>
  );
}

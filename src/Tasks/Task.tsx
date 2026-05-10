import React, { useState } from "react";
import { useImmer } from "use-immer";

export default function Task() {
  const [item, setItem] = useState<string>("");
  const [items, setItems] = useImmer<string[]>([]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setItem(e.target.value);
  }

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    setItems((draft) => {
      draft.push(item);
    });

    setItem("");
  }

  return (
    <div>
      <h1>Create Task</h1>

      <form>
        <input
          type="text"
          placeholder="Task name"
          name="newtask"
          value={item}
          onChange={handleChange}
        />
        <button onClick={handleClick}>Add</button>
      </form>

      <h2>List Task</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

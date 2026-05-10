import React, { useState } from "react";
import { useImmer } from "use-immer";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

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
      <TaskForm
        item={item}
        handleChange={handleChange}
        handleClick={handleClick}
      />
      <TaskList items={items} />
    </div>
  );
}

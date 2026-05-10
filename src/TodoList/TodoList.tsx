import Todo from "./Todo.tsx";

export default function TodoList() {
  return (
    <ul>
      <Todo text="HTML" isCompleted={true} />
      <Todo text="CSS" isCompleted={true} />
      <Todo text="JavaScript" isCompleted={true} />
      <Todo text="TypeScript" isCompleted={true} />
      <Todo text="React" isCompleted={false} />
    </ul>
  );
}

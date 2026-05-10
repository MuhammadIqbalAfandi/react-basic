import Todo from "./Todo.tsx";

export default function TodoList() {
  const data: { id: number; text: string; isCompleted: boolean }[] = [
    { id: 0, text: "HTML", isCompleted: true },
    { id: 1, text: "CSS", isCompleted: true },
    { id: 2, text: "JavaScript", isCompleted: true },
    { id: 3, text: "TypeScript", isCompleted: true },
    { id: 4, text: "React", isCompleted: false },
  ];

  return (
    <ul>
      {data.map((todo) => (
        <Todo key={todo.id} {...todo} />
      ))}
    </ul>
  );
}

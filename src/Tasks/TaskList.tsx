export default function TaskList({ items }: { items: string[] }) {
  return (
    <>
      <h2>List Task</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  );
}

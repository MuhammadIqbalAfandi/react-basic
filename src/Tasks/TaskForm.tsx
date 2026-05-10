export default function TaskForm({
  item,
  handleChange,
  handleClick,
}: {
  item: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <>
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
    </>
  );
}

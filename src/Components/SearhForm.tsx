export default function SearchForm({
  onClick,
}: {
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <form>
      <input type="text" placeholder="Search..." />
      <button onClick={onClick}>Search</button>
    </form>
  );
}

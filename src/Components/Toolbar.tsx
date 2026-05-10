export default function Toolbar({
  handler,
}: {
  handler: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  return (
    <div onClick={handler} style={{ backgroundColor: "aqua" }}>
      <button onClick={handler}>First</button>
      <button onClick={handler}>Second</button>
    </div>
  );
}

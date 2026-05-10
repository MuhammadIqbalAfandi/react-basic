export default function Todo({
  text,
  isCompleted,
}: {
  text: string;
  isCompleted: boolean;
}) {
  return (
    <li>
      {text} {isCompleted && "✅"}
    </li>
  );
}

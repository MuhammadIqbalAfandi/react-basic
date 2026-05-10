export default function MyButton({
  text,
  handler,
}: {
  text: string;
  handler: () => void;
}) {
  return <button onClick={handler}>{text}</button>;
}

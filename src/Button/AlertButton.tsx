export default function AlertButton({
  text,
  message,
}: {
  text: string;
  message: string;
}) {
  const handle = () => {
    alert(message);
  };

  return <button onClick={handle}>{text}</button>;
}

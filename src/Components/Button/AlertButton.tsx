export default function AlertButton({
  text,
  message,
}: {
  text: string;
  message: string;
}) {
  const handle = (e: React.MouseEvent<HTMLButtonElement>) => {
    console.info(e);
    alert(message);
  };

  return <button onClick={handle}>{text}</button>;
}

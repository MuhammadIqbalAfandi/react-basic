function HelloWorld() {
  return (
    <>
      <HeaderHelloWorld />
      <ParagraphHelloWorld />
    </>
  );
}

function HeaderHelloWorld() {
  const text: string = "Hello, World!";
  const titleStyle: React.CSSProperties = {
    color: "black",
    backgroundColor: "aqua",
  };

  return <h1 style={titleStyle}>{text.toLocaleUpperCase()}</h1>;
}

function ParagraphHelloWorld() {
  const text: string = "Yeaa, you are awesome!";

  return (
    <p style={{ color: "aqua", backgroundColor: "black" }}>
      {text.toLocaleUpperCase()}
    </p>
  );
}

export default HelloWorld;

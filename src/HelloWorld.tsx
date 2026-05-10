function HelloWorld() {
  const props = {
    textHeader: "Hello, World!",
    textParagraph: "Yeaa, you are awesome!",
  };

  return (
    <>
      <HeaderHelloWorld text="Hello World!" />
      <ParagraphHelloWorld {...props} />
    </>
  );
}

function HeaderHelloWorld({ text = "Hello, World!" }: { text: string }) {
  const titleStyle: React.CSSProperties = {
    color: "black",
    backgroundColor: "aqua",
  };

  return <h1 style={titleStyle}>{text.toLocaleUpperCase()}</h1>;
}

function ParagraphHelloWorld({
  textParagraph = "Yeaa, you are awesome!",
}: {
  textParagraph: string;
}) {
  return (
    <p style={{ color: "aqua", backgroundColor: "black" }}>
      {textParagraph.toLocaleUpperCase()}
    </p>
  );
}

export default HelloWorld;

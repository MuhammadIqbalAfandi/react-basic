import "./HelloWorld.css";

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
  return <h1 className="header">{text.toLocaleUpperCase()}</h1>;
}

function ParagraphHelloWorld({
  textParagraph = "Yeaa, you are awesome!",
}: {
  textParagraph: string;
}) {
  return <p className="paragraph">{textParagraph.toLocaleUpperCase()}</p>;
}

export default HelloWorld;

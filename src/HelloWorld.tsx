function HelloWorld() {
  return (
    <>
      <HeaderHelloWorld />
      <ParagraphHelloWorld />
    </>
  );
}

function HeaderHelloWorld() {
  return <h1>Hello, World!</h1>;
}

function ParagraphHelloWorld() {
  return <p>Yeaa, you are awesome!</p>;
}

export default HelloWorld;

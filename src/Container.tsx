export default function Container({ children }: { children: React.ReactNode }) {
  const containerStyle: React.CSSProperties = {
    fontSize: "2rem",
  };

  return (
    <>
      <header style={containerStyle}>React Basic</header>
      {children}
      <footer>
        <p style={containerStyle}>
          &copy; 2023 React Basic. All rights reserved.
        </p>
      </footer>
    </>
  );
}

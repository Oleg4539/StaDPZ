export default function Layout({ children }) {
  return (
    <div>
      <header>
        <h1>🎮 Matching Emojis</h1>
      </header>
      <main>{children}</main>
    </div>
  );
}
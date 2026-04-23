import CookiePopup from "./CookiePopup";

export default function Layout({ children }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>🎮 Matching Emojis</h1>
      {children}
      <CookiePopup />
    </div>
  );
}
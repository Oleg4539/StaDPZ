import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { GameSettingsProvider } from "./context/GameSettingsContext";
import "./styles/global.css";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GameSettingsProvider>
      <App />
    </GameSettingsProvider>
  </React.StrictMode>
);
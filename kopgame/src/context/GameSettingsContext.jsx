import { createContext, useState, useEffect } from "react";

export const GameSettingsContext = createContext();

export function GameSettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("gameSettings");
    return saved
      ? JSON.parse(saved)
      : { pairs: 4, difficulty: "normal" };
  });

  useEffect(() => {
    localStorage.setItem("gameSettings", JSON.stringify(settings));
  }, [settings]);

  return (
    <GameSettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </GameSettingsContext.Provider>
  );
}
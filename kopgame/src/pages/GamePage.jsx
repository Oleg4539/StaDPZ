import { useContext, useEffect } from "react";
import { GameSettingsContext } from "../context/GameSettingsContext";
import { useGame } from "../hooks/useGame";
import Board from "../components/Board";
import Modal from "../components/Modal";

export default function GamePage({ setPage }) {
  const { settings } = useContext(GameSettingsContext);
  const { cards, moves, flipCard, startGame, isFinished } = useGame(settings);

  useEffect(() => {
    startGame();
  }, [settings]);

  return (
    <div>
      <h2>Moves: {moves}</h2>

      <Board cards={cards} flipCard={flipCard} />

      {isFinished && (
        <Modal
          moves={moves}
          onRestart={startGame}
          onNext={() => setPage("start")}
        />
      )}
    </div>
  );
}
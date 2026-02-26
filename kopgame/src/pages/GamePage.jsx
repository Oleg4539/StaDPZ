import { useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { GameSettingsContext } from "../context/GameSettingsContext";
import { useGame } from "../hooks/useGame";
import Board from "../components/Board";
import Modal from "../components/Modal";

export default function GamePage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { settings } = useContext(GameSettingsContext);

  const { cards, moves, flipCard, startGame, isFinished } =
    useGame(settings);

  useEffect(() => {
    startGame();
  }, [settings]);

  return (
    <div>
      <h2>User ID: {userId}</h2>
      <h3>Moves: {moves}</h3>

      <Board cards={cards} flipCard={flipCard} />

      {isFinished && (
        <Modal
          moves={moves}
          onRestart={startGame}
          onNext={() => navigate(`/result/${userId}`)}
        />
      )}
    </div>
  );
}
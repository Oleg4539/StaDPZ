import { useGame } from "../hooks/useGame";
import Board from "../components/Board";

export default function GamePage({ setPage }) {
  const { cards, moves, startGame, flipCard } = useGame();

  return (
    <div>
      <h2>Game</h2>

      <p>Moves: {moves}</p>

      <button onClick={startGame}>
        Generate Cards
      </button>

      <Board cards={cards} flipCard={flipCard} />

      <br /><br />

      <button onClick={() => setPage("result")}>
        Finish
      </button>
    </div>
  );
}
export default function StartPage({ setPage }) {
  return (
    <div>
      <h2>Start Game</h2>
      <button onClick={() => setPage("game")}>
        Start
      </button>
    </div>
  );
}
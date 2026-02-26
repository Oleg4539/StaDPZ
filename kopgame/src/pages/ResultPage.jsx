export default function ResultPage({ setPage }) {
  return (
    <div>
      <h2>Results</h2>
      <p>Game finished!</p>

      <button onClick={() => setPage("start")}>
        Play Again
      </button>
    </div>
  );
}
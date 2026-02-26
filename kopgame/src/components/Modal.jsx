import { createPortal } from "react-dom";

export default function Modal({ moves, onRestart, onNext }) {
  return createPortal(
    <div className="modal-overlay">
      <div className="modal">
        <h2>Game Finished 🎉</h2>
        <p>Moves: {moves}</p>
        <button onClick={onRestart}>Restart</button>
        <button onClick={onNext}>New Game</button>
      </div>
    </div>,
    document.body
  );
}
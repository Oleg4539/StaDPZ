export default function EmojiCard({ card, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`card ${card.isMatched ? "matched" : ""}`}
    >
      {card.isFlipped || card.isMatched ? card.emoji : "❓"}
    </div>
  );
}
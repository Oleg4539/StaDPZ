export default function EmojiCard({ card, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        width: "80px",
        height: "80px",
        border: "1px solid white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "30px",
        cursor: "pointer",
        backgroundColor: card.isMatched ? "green" : "gray",
      }}
    >
      {card.isFlipped || card.isMatched ? card.emoji : "❓"}
    </div>
  );
}
import EmojiCard from "./EmojiCard";

export default function Board({ cards, flipCard }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 80px)", gap: "10px" }}>
      {cards.map((card) => (
        <EmojiCard
          key={card.id}
          card={card}
          onClick={() => flipCard(card.id)}
        />
      ))}
    </div>
  );
}
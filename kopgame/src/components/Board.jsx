import EmojiCard from "./EmojiCard";

export default function Board({ cards, flipCard }) {
  return (
    <div
      className="board"
      style={{
        gridTemplateColumns: `repeat(${Math.sqrt(cards.length)}, 80px)`
      }}
    >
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
/**
 * Renders the main game board with emoji cards.
 * @param {Object} props
 * @returns {JSX.Element}
 */



import EmojiCard from "./EmojiCard";

export default function Board({ cards, flipCard }) {
  const columns = cards.length
    ? Math.ceil(Math.sqrt(cards.length))
    : 1;

  return (
    <div
      className="board"
      style={{
        gridTemplateColumns: `repeat(${columns}, 80px)`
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
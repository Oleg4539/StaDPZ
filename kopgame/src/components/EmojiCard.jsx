/**
 * Displays a single emoji game card.
 * @param {Object} props
 * @param {string} props.emoji - Emoji shown on the card.
 * @param {boolean} props.isFlipped - Indicates whether the card is flipped.
 * @param {boolean} props.isMatched - Indicates whether the card is matched.
 * @param {Function} props.onClick - Click handler for card interaction.
 * @returns {JSX.Element}
 */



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
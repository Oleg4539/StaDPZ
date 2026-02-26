import { useState, useEffect } from "react";

export function useGame() {
  const [cards, setCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [flippedCards, setFlippedCards] = useState([]);

  function startGame() {
    const emojis = ["😀","😀","🔥","🔥","👻","👻","🚀","🚀"];

    const shuffled = [...emojis].sort(() => Math.random() - 0.5);

    const preparedCards = shuffled.map((emoji, index) => ({
      id: index,
      emoji,
      isFlipped: false,
      isMatched: false,
    }));

    setCards(preparedCards);
    setMoves(0);
    setFlippedCards([]);
  }

  function flipCard(id) {
    if (flippedCards.length === 2) return;

    const updatedCards = cards.map(card =>
      card.id === id && !card.isFlipped && !card.isMatched
        ? { ...card, isFlipped: true }
        : card
    );

    const flipped = updatedCards.find(card => card.id === id);
    if (!flipped || flipped.isMatched) return;

    setCards(updatedCards);
    setFlippedCards([...flippedCards, flipped]);
  }

  useEffect(() => {
    if (flippedCards.length === 2) {
      setMoves(prev => prev + 1);

      const [first, second] = flippedCards;

      if (first.emoji === second.emoji) {
        setCards(prev =>
          prev.map(card =>
            card.emoji === first.emoji
              ? { ...card, isMatched: true }
              : card
          )
        );
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setCards(prev =>
            prev.map(card =>
              card.id === first.id || card.id === second.id
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFlippedCards([]);
        }, 800);
      }
    }
  }, [flippedCards]);

  return {
    cards,
    moves,
    startGame,
    flipCard,
  };
}
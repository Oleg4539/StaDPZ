import { useState, useEffect } from "react";

export function useGame(settings) {
  const [cards, setCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [flipped, setFlipped] = useState([]);
  const [isFinished, setIsFinished] = useState(false);

  function generateCards() {
    const baseEmojis = ["😀","🔥","👻","🚀","🎃","🎮","🐱","🍕"];

    const selected = baseEmojis.slice(0, settings.pairs);
    const duplicated = [...selected, ...selected];

    const shuffled = [...duplicated].sort(() => Math.random() - 0.5);

    return shuffled.map((emoji, i) => ({
      id: i,
      emoji,
      isFlipped: false,
      isMatched: false,
    }));
  }

  function startGame() {
    setCards(generateCards());
    setMoves(0);
    setFlipped([]);
    setIsFinished(false);
  }

  function flipCard(id) {
    if (flipped.length === 2) return;

    const clicked = cards.find(c => c.id === id);
    if (!clicked || clicked.isFlipped || clicked.isMatched) return;

    const updated = cards.map(c =>
      c.id === id ? { ...c, isFlipped: true } : c
    );

    setCards(updated);
    setFlipped(prev => [...prev, clicked]);
  }

  useEffect(() => {
    if (flipped.length === 2) {
      setMoves(m => m + 1);
      const [a, b] = flipped;

      if (a.emoji === b.emoji) {
        setCards(prev =>
          prev.map(c =>
            c.emoji === a.emoji ? { ...c, isMatched: true } : c
          )
        );
        setFlipped([]);
      } else {
        setTimeout(() => {
          setCards(prev =>
            prev.map(c =>
              c.id === a.id || c.id === b.id
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlipped([]);
        }, settings.difficulty === "hard" ? 300 : 800);
      }
    }
  }, [flipped]);

  useEffect(() => {
    if (cards.length && cards.every(c => c.isMatched)) {
      setIsFinished(true);
    }
  }, [cards]);

  return { cards, moves, flipCard, startGame, isFinished };
}
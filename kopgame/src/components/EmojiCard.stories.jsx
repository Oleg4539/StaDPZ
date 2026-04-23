import EmojiCard from "./EmojiCard";

export default {
  title: "Components/EmojiCard",
  component: EmojiCard,
  argTypes: {
    onClick: { action: "clicked" },
  },
};

export const Default = {
  args: {
    card: {
      emoji: "😀",
      isFlipped: false,
      isMatched: false,
    },
  },
};

export const Flipped = {
  args: {
    card: {
      emoji: "🔥",
      isFlipped: true,
      isMatched: false,
    },
  },
};

export const Matched = {
  args: {
    card: {
      emoji: "🎯",
      isFlipped: true,
      isMatched: true,
    },
  },
};
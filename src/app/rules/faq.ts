export interface FaqItem {
  question: string;
  answer: string;
}

// Rendered on /rules and emitted as FAQPage structured data, so both always say the same thing.
export const faq: FaqItem[] = [
  {
    question: "What is the difference between Perudo, Dudo and Liar's Dice?",
    answer:
      "They are names for the same family of games. Dudo is the traditional South American game, Perudo is the name it is sold under in Europe, and Liar's Dice is the common English name.",
  },
  {
    question: "How many players do you need for Perudo?",
    answer:
      "Perudo is played with 2 to 6 players, each starting with 5 dice. It is most fun with 4 or more players.",
  },
  {
    question: "Do I need dice to play Perudo on peru.do?",
    answer:
      "No. Every player opens peru.do on their own phone, which rolls and hides their dice. You only need to sit together to bid.",
  },
  {
    question: "Are ones wild in Perudo?",
    answer:
      "Yes. Ones (Aces) count as any value, except during a Palifico round, when they only count as ones.",
  },
  {
    question: "What does Calza mean in Perudo?",
    answer:
      "Calza is a call that the current bid is exactly right. If it is, the caller gains a die (up to five); if not, the caller loses a die.",
  },
  {
    question: "What is Palifico in Perudo?",
    answer:
      "Palifico is the round that starts when a player is down to their last die. Aces are not wild, and bids may only raise the quantity, not the value.",
  },
  {
    question: "How do you win Perudo?",
    answer:
      "Players lose a die for every lost challenge. A player with no dice left is out, and the last player with dice wins.",
  },
];

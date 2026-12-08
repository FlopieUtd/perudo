import type { ArticleContent } from "../types/content";

export const liarsDice: ArticleContent = {
  title: "Liar's Dice Online - Play Free with Friends, No Dice Needed",
  description:
    "Play Liar's Dice with friends using only your phones. Learn the rules in a minute, then play for free on peru.do. No dice, no app, no sign-up.",
  h1: "Liar's Dice: Play Online with Friends",
  sections: [
    {
      blocks: [
        {
          p: "Liar's Dice is a bluffing game for two or more players. Everyone rolls dice in secret, then players take turns guessing how many dice of a certain value are on the whole table. Raise the guess or call the last player a liar: whoever is wrong loses a die.",
        },
        {
          p: "On peru.do you can play it without any dice. Every player opens the site on their phone, taps **Roll**, and keeps their screen hidden. The bidding happens around the table, just like with real cups and dice.",
        },
      ],
    },
    {
      heading: "Liar's Dice, Perudo and Dudo",
      blocks: [
        {
          p: "Liar's Dice is the English name for a family of dice games from South America. The best-known version is **Perudo**, also called **Dudo**, where every player has their own cup of five dice and bids on all the dice in play. That is the version peru.do is made for.",
        },
        {
          p: "Another version, sometimes also called Liar's Dice, uses a single hand of five poker dice that is passed from player to player. Its rules are quite different.",
        },
      ],
    },
    {
      heading: "How to play Liar's Dice in one minute",
      blocks: [
        {
          ul: [
            "Every player starts with 5 dice and rolls them in secret.",
            'The first player bids on the total across all players, for example "**four threes**".',
            "Ones are wild and count as any value.",
            "The next player either raises the bid (more dice, or the same number with a higher value) or calls **Dudo** to challenge it.",
            "On a challenge, everyone reveals. If the bid was too high, the bidder loses a die; otherwise the challenger does.",
            "The last player with dice left wins.",
          ],
        },
        {
          p: "Want the details on bidding Aces, the exact-call Calza and the last-die Palifico round? Read the [full Perudo rules](/rules).",
        },
      ],
    },
    {
      heading: "How to play on peru.do",
      blocks: [
        {
          ul: [
            "Sit together and have every player open peru.do on their own phone.",
            "Everyone taps **Roll** and looks at their dice without showing anyone.",
            "Bid out loud around the table. When a challenge is made, everyone shows their screen.",
            "The losing player taps **-** to remove a die, and everyone rolls again for the next round.",
          ],
        },
        {
          p: "It is free, there are no ads, and there is nothing to install or sign up for.",
        },
      ],
    },
  ],
  faqHeading: "Frequently Asked Questions",
  faq: [
    {
      question: "Is Liar's Dice the same as Perudo?",
      answer:
        "Yes, in its most common form. Perudo (or Dudo) is the South American version of Liar's Dice in which every player has their own five dice and bids on all dice in play.",
    },
    {
      question: "Can I play Liar's Dice online without dice?",
      answer:
        "Yes. On peru.do every player uses their phone as their cup and dice, so you only need to be in the same room. It is free and needs no app or account.",
    },
    {
      question: "How many people can play Liar's Dice?",
      answer:
        "Liar's Dice works with 2 or more players. With five dice each, 2 to 6 players is the classic range.",
    },
    {
      question: "Are ones wild in Liar's Dice?",
      answer:
        "In the Perudo rules used on peru.do, ones count as any value, except in the Palifico round when a player is down to their last die.",
    },
  ],
  playCta: "Play Liar's Dice!",
};

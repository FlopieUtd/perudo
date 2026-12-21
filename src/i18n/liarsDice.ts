import type { ArticleContent } from "../types/content";

export const liarsDice: ArticleContent = {
  title: "Liar's Dice Online - Play Free with Friends, No Dice Needed",
  description:
    "How to play Liar's Dice: full rules, bidding examples and strategy. Then play for free with friends on peru.do, using your phones as dice. No app, no sign-up.",
  h1: "Liar's Dice: Rules and How to Play Online with Friends",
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
          p: "Liar's Dice is the English name for a family of dice games from South America. The best-known version is **Perudo**, also called **Dudo**, where every player has their own cup of five dice and bids on all the dice in play. That is the version peru.do is made for, and the one explained on this page.",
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
          p: "The sections below explain each rule in detail, with examples.",
        },
      ],
    },
    {
      heading: "Liar's Dice rules: a round step by step",
      blocks: [
        {
          ul: [
            "Each player gets five dice and a cup. With 2 to 6 players there are 10 to 30 dice on the table at the start.",
            "Everyone shakes their cup, slams it down and looks only at their own dice.",
            'The starting player names a quantity and a face value, such as "three fives". The bid is about all dice on the table, including the ones you cannot see.',
            "Going clockwise, each player must either make a higher bid or challenge the last bid by calling **Dudo**.",
            "After a challenge, all cups are lifted and the dice showing the bid value are counted, with ones added in because they are wild.",
            "Whoever was wrong puts one die aside for the rest of the game, and that player starts the next round.",
          ],
        },
      ],
    },
    {
      heading: "How to raise a bid",
      blocks: [
        {
          p: 'A new bid must be higher than the last one. You can raise the quantity, the face value, or both. When you raise the quantity, you may also choose any lower face. After "three fives", these are all valid:',
        },
        {
          ul: [
            '"three sixes": same quantity, higher face.',
            '"four fives": higher quantity, same face.',
            '"four twos": higher quantity, so any face is allowed.',
          ],
        },
        {
          p: '"Three fours" is not valid, because it lowers the face without raising the quantity.',
        },
      ],
    },
    {
      heading: "Ones are wild",
      blocks: [
        {
          p: 'Ones, also called Aces (shown as {ace} on peru.do), count as whatever face is being bid. If the bid is "five fours" and the table shows three fours and two ones, the bid is correct.',
        },
        {
          p: "You can also bid on Aces themselves. Because Aces are only ever ones, an Aces bid may halve the quantity, rounded up:",
        },
        {
          ul: [
            '"two Aces" can follow "four sixes".',
            'To go back to a normal face after an Aces bid, double the Aces and add one. After "two Aces", the next normal bid must be at least "five" of something, such as "five threes".',
          ],
        },
      ],
    },
    {
      heading: "Calling Dudo (the challenge)",
      blocks: [
        {
          p: '"Dudo" is Spanish for "I doubt it". When you call it, everyone reveals and the bid value is counted, ones included.',
        },
        {
          ul: [
            "If there are fewer dice than the bid said, the bidder loses a die.",
            "If there are as many or more, the challenger loses a die.",
          ],
        },
        {
          p: 'Example: four players, 20 dice. The bid is "seven fours". After the reveal there are four fours and two ones, so six in total. The bid was too high, and the player who bid "seven fours" loses a die.',
        },
      ],
    },
    {
      heading: "Calza: calling an exact bid",
      blocks: [
        {
          p: 'Instead of challenging, any player except the one who just bid can call **Calza** ("it fits") when they think the bid is exactly right. Everyone reveals:',
        },
        {
          ul: [
            "If the count matches the bid exactly, the caller gets a die back, up to a maximum of five.",
            "If it does not match, the caller loses a die.",
          ],
        },
        {
          p: "Calza is risky, but it is the only way to win back a lost die.",
        },
      ],
    },
    {
      heading: "The last die: Palifico",
      blocks: [
        {
          p: "When a player drops to their last die, the next round is a **Palifico** round. That player starts the bidding, and two rules change for the round:",
        },
        {
          ul: [
            'Ones are not wild. A bid of "three fives" only counts actual fives.',
            "Once the first bid is made, players may raise the quantity but not change the face.",
          ],
        },
        {
          p: "A player who loses their last die is out. The last player with dice left wins the game. For a compact version of all rules, see the [Perudo rules page](/rules).",
        },
      ],
    },
    {
      heading: "Liar's Dice strategy: how many dice to expect",
      blocks: [
        {
          p: "Each die you cannot see has a 1 in 3 chance of counting for a normal bid: it either shows that face or shows a one. So a quick estimate for any face is your own matching dice plus a third of everyone else's dice.",
        },
        {
          p: 'Example: you hold two fours and a one, and there are 15 other dice on the table. You can expect about 3 + 5 = **8 fours**. A bid of "seven fours" is likely safe, while "ten fours" is probably a bluff.',
        },
        {
          ul: [
            "For an Aces bid, count your own ones plus a sixth of the other dice, because only ones count.",
            "In a Palifico round, ones are not wild, so use a sixth for every face.",
            "Bidding on a face you hold yourself is the safest way to raise, because part of the count is already in your cup.",
            "Watch which faces other players keep raising. Someone who sticks to the same face is often holding several of them.",
            "As dice leave the game, the counts drop quickly. A bid that was safe with 25 dice can be a bluff with 12.",
          ],
        },
      ],
    },
    {
      heading: "Pirate dice: Liar's Dice in Pirates of the Caribbean",
      blocks: [
        {
          p: "Many people first saw Liar's Dice in the film Pirates of the Caribbean: Dead Man's Chest, where Will Turner plays it against Davy Jones aboard the Flying Dutchman. As in Perudo, each player in the film has a cup of five dice and bids on all the dice on the table.",
        },
        {
          p: 'If you know it as "pirate dice", the rules on this page are the ones to use, and you can play it with friends on peru.do.',
        },
      ],
    },
    {
      heading: "A Liar's Dice roller on your phone",
      blocks: [
        {
          p: "peru.do works as a Liar's Dice roller for the whole table. Each player's dice are rolled on their own phone, and only that player can see them.",
        },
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
    {
      question: "What happens when you call Dudo in Liar's Dice?",
      answer:
        "Everyone reveals their dice and the bid value is counted, ones included. If there are fewer than bid, the bidder loses a die; otherwise the challenger loses a die.",
    },
    {
      question: "What are the odds in Liar's Dice?",
      answer:
        "Each hidden die has a 1 in 3 chance of counting for a normal bid, because it can show the face or a wild one. Add your own matching dice to a third of the other dice for a quick estimate.",
    },
    {
      question: "Is pirate dice the same as Liar's Dice?",
      answer:
        "Yes. The dice game played in Pirates of the Caribbean: Dead Man's Chest is Liar's Dice, with a cup of five dice per player and bids on all dice on the table.",
    },
    {
      question: "Is there a Liar's Dice roller for phones?",
      answer:
        "Yes. peru.do rolls each player's dice privately on their own phone in the browser, so a group can play Liar's Dice without real dice or an app.",
    },
  ],
  playCta: "Play Liar's Dice!",
};

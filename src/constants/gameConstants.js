export const faceValues = [1, 6, 2, 5, 3, 4]; // +X, -X, +Y, -Y, +Z, -Z

// Ways to roll each sum with two dice (out of 36)
export const waysToRoll = {
  2: 1,
  3: 2,
  4: 3,
  5: 4,
  6: 5,
  7: 6,
  8: 5,
  9: 4,
  10: 3,
  11: 2,
  12: 1,
};

// Pair-based betting. Each multiplier is about 0.96 / chance, so every bet
// returns about 96% of the stake on average (RTP), like a real-money game.
export const bettingPairs = [
  { name: "2 or 12", sums: [2, 12], multiplier: 17.25 }, // 2/36, RTP 95.8%
  { name: "3 or 11", sums: [3, 11], multiplier: 8.6 }, // 4/36, RTP 95.6%
  { name: "4 or 10", sums: [4, 10], multiplier: 5.75 }, // 6/36, RTP 95.8%
  { name: "5 or 9", sums: [5, 9], multiplier: 4.3 }, // 8/36, RTP 95.6%
  { name: "6, 7, 8", sums: [6, 7, 8], multiplier: 2.15 }, // 16/36, RTP 95.6%
];

// Chance of a pair coming up, from the ways to roll each of its sums
export const chanceOf = (pair) =>
  pair.sums.reduce((total, sum) => total + waysToRoll[sum], 0) / 36;
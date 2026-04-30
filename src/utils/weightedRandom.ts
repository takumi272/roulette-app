import type { Prize } from '../types';

export function weightedRandom(prizes: Prize[]): Prize {
  const random = Math.random();
  let cumulative = 0;

  for (const prize of prizes) {
    cumulative += prize.probability;
    if (random <= cumulative) {
      return prize;
    }
  }

  return prizes[prizes.length - 1];
}

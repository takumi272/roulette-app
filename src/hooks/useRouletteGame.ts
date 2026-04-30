import { useState } from 'react';
import type { Prize, GamePhase } from '../types';
import { PRIZES } from '../constants/prizes';
import { weightedRandom } from '../utils/weightedRandom';
import { useLocalStorage } from './useLocalStorage';

export function useRouletteGame() {
  const [played, setPlayed] = useLocalStorage<boolean>('roulette_played', false);
  const [storedResult, setStoredResult] = useLocalStorage<Prize | null>('roulette_result', null);
  const [phase, setPhase] = useState<GamePhase>(played ? 'result' : 'idle');
  const [result, setResult] = useState<Prize | null>(storedResult);

  function spin() {
    if (played || phase !== 'idle') return;

    const winner = weightedRandom(PRIZES);
    setResult(winner);
    setPhase('spinning');
  }

  function onSpinComplete() {
    setPlayed(true);
    setStoredResult(result);
    setPhase('result');
  }

  const winningIndex = result ? PRIZES.findIndex(p => p.amount === result.amount) : -1;

  return {
    phase,
    result,
    hasPlayed: played,
    spin,
    onSpinComplete,
    winningIndex,
  };
}

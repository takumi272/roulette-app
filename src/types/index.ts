export interface Prize {
  color: string;
  amount: number;
  label: string;
  probability: number;
}

export type GamePhase = 'idle' | 'spinning' | 'result';

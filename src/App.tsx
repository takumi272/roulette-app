import { useRouletteGame } from './hooks/useRouletteGame';
import { RouletteWheel } from './components/RouletteWheel';
import { SpinButton } from './components/SpinButton';
import { Legend } from './components/Legend';
import { ResultScreen } from './components/ResultScreen';

function App() {
  const { phase, result, spin, onSpinComplete, winningIndex } = useRouletteGame();

  if (phase === 'result' && result) {
    return <ResultScreen prize={result} />;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-svh px-4 py-8">
      <p className="text-sm text-gray-400 mb-1">フォロワー限定 ハズレなし全員当選ルーレット</p>
      <p className="text-sm text-gold mb-1">実績は</p>
      <p className="text-base text-gray-200 mb-8">プロフィールのハイライトを見てね</p>

      <RouletteWheel
        isSpinning={phase === 'spinning'}
        winningIndex={winningIndex}
        onSpinComplete={onSpinComplete}
      />

      <Legend />

      <div className="mt-10">
        <SpinButton
          onClick={spin}
          disabled={phase !== 'idle'}
          spinning={phase === 'spinning'}
        />
      </div>

      <p className="text-xs text-gray-500 mt-4">※ お一人様一回限りとなっております</p>
    </div>
  );
}

export default App;

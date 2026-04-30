import { PRIZES } from '../constants/prizes';

export function Legend() {
  return (
    <div className="grid grid-cols-2 gap-x-12 gap-y-2 mt-6">
      {PRIZES.map((prize) => (
        <div key={prize.amount} className="flex items-center gap-3">
          <span
            className="w-5 h-5 rounded-sm flex-shrink-0"
            style={{ backgroundColor: prize.color }}
          />
          <span className="text-sm text-gray-200" style={{ fontFamily: '"Noto Serif JP", serif' }}>
            {prize.label}
          </span>
        </div>
      ))}
    </div>
  );
}

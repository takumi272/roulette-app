import { LINE_URL } from '../constants/prizes';

export function LineButton() {
  return (
    <a
      href={LINE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block w-64 py-4 text-center text-white font-bold text-lg rounded-lg
        bg-line-green hover:opacity-90 transition-opacity duration-200"
      style={{ fontFamily: '"Noto Serif JP", serif' }}
    >
      LINEで友だち追加
    </a>
  );
}

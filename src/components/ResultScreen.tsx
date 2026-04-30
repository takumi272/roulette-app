import { motion } from 'framer-motion';
import type { Prize } from '../types';
import { LineButton } from './LineButton';
import { ConfettiOverlay } from './ConfettiOverlay';

interface ResultScreenProps {
  prize: Prize;
}

export function ResultScreen({ prize }: ResultScreenProps) {
  return (
    <>
      <ConfettiOverlay />
      <motion.div
        className="w-full max-w-sm mx-auto px-4 py-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Card with corner brackets */}
        <div className="relative border border-gold/20 rounded-sm p-8 bg-dark-green/50">
          {/* Corner brackets */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-gold" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-gold" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-gold" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-gold" />

          <div className="text-center">
            <p className="text-sm text-gray-300 mb-1">フォロワー限定</p>
            <p className="text-sm text-gray-300 mb-4">ハズレなし全員当選ルーレット</p>

            {/* Celebration emoji */}
            <div className="text-5xl mb-4">🎊</div>

            <h2
              className="text-2xl font-bold mb-1"
              style={{ color: '#C5A03F', fontFamily: '"Noto Serif JP", serif' }}
            >
              Congratulations
            </h2>
            <p className="text-lg mb-1">おめでとうございます</p>
            <p className="text-sm text-gray-400 mb-6">実績はプロフィールのハイライトを見てね</p>

            {/* Prize amount */}
            <div className="border border-gold/30 rounded-sm py-6 px-4 mb-6">
              <p
                className="text-4xl font-black"
                style={{ color: '#C5A03F', fontFamily: '"Noto Serif JP", serif' }}
              >
                {prize.label}
              </p>
              <p className="text-sm text-gray-300 mt-1">当選</p>
            </div>

            <div className="border-t border-gold/20 pt-6 mb-6">
              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                📸 この画面のスクリーンショットと
                <br />
                インスタグラムのユーザー名を
                <br />
                下記のLINEに送信してください。
              </p>

              <LineButton />

              <p className="text-xs text-gray-500 mt-3">※ 24時間以内にスタッフが対応いたします。</p>
            </div>

            <div className="border-t border-gold/20 pt-4">
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                参加済み
              </div>
              <p className="text-xs text-gray-500 mt-1">お一人様一回限りとなっております</p>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}

import { motion } from 'framer-motion';

const CONFETTI = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  emoji: ['🎉', '🎊', '✨', '💰', '🥳'][i % 5],
  x: Math.random() * 100,
  y: Math.random() * 60 + 20,
  delay: Math.random() * 0.5,
  rotate: Math.random() * 360,
}));

export function ConfettiOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {CONFETTI.map((c) => (
        <motion.div
          key={c.id}
          className="absolute text-2xl"
          style={{ left: `${c.x}%`, top: `${c.y}%` }}
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: c.rotate }}
          transition={{ delay: c.delay, duration: 0.6, ease: 'easeOut' }}
        >
          {c.emoji}
        </motion.div>
      ))}
    </div>
  );
}

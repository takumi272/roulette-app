import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PRIZES } from '../constants/prizes';
import { buildSegments, calculateTargetRotation } from '../utils/wheelGeometry';
import { Pointer } from './Pointer';

interface RouletteWheelProps {
  isSpinning: boolean;
  winningIndex: number;
  onSpinComplete: () => void;
}

const segments = buildSegments(PRIZES);

export function RouletteWheel({ isSpinning, winningIndex, onSpinComplete }: RouletteWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState(0);
  const [spinDuration] = useState(() => 3 + Math.random() * 2);
  const hasTriggeredSpin = useRef(false);

  // Draw wheel on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const displaySize = 320;
    canvas.width = displaySize * dpr;
    canvas.height = displaySize * dpr;
    canvas.style.width = `${displaySize}px`;
    canvas.style.height = `${displaySize}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(dpr, dpr);

    const center = displaySize / 2;
    const radius = center - 8;

    // Draw segments
    for (const seg of segments) {
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, radius, seg.startAngle - Math.PI / 2, seg.endAngle - Math.PI / 2);
      ctx.closePath();
      ctx.fillStyle = seg.prize.color;
      ctx.fill();

      // Segment border
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(seg.midAngle - Math.PI / 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold ${displaySize * 0.038}px "Noto Serif JP", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(seg.prize.label, radius * 0.65, 0);
      ctx.restore();
    }

    // Gold border
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#C5A03F';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Outer gold ring
    ctx.beginPath();
    ctx.arc(center, center, radius + 4, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(197, 160, 63, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Center dot
    ctx.beginPath();
    ctx.arc(center, center, 12, 0, 2 * Math.PI);
    ctx.fillStyle = '#8B7355';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(center, center, 5, 0, 2 * Math.PI);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
  }, []);

  // Trigger spin when isSpinning changes to true
  useEffect(() => {
    if (isSpinning && winningIndex >= 0 && !hasTriggeredSpin.current) {
      hasTriggeredSpin.current = true;
      const targetRotation = calculateTargetRotation(winningIndex, segments, rotation);
      setRotation(targetRotation);
    }
  }, [isSpinning, winningIndex, rotation]);

  return (
    <div className="relative inline-block">
      <Pointer />
      <motion.div
        animate={{ rotate: rotation }}
        transition={{
          duration: isSpinning ? spinDuration : 0,
          ease: [0.15, 0.85, 0.35, 1.0],
        }}
        onAnimationComplete={() => {
          if (isSpinning) {
            onSpinComplete();
          }
        }}
      >
        <canvas ref={canvasRef} className="block" />
      </motion.div>
    </div>
  );
}

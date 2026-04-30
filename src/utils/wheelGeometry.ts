import type { Prize } from '../types';

export interface Segment {
  prize: Prize;
  startAngle: number;
  endAngle: number;
  midAngle: number;
}

const MIN_VISUAL_ANGLE = 0.14; // ~8 degrees in radians

export function buildSegments(prizes: Prize[]): Segment[] {
  const rawAngles = prizes.map(p => p.probability * 2 * Math.PI);

  // Enforce minimum visual angle for tiny segments
  let deficit = 0;
  let surplusTotal = 0;
  for (let i = 0; i < rawAngles.length; i++) {
    if (rawAngles[i] < MIN_VISUAL_ANGLE) {
      deficit += MIN_VISUAL_ANGLE - rawAngles[i];
      rawAngles[i] = MIN_VISUAL_ANGLE;
    } else {
      surplusTotal += rawAngles[i];
    }
  }

  if (deficit > 0) {
    for (let i = 0; i < rawAngles.length; i++) {
      if (rawAngles[i] > MIN_VISUAL_ANGLE) {
        rawAngles[i] -= deficit * (rawAngles[i] / surplusTotal);
      }
    }
  }

  const segments: Segment[] = [];
  let currentAngle = 0;

  for (let i = 0; i < prizes.length; i++) {
    const sweep = rawAngles[i];
    segments.push({
      prize: prizes[i],
      startAngle: currentAngle,
      endAngle: currentAngle + sweep,
      midAngle: currentAngle + sweep / 2,
    });
    currentAngle += sweep;
  }

  return segments;
}

export function calculateTargetRotation(
  winningIndex: number,
  segments: Segment[],
  currentRotation: number,
): number {
  const seg = segments[winningIndex];
  const targetRadians = 2 * Math.PI - seg.midAngle;
  const targetDeg = (targetRadians * 180) / Math.PI;

  const extraRotations = (3 + Math.floor(Math.random() * 3)) * 360;
  const segSweepDeg = ((seg.endAngle - seg.startAngle) * 180) / Math.PI;
  const jitter = (Math.random() - 0.5) * segSweepDeg * 0.6;

  return currentRotation + extraRotations + targetDeg + jitter;
}

import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { palette } from './theme';
/** Wrench in a blueprint ring: the FixFirst mark. Fill 0..1 sweeps the safety yellow arc. */
export function WrenchMark({ size = 56, fill = 0.6 }: { size?: number; fill?: number }) {
  const r = 26; const c = 2 * Math.PI * r;
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Circle cx={32} cy={32} r={30} fill={palette.navy} />
      <Circle cx={32} cy={32} r={r} stroke={palette.gridLine} strokeWidth={3} fill="none" />
      <Circle cx={32} cy={32} r={r} stroke={palette.yellow} strokeWidth={3} fill="none"
        strokeDasharray={String(c)} strokeDashoffset={String(c * (1 - Math.max(0, Math.min(1, fill))))}
        strokeLinecap="round" transform="rotate(-90 32 32)" />
      <Path d="M40 20a8 8 0 1 0 6 12L32 46a4.5 4.5 0 0 1-6.4-6.4L39.6 26A8 8 0 0 0 40 20z" fill={palette.paper} />
      <Rect x={20} y={44} width={24} height={3} rx={1.5} fill={palette.teal} />
    </Svg>
  );
}
/** Backwards compatible alias for shared screens (welcome). */
export const LoopMark = WrenchMark;

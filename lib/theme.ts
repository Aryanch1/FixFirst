import { useWindowDimensions } from 'react-native';
/**
 * FixFirst design tokens.
 * Identity: blueprint workshop. Deep blueprint navy #0F2A44, safety
 * yellow #FFC531, warm paper #F7F3EA, teal accent #0E7C86. Display
 * face Archivo 700/800 via @expo-google-fonts/archivo, a family not
 * used by the previous app (HeatShield used Space Grotesk).
 * Deliberately unlike HeatShield (sand/orange, sun arc hero, flat
 * slate bottom dock): FixFirst uses top segmented tabs, a typographic
 * hero over a blueprint grid, an urgency gauge, dashed blueprint
 * borders and ticket stub cards, and a wrench tightening refresh.
 */
export const palette = {
  navy: '#0F2A44', navyDeep: '#081B2E', navySoft: '#DCE7F2',
  yellow: '#FFC531', yellowDeep: '#9A6B00', yellowSoft: '#FFF1CF',
  paper: '#F7F3EA', ground: '#F7F3EA', groundDeep: '#EFE7D6',
  surface: '#FFFFFF', surfaceSoft: '#EFE7D6',
  teal: '#0E7C86', tealDeep: '#0A4A52', tealSoft: '#D8EFF1',
  coral: '#FFC531', coralDeep: '#9A6B00', coralSoft: '#FFF1CF',
  cream: '#F7F3EA', creamSoft: '#EFE7D6',
  ink: '#14232F', inkSoft: '#4C5D6B', inkLight: '#8A9BA8',
  ok: '#15803D', okSoft: '#DCFCE7', warn: '#B45309', warnSoft: '#FEF3C7',
  error: '#B91C1C', errorSoft: '#FDE3E3', success: '#15803D', successSoft: '#DCFCE7',
  body: '#33475A', muted: '#E4DCC8', line: 'rgba(15, 42, 68, 0.28)',
  gridLine: 'rgba(247, 243, 234, 0.14)',
  glass: 'rgba(255, 255, 255, 0.82)', glassStrong: 'rgba(255, 255, 255, 0.96)',
  glassDark: 'rgba(15, 42, 68, 0.72)',
  sheet: 'rgba(255, 255, 255, 0.98)', aurora: ['#F7F3EA', '#FFF1CF', '#D8EFF1'] as const,
  forest: '#0F2A44', forestDeep: '#081B2E', forestSoft: '#DCE7F2',
  marigold: '#FFC531', marigoldDeep: '#9A6B00', marigoldSoft: '#FFF1CF',
  aqua: '#0E7C86', aquaDeep: '#0A4A52', aquaSoft: '#D8EFF1',
  mist: '#EFE7D6', mistCard: '#FFFFFF', plum: '#0F2A44', plumDeep: '#081B2E', plumSoft: '#DCE7F2',
  peach: '#FFC531', peachDeep: '#9A6B00', peachSoft: '#FFF1CF',
} as const;
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radii = { sm: 10, md: 16, card: 18, sheet: 30, pill: 999, input: 12 } as const;
export const font = { display: 'Archivo_700Bold', displayHeavy: 'Archivo_800ExtraBold', bold: 'Archivo_700Bold' } as const;
export const type = {
  display: { fontFamily: font.displayHeavy, fontSize: 34, lineHeight: 38, letterSpacing: -0.4 },
  displayWide: { fontFamily: font.displayHeavy, fontSize: 50, lineHeight: 54, letterSpacing: -0.6 },
  title: { fontFamily: font.display, fontSize: 23, lineHeight: 29, letterSpacing: -0.2 },
  subtitle: { fontSize: 17, lineHeight: 24, fontWeight: '700' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '700' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '600' as const, letterSpacing: 0.6 },
  label: { fontSize: 11, lineHeight: 14, fontWeight: '700' as const, letterSpacing: 1.2 },
} as const;
export const shadows = {
  card: { shadowColor: '#0F2A44', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.14, shadowRadius: 22, elevation: 6 },
  glow: { shadowColor: '#FFC531', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.45, shadowRadius: 18, elevation: 8 },
  float: { shadowColor: '#0F2A44', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 12, elevation: 3 },
} as const;
export type Breakpoint = 'compact' | 'medium' | 'wide' | 'desktop';
export interface Responsive { breakpoint: Breakpoint; width: number; contentMaxWidth: number; pad: number; columns: number; twoPane: boolean; display: typeof type.display | typeof type.displayWide; }
/** Breakpoints cover 360/390/430 phones, 600 foldable folded, 840 tablet/unfolded, 1024 and 1440 desktop. */
export function useResponsive(): Responsive {
  const { width } = useWindowDimensions();
  if (width < 600) return { breakpoint: 'compact', width, contentMaxWidth: width, pad: 18, columns: 2, twoPane: false, display: type.display };
  if (width < 840) return { breakpoint: 'medium', width, contentMaxWidth: 640, pad: 24, columns: 3, twoPane: false, display: type.displayWide };
  if (width < 1280) return { breakpoint: 'wide', width, contentMaxWidth: 1000, pad: 30, columns: 4, twoPane: true, display: type.displayWide };
  return { breakpoint: 'desktop', width, contentMaxWidth: 1120, pad: 36, columns: 4, twoPane: true, display: type.displayWide };
}

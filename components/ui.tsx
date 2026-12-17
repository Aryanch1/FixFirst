import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { usePathname, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { WrenchMark } from '@/lib/icons';
import { palette, radii, shadows, type, useResponsive } from '@/lib/theme';

/** Two-layer frosted glass: outer view carries background + shadow, inner overflow:hidden view clips the BlurView. A bare BlurView paints a hard plate on Android. */
export function GlassCard({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return (
    <View style={[styles.glassOuter, style]}>
      <View style={styles.glassClip}>
        <BlurView intensity={36} tint="light" style={StyleSheet.absoluteFill} />
        <View style={styles.glassInner}>{children}</View>
      </View>
    </View>
  );
}
/** Ticket stub card: dashed blueprint border with a perforated edge line. */
export function TicketCard({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.ticket, shadows.float, style]}>{children}</View>;
}
export function PrimaryButton({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={[animated, { opacity: disabled ? 0.55 : 1 }]}>
      <Pressable onPress={() => { void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onPress(); }}
        onPressIn={() => { scale.value = withSpring(0.95, { damping: 12, stiffness: 300 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 10, stiffness: 260 }); }}
        disabled={disabled} accessibilityRole="button">
        <LinearGradient colors={[palette.yellow, '#FFB020']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.primaryButton, shadows.glow]}>
          <Text style={styles.primaryButtonText}>{label}</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}
export function GhostButton({ label, onPress }: { label: string; onPress: () => void }) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={animated}>
      <Pressable onPress={onPress}
        onPressIn={() => { scale.value = withSpring(0.95, { damping: 12, stiffness: 300 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 10, stiffness: 260 }); }}
        accessibilityRole="button" style={styles.ghostButton}>
        <Text style={styles.ghostButtonText}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}
export function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={animated}>
      <Pressable onPress={() => { scale.value = withSpring(1.12, { damping: 8, stiffness: 400 }, () => { scale.value = withSpring(1, { damping: 10, stiffness: 300 }); }); onPress(); }}
        accessibilityRole="button" style={[styles.chip, selected ? styles.chipSelected : styles.chipPlain]}>
        <Text style={[styles.chipText, selected ? styles.chipTextSelected : styles.chipTextPlain]}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}
export function Field({ label, ...props }: { label: string } & TextInputProps) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput placeholderTextColor={palette.inkLight} style={styles.fieldInput} {...props} />
    </View>
  );
}
export function SectionTitle({ children }: { children: string }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}
export function Badge({ label, tone = 'demo' }: { label: string; tone?: 'demo' | 'live' }) {
  return <View style={[styles.badge, tone === 'live' ? styles.badgeLive : styles.badgeDemo]}><Text style={styles.badgeText}>{label}</Text></View>;
}
/** Staggered spring entrance for cards and rows. */
export function Rise({ index = 0, children, style }: { index?: number; children: React.ReactNode; style?: ViewStyle }) {
  const t = useSharedValue(0);
  useEffect(() => { t.value = withDelay(index * 70, withSpring(1, { damping: 16, stiffness: 180 })); }, [index, t]);
  const animated = useAnimatedStyle(() => ({ opacity: t.value, transform: [{ translateY: (1 - t.value) * 18 }] }));
  return <Animated.View style={[animated, style]}>{children}</Animated.View>;
}
/** Urgency gauge: needle sweeps with a spring to the triage score 0..3. */
export function Gauge({ score, label }: { score: number; label: string }) {
  const angle = useSharedValue(-70);
  useEffect(() => { angle.value = withSpring(-70 + (score / 3) * 140, { damping: 11, stiffness: 120 }); }, [score, angle]);
  const needle = useAnimatedStyle(() => ({ transform: [{ rotate: String(angle.value) + 'deg' }] }));
  const colors = [palette.teal, palette.yellow, '#F97316', palette.error];
  return (
    <View style={styles.gaugeWrap} accessibilityLabel={'Urgency ' + label}>
      <Svg width={150} height={88} viewBox="0 0 150 88">
        <Path d="M15 80 A60 60 0 0 1 135 80" stroke={palette.navySoft} strokeWidth={12} fill="none" strokeLinecap="round" />
        <Path d="M15 80 A60 60 0 0 1 135 80" stroke={colors[score]} strokeWidth={12} fill="none" strokeLinecap="round"
          strokeDasharray={String(188)} strokeDashoffset={String(188 * (1 - (score + 0.35) / 3.35))} />
        {[0, 1, 2, 3].map((i) => {
          const a = Math.PI - (i / 3) * Math.PI;
          return <Line key={i} x1={75 + 46 * Math.cos(a)} y1={80 - 46 * Math.sin(a)} x2={75 + 54 * Math.cos(a)} y2={80 - 54 * Math.sin(a)} stroke={palette.navy} strokeWidth={2} />;
        })}
        <Circle cx={75} cy={80} r={7} fill={palette.navy} />
      </Svg>
      <Animated.View style={[styles.needle, needle]} />
      <Text style={styles.gaugeLabel}>{label.toUpperCase()}</Text>
    </View>
  );
}
/** Wrench tightening refresh motif: the mark rotates in tightening turns while active. On web the header button triggers it. */
export function WrenchRefresh({ active, onPress }: { active: boolean; onPress?: () => void }) {
  const rot = useSharedValue(0);
  useEffect(() => {
    if (active) rot.value = withRepeat(withTiming(360, { duration: 900 }), -1, false);
    else rot.value = withSpring(0, { damping: 14, stiffness: 160 });
  }, [active, rot]);
  const animated = useAnimatedStyle(() => ({ transform: [{ rotate: String(rot.value) + 'deg' }] }));
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel="Refresh" style={styles.refreshBtn}>
      <Animated.View style={animated}><WrenchMark size={34} fill={active ? 1 : 0.6} /></Animated.View>
    </Pressable>
  );
}
const TABS: { href: string; label: string; icon: string }[] = [
  { href: '/', label: 'Triage', icon: 'construct' },
  { href: '/plan', label: 'Plan', icon: 'clipboard' },
  { href: '/coach', label: 'Coach', icon: 'chatbubbles' },
  { href: '/history', label: 'History', icon: 'time' },
  { href: '/settings', label: 'Settings', icon: 'settings' },
];
/** Top segmented tabs on the blueprint header. No bottom dock: this is FixFirst navigation. */
export function TopTabs() {
  const router = useRouter(); const pathname = usePathname();
  return (
    <View style={styles.tabs}>
      {TABS.map((t) => {
        const active = pathname === t.href || (t.href === '/' && pathname === '/index');
        return (
          <Pressable key={t.href} accessibilityRole="button" accessibilityState={{ selected: active }}
            onPress={() => { void Haptics.selectionAsync(); router.replace(t.href as never); }}
            style={[styles.tab, active ? styles.tabActive : null]}>
            <Ionicons name={t.icon as never} size={16} color={active ? palette.navy : palette.paper} />
            <Text style={[styles.tabText, active ? styles.tabTextActive : null]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
/** Blueprint grid header: navy ground, faint grid lines, typographic hero, segmented tabs. */
export function Screen({ eyebrow, title, sub, children, refreshing, onRefresh }: {
  eyebrow: string; title: string; sub?: string; children: React.ReactNode;
  refreshing?: boolean; onRefresh?: () => void;
}) {
  const insets = useSafeAreaInsets(); const r = useResponsive();
  const lines = Array.from({ length: 14 }, (_, i) => i);
  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top + 14, paddingHorizontal: r.pad }]}>
        {lines.map((i) => <View key={'v' + i} style={[styles.gridV, { left: i * 34 }]} />)}
        {lines.map((i) => <View key={'h' + i} style={[styles.gridH, { top: i * 34 }]} />)}
        <View style={[styles.headerInner, { maxWidth: r.contentMaxWidth }]}>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>{eyebrow}</Text>
              <Text style={[r.display, styles.headerTitle]}>{title}</Text>
              {sub ? <Text style={styles.headerSub}>{sub}</Text> : null}
            </View>
            {onRefresh ? <WrenchRefresh active={!!refreshing} onPress={onRefresh} /> : <WrenchMark size={52} fill={0.75} />}
          </View>
          <TopTabs />
        </View>
      </View>
      <ScrollView contentContainerStyle={[styles.body, { paddingHorizontal: r.pad, paddingBottom: insets.bottom + 36 }]}
        showsVerticalScrollIndicator={false}>
        <View style={{ maxWidth: r.contentMaxWidth, width: '100%', alignSelf: 'center' }}>{children}</View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.ground },
  header: { backgroundColor: palette.navy, overflow: 'hidden', paddingBottom: 16 },
  gridV: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: palette.gridLine },
  gridH: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: palette.gridLine },
  headerInner: { width: '100%', alignSelf: 'center' },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 14 },
  eyebrow: { ...type.label, color: palette.yellow, marginBottom: 6 },
  headerTitle: { color: palette.paper },
  headerSub: { ...type.body, color: palette.navySoft, marginTop: 8, maxWidth: 560 },
  tabs: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 18, backgroundColor: palette.glassDark, borderRadius: radii.pill, padding: 5, borderWidth: 1, borderColor: palette.gridLine },
  tab: { flexGrow: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, minHeight: 44, paddingHorizontal: 10, borderRadius: radii.pill },
  tabActive: { backgroundColor: palette.yellow },
  tabText: { fontSize: 13, fontWeight: '700', color: palette.paper },
  tabTextActive: { color: palette.navy },
  body: { paddingTop: 20, gap: 16 },
  glassOuter: { borderRadius: radii.card, backgroundColor: palette.glass, ...shadows.card },
  glassClip: { borderRadius: radii.card, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.75)' },
  glassInner: { padding: 18, gap: 10 },
  ticket: { backgroundColor: palette.surface, borderRadius: radii.card, borderWidth: 1.5, borderStyle: 'dashed', borderColor: palette.line, padding: 18, gap: 10 },
  primaryButton: { minHeight: 54, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.65)' },
  primaryButtonText: { fontFamily: 'Archivo_800ExtraBold', fontSize: 16, color: palette.navy },
  ghostButton: { minHeight: 50, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 22, backgroundColor: palette.surface, borderWidth: 1.5, borderColor: palette.line },
  ghostButtonText: { fontWeight: '700', fontSize: 15, color: palette.navy },
  chip: { minHeight: 44, borderRadius: radii.pill, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5 },
  chipPlain: { backgroundColor: palette.surface, borderColor: palette.line },
  chipSelected: { backgroundColor: palette.navy, borderColor: palette.navy },
  chipText: { fontWeight: '700', fontSize: 14 },
  chipTextPlain: { color: palette.navy },
  chipTextSelected: { color: palette.yellow },
  fieldWrap: { gap: 6 },
  fieldLabel: { ...type.label, color: palette.inkSoft },
  fieldInput: { minHeight: 52, borderRadius: radii.input, borderWidth: 1.5, borderColor: palette.line, backgroundColor: palette.surface, paddingHorizontal: 14, fontSize: 16, color: palette.ink },
  sectionTitle: { ...type.title, color: palette.navy, marginTop: 8 },
  badge: { alignSelf: 'flex-start', borderRadius: radii.pill, paddingHorizontal: 10, paddingVertical: 4 },
  badgeDemo: { backgroundColor: palette.yellowSoft },
  badgeLive: { backgroundColor: palette.okSoft },
  badgeText: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: palette.navy },
  gaugeWrap: { alignItems: 'center', gap: 2 },
  needle: { position: 'absolute', bottom: 26, width: 4, height: 52, borderRadius: 2, backgroundColor: palette.navy, transformOrigin: '50% 100%' },
  gaugeLabel: { fontFamily: 'Archivo_800ExtraBold', fontSize: 15, letterSpacing: 1.4, color: palette.navy },
  refreshBtn: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  hubHeader: { backgroundColor: palette.navy, paddingTop: 18, paddingBottom: 16, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  dots: { flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center', paddingVertical: 8 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: palette.yellowDeep },
});

/** Shared shell for settings: paper ground, content column handled by the screen. */
export function ScreenShell({ children }: { children: React.ReactNode }) {
  return <View style={styles.screen}>{children}</View>;
}
/** Blueprint header for settings, same segmented tabs as every screen. */
export function HubHeader({ title }: { title: string; current?: string }) {
  const r = useResponsive();
  return (
    <View style={[styles.hubHeader, { paddingHorizontal: r.pad }]}>
      <Text style={styles.eyebrow}>FIXFIRST</Text>
      <Text style={[type.title, styles.headerTitle]}>{title}</Text>
      <TopTabs />
    </View>
  );
}
/** Animated loading dots for buttons and coach waits. */
export function BouncingDots() {
  const t = useSharedValue(0);
  useEffect(() => { t.value = withRepeat(withTiming(1, { duration: 600 }), -1, true); }, [t]);
  const animated = useAnimatedStyle(() => ({ opacity: 0.35 + t.value * 0.65, transform: [{ translateY: -t.value * 4 }] }));
  return (
    <View style={styles.dots}>
      {[0, 1, 2].map((i) => <Animated.View key={i} style={[styles.dot, animated]} />)}
    </View>
  );
}

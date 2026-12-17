import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Chip, Field, Gauge, GhostButton, PrimaryButton, Rise, Screen, SectionTitle, TicketCard } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, radii, type, useResponsive } from '@/lib/theme';
import { PROBLEMS, SEVERITY_QUESTIONS, triage } from '@/lib/triage';
import { DISCLAIMER, URGENCY_LABEL } from '@/lib/types';

export default function TriageScreen() {
  const router = useRouter(); const r = useResponsive();
  const { problemId, setProblemId, answers, toggleAnswer, note, setNote, recordHistory, reuseNote, reuseTick } = useApp();
  const [refreshing, setRefreshing] = useState(false);
  const result = useMemo(() => triage(problemId, answers), [problemId, answers]);
  const cell = Math.floor(100 / r.columns) + '%';
  const refresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 900); };
  return (
    <Screen eyebrow="FIXFIRST · HOME TRIAGE" title="What broke?" sub="Pick the problem, answer five quick checks, and get an urgency level with safe first steps."
      refreshing={refreshing} onRefresh={refresh}>
      {reuseNote && reuseTick > 0 ? <Text style={styles.reuse}>Loaded from history: {reuseNote}. Check the answers below, then open your plan.</Text> : null}
      <Rise index={0}>
        <TicketCard>
          <View style={styles.gaugeRow}>
            <Gauge score={result.score} label={URGENCY_LABEL[result.urgency]} />
            <View style={{ flex: 1, minWidth: 180, gap: 6 }}>
              <Text style={styles.headline}>{result.headline}</Text>
              {result.reasons.map((x) => <Text key={x} style={styles.body}>· {x}</Text>)}
              <Text style={styles.estimate}>{result.costLabel} · {result.timeLabel}</Text>
            </View>
          </View>
          {result.emergency ? <Text style={styles.emergency}>Emergency first: leave the area and call emergency services or your utility. Do not touch switches if you smell gas.</Text> : null}
        </TicketCard>
      </Rise>
      <SectionTitle>1 · Pick the problem</SectionTitle>
      <View style={styles.grid}>
        {PROBLEMS.map((p, i) => {
          const active = p.id === problemId;
          return (
            <Rise key={p.id} index={i % 6} style={{ width: cell as never, padding: 5 }}>
              <Pressable accessibilityRole="button" accessibilityState={{ selected: active }} onPress={() => setProblemId(p.id)}
                style={[styles.problem, active ? styles.problemActive : null]}>
                <Ionicons name={p.icon as never} size={24} color={active ? palette.yellow : palette.teal} />
                <Text style={[styles.problemName, active ? styles.problemNameActive : null]}>{p.name}</Text>
              </Pressable>
            </Rise>
          );
        })}
      </View>
      <Text style={styles.body}>{result.problem.blurb}</Text>
      <GhostButton label={'About ' + result.problem.name} onPress={() => router.push('/detail')} />
      <SectionTitle>2 · Severity checks</SectionTitle>
      <View style={styles.chips}>
        {SEVERITY_QUESTIONS.map((q) => (
          <Chip key={q.id} label={q.label} selected={answers[q.id]} onPress={() => toggleAnswer(q.id)} />
        ))}
      </View>
      <Field label="Anything else? (optional)" value={note} onChangeText={setNote}
        placeholder="e.g. drip under the kitchen sink since this morning" multiline />
      <PrimaryButton label="See my fix plan" onPress={() => {
        recordHistory(result.problem.name + ' · ' + URGENCY_LABEL[result.urgency], 'triage', problemId, result.headline);
        router.push('/plan');
      }} />
      <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
    </Screen>
  );
}
const styles = StyleSheet.create({
  reuse: { ...type.bodyStrong, color: palette.tealDeep, backgroundColor: palette.tealSoft, borderRadius: radii.md, padding: 12 },
  gaugeRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16 },
  headline: { ...type.subtitle, color: palette.navy },
  body: { ...type.body, color: palette.body },
  estimate: { fontFamily: 'Archivo_800ExtraBold', fontSize: 16, color: palette.navy },
  emergency: { ...type.bodyStrong, color: palette.error, backgroundColor: palette.errorSoft, borderRadius: radii.md, padding: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5 },
  problem: { minHeight: 92, borderRadius: radii.card, borderWidth: 1.5, borderStyle: 'dashed', borderColor: palette.line, backgroundColor: palette.surface, padding: 12, gap: 8, justifyContent: 'center' },
  problemActive: { backgroundColor: palette.navy, borderColor: palette.navy, borderStyle: 'solid' },
  problemName: { fontWeight: '700', fontSize: 14, color: palette.navy },
  problemNameActive: { color: palette.paper },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  disclaimer: { ...type.caption, color: palette.inkSoft },
});

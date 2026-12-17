import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Badge, Chip, Gauge, GhostButton, PrimaryButton, Rise, Screen, SectionTitle, TicketCard } from '@/components/ui';
import { coachMessage } from '@/lib/ai';
import { useApp } from '@/lib/store';
import { palette, radii, type } from '@/lib/theme';
import { triage } from '@/lib/triage';
import { DISCLAIMER, MESSAGE_KINDS, URGENCY_LABEL, type MessageKind, type MessageResult } from '@/lib/types';

export default function PlanScreen() {
  const router = useRouter();
  const { problemId, answers, note, recordHistory } = useApp();
  const result = useMemo(() => triage(problemId, answers), [problemId, answers]);
  const [done, setDone] = useState<number[]>([]);
  const [kind, setKind] = useState<MessageKind>('landlord');
  const [draft, setDraft] = useState<MessageResult | null>(null);
  const [busy, setBusy] = useState(false);
  const makeDraft = async () => {
    setBusy(true);
    const out = await coachMessage(kind, problemId, answers, note);
    setDraft(out); setBusy(false);
    recordHistory('Draft: ' + result.problem.name, 'message', problemId, out.message.slice(0, 120));
  };
  return (
    <Screen eyebrow="FIXFIRST · FIX PLAN" title={result.problem.name} sub={result.headline}>
      <Rise index={0}>
        <TicketCard>
          <View style={styles.row}>
            <Gauge score={result.score} label={URGENCY_LABEL[result.urgency]} />
            <View style={{ flex: 1, minWidth: 180, gap: 6 }}>
              <Text style={styles.big}>{result.costLabel}</Text>
              <Text style={styles.body}>Time: {result.timeLabel}. Estimate only, real quotes vary by home and region.</Text>
              <Text style={styles.body}>{result.proWhen}</Text>
            </View>
          </View>
        </TicketCard>
      </Rise>
      <SectionTitle>Safe first steps</SectionTitle>
      {result.steps.map((s, i) => (
        <Rise key={s} index={i}>
          <TicketCard>
            <View style={styles.stepRow}>
              <Text style={styles.stepNum}>{i + 1}</Text>
              <Text style={[styles.body, { flex: 1 }, done.includes(i) ? styles.done : null]}>{s}</Text>
            </View>
            <GhostButton label={done.includes(i) ? 'Done ✓ tap to undo' : 'Mark done'} onPress={() =>
              setDone((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]))} />
          </TicketCard>
        </Rise>
      ))}
      <SectionTitle>Do not touch</SectionTitle>
      <View style={styles.warnBox}>
        {result.dontTouch.map((s) => <Text key={s} style={styles.warnText}>✕ {s}</Text>)}
      </View>
      <SectionTitle>Tools to grab</SectionTitle>
      <View style={styles.chips}>
        {result.tools.map((t) => <View key={t} style={styles.tool}><Text style={styles.toolText}>{t}</Text></View>)}
      </View>
      <SectionTitle>Message draft</SectionTitle>
      <View style={styles.chips}>
        {MESSAGE_KINDS.map((k) => <Chip key={k.id} label={k.label} selected={kind === k.id} onPress={() => setKind(k.id)} />)}
      </View>
      <PrimaryButton label={busy ? 'Drafting…' : 'Draft my message'} disabled={busy} onPress={() => { void makeDraft(); }} />
      {draft ? (
        <TicketCard>
          <Badge label={draft.source === 'live' ? 'LIVE' : 'DEMO'} tone={draft.source} />
          <Text style={styles.body} selectable>{draft.message}</Text>
          {draft.tips.map((t) => <Text key={t} style={styles.tip}>· {t}</Text>)}
        </TicketCard>
      ) : null}
      <GhostButton label="Ask the coach" onPress={() => router.push('/coach')} />
      <GhostButton label="Start a new triage" onPress={() => router.replace('/')} />
      <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
    </Screen>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16 },
  big: { fontFamily: 'Archivo_800ExtraBold', fontSize: 26, color: palette.navy },
  body: { ...type.body, color: palette.body },
  stepRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  stepNum: { fontFamily: 'Archivo_800ExtraBold', fontSize: 20, color: palette.yellowDeep, backgroundColor: palette.yellowSoft, borderRadius: radii.pill, width: 36, height: 36, textAlign: 'center', lineHeight: 36, overflow: 'hidden' },
  done: { textDecorationLine: 'line-through', color: palette.inkLight },
  warnBox: { backgroundColor: palette.errorSoft, borderRadius: radii.card, borderWidth: 1.5, borderStyle: 'dashed', borderColor: palette.error, padding: 16, gap: 8 },
  warnText: { ...type.bodyStrong, color: palette.error },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tool: { backgroundColor: palette.tealSoft, borderRadius: radii.pill, paddingHorizontal: 14, minHeight: 40, justifyContent: 'center' },
  toolText: { fontWeight: '700', color: palette.tealDeep },
  tip: { ...type.caption, color: palette.inkSoft },
  disclaimer: { ...type.caption, color: palette.inkSoft },
});

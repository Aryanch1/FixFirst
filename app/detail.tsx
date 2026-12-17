import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GhostButton, PrimaryButton, Rise, Screen, SectionTitle, TicketCard } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, radii, type } from '@/lib/theme';
import { triage } from '@/lib/triage';
import { DISCLAIMER, URGENCY_LABEL } from '@/lib/types';

export default function DetailScreen() {
  const router = useRouter();
  const { problemId, answers } = useApp();
  const result = useMemo(() => triage(problemId, answers), [problemId, answers]);
  const p = result.problem;
  return (
    <Screen eyebrow="FIXFIRST · PROBLEM GUIDE" title={p.name} sub={p.blurb}>
      <Rise index={0}>
        <TicketCard>
          <View style={styles.row}>
            <Ionicons name={p.icon as never} size={34} color={palette.teal} />
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.big}>Usually: {URGENCY_LABEL[result.urgency]}</Text>
              <Text style={styles.body}>{result.costLabel} · {result.timeLabel}</Text>
            </View>
          </View>
          <Text style={styles.body}>{p.proWhen}</Text>
        </TicketCard>
      </Rise>
      <SectionTitle>Safe first steps</SectionTitle>
      {p.steps.map((s, i) => <Text key={s} style={styles.body}>{i + 1}. {s}</Text>)}
      <SectionTitle>Do not touch</SectionTitle>
      <View style={styles.warnBox}>
        {p.dontTouch.map((s) => <Text key={s} style={styles.warnText}>✕ {s}</Text>)}
      </View>
      <SectionTitle>Tools</SectionTitle>
      <Text style={styles.body}>{p.tools.join(' · ')}</Text>
      <PrimaryButton label="Open my fix plan" onPress={() => router.push('/plan')} />
      <GhostButton label="Back to triage" onPress={() => router.replace('/')} />
      <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
    </Screen>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  big: { ...type.subtitle, color: palette.navy },
  body: { ...type.body, color: palette.body },
  warnBox: { backgroundColor: palette.errorSoft, borderRadius: radii.card, borderWidth: 1.5, borderStyle: 'dashed', borderColor: palette.error, padding: 16, gap: 8 },
  warnText: { ...type.bodyStrong, color: palette.error },
  disclaimer: { ...type.caption, color: palette.inkSoft },
});

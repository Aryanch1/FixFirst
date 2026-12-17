import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { GhostButton, Rise, Screen, TicketCard } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, type } from '@/lib/theme';
import { dateLabel, timeLabel } from '@/lib/types';

export default function HistoryScreen() {
  const router = useRouter();
  const { history, reuseHistory, clearHistory } = useApp();
  return (
    <Screen eyebrow="FIXFIRST · HISTORY" title="Past triage." sub="Every visit starts fresh. Your past checks and drafts stay here for one tap re-use.">
      {history.length === 0 ? (
        <TicketCard>
          <Text style={styles.body}>Nothing saved yet. Run a triage and it will appear here with its urgency level.</Text>
          <GhostButton label="Start a triage" onPress={() => router.replace('/')} />
        </TicketCard>
      ) : history.map((h, i) => (
        <Rise key={h.id} index={i % 6}>
          <TicketCard>
            <Text style={styles.title}>{h.title}</Text>
            <Text style={styles.meta}>{dateLabel(h.at)} · {timeLabel(h.at)} · {h.kind}</Text>
            {h.detail ? <Text style={styles.body}>{h.detail}</Text> : null}
            <GhostButton label="Re-use this problem" onPress={() => { reuseHistory(h); router.replace('/'); }} />
          </TicketCard>
        </Rise>
      ))}
      {history.length > 0 ? <GhostButton label="Clear history" onPress={clearHistory} /> : null}
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { ...type.subtitle, color: palette.navy },
  meta: { ...type.caption, color: palette.inkSoft },
  body: { ...type.body, color: palette.body },
});

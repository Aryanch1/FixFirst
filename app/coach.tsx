import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Badge, Chip, Field, PrimaryButton, Rise, Screen, SectionTitle, TicketCard } from '@/components/ui';
import { coachAnswer } from '@/lib/ai';
import { aiMode } from '@/lib/config';
import { useApp } from '@/lib/store';
import { palette, type } from '@/lib/theme';
import { DEMO_NOTE, DISCLAIMER } from '@/lib/types';

const STARTERS = [
  'Water dripping under my kitchen sink',
  'Breaker keeps tripping when the kettle runs',
  'No heat and the boiler shows an error code',
  'Toilet is clogged and water is rising',
];
export default function CoachScreen() {
  const { recordHistory } = useApp();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<{ text: string; source: 'live' | 'demo' } | null>(null);
  const [busy, setBusy] = useState(false);
  const ask = async (q: string) => {
    const clean = q.trim(); if (!clean) return;
    setBusy(true);
    const out = await coachAnswer(clean);
    setAnswer(out); setBusy(false);
    recordHistory('Coach: ' + clean.slice(0, 60), 'message', null, out.text.slice(0, 120));
  };
  return (
    <Screen eyebrow="FIXFIRST · PLAIN WORDS COACH" title="Ask it plainly." sub="Describe the problem like you would to a neighbour. Get calm first steps, what to avoid, and when to call a pro.">
      <View style={styles.row}>
        <Badge label={aiMode === 'live' ? 'LIVE BACKEND' : 'DEMO ENGINE'} tone={aiMode} />
        <Text style={styles.note}>{DEMO_NOTE}</Text>
      </View>
      <SectionTitle>Try one</SectionTitle>
      <View style={styles.chips}>
        {STARTERS.map((s) => <Chip key={s} label={s} selected={question === s} onPress={() => { setQuestion(s); void ask(s); }} />)}
      </View>
      <Field label="Your problem" value={question} onChangeText={setQuestion} multiline
        placeholder="e.g. grinding noise from the washing machine on spin" />
      <PrimaryButton label={busy ? 'Thinking…' : 'Get plain words help'} disabled={busy || !question.trim()}
        onPress={() => { void ask(question); }} />
      {answer ? (
        <Rise index={0}>
          <TicketCard>
            <Badge label={answer.source === 'live' ? 'LIVE' : 'DEMO'} tone={answer.source} />
            <Text style={styles.body} selectable>{answer.text}</Text>
          </TicketCard>
        </Rise>
      ) : (
        <TicketCard><Text style={styles.body}>No question yet. Pick a starter above or write your own. Emergencies first: gas smell, sparking, smoke or flooding you cannot stop means leave and call emergency services or your utility.</Text></TicketCard>
      )}
      <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
    </Screen>
  );
}
const styles = StyleSheet.create({
  row: { gap: 8 },
  note: { ...type.caption, color: palette.inkSoft },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  body: { ...type.body, color: palette.body },
  disclaimer: { ...type.caption, color: palette.inkSoft },
});

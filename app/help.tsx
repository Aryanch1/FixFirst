import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { GhostButton, Screen, SectionTitle, TicketCard } from '@/components/ui';
import { palette, type } from '@/lib/theme';
import { DISCLAIMER } from '@/lib/types';

const QA: [string, string][] = [
  ['What do the urgency levels mean?', 'Act now means make it safe and call for help straight away. Today means safe first steps plus booking help today. This week means plan it and do not let it drift. Monitor means watch it and note changes.'],
  ['Are the costs real quotes?', 'No. They are rough estimate ranges so you can budget and spot a wild quote. Real prices vary by home, region and what a pro finds. Always ask for a quote before work starts.'],
  ['I rent. What should I do?', 'Do the safe first steps, take photos, and message your landlord the same day for anything beyond a tiny fix. The Plan tab drafts that message for you. Keep copies of what you sent.'],
  ['When is it an emergency?', 'Gas smell, sparking, smoke, a carbon monoxide alarm, or flooding you cannot stop. Leave the area and call emergency services or your utility first. FixFirst guidance comes after you are safe.'],
  ['Does the coach need internet?', 'No. The labelled DEMO coach runs on your device. When the Java backend is connected, the coach can answer live through it, with the Gemini key held server side only.'],
  ['Is my data saved?', 'Triage selections start fresh every visit. History is saved on this device, and under your own account only when accounts are configured. No passwords are ever stored by the app itself.'],
];
export default function HelpScreen() {
  const router = useRouter();
  return (
    <Screen eyebrow="FIXFIRST · HELP" title="Plain answers." sub="How triage, estimates, renting and emergencies work in FixFirst.">
      {QA.map(([q, a]) => (
        <TicketCard key={q}>
          <Text style={styles.q}>{q}</Text>
          <Text style={styles.body}>{a}</Text>
        </TicketCard>
      ))}
      <SectionTitle>Safety first</SectionTitle>
      <Text style={styles.body}>{DISCLAIMER}</Text>
      <GhostButton label="Back to triage" onPress={() => router.replace('/')} />
    </Screen>
  );
}
const styles = StyleSheet.create({
  q: { ...type.subtitle, color: palette.navy },
  body: { ...type.body, color: palette.body },
});

import Constants from 'expo-constants';

export type Urgency = 'now' | 'today' | 'week' | 'monitor';
export const URGENCY_LABEL: Record<Urgency, string> = {
  now: 'Act now', today: 'Today', week: 'This week', monitor: 'Monitor',
};
export type HistoryKind = 'triage' | 'plan' | 'message';
export interface HistoryEntry {
  id: string; at: number; title: string; kind: HistoryKind;
  refId: string | null; detail: string | null; items: string[] | null;
}
export type MessageKind = 'landlord' | 'pro' | 'summary';
export interface MessageResult { message: string; tips: string[]; source: 'live' | 'demo'; }
export const MESSAGE_KINDS: { id: MessageKind; label: string }[] = [
  { id: 'landlord', label: 'Message my landlord' },
  { id: 'pro', label: 'Brief a pro' },
  { id: 'summary', label: 'Plain words summary' },
];
export const DISCLAIMER = 'FixFirst gives general home guidance only. It is not a substitute for a licensed professional, and it cannot see your home. If you smell gas, see sparking or smoke, have flooding you cannot stop, or anyone is in danger, leave the area and call emergency services or your utility first. When in doubt, call a licensed pro.';
export const DEMO_NOTE = 'The coach below runs on a labelled DEMO on-device engine until the Java backend is connected. Triage, steps and estimates work fully on device either way.';
export function timeLabel(at: number): string {
  const d = new Date(at); const h24 = d.getHours(); const h = h24 % 12 === 0 ? 12 : h24 % 12;
  const m = String(d.getMinutes()).padStart(2, '0');
  return h + ':' + m + ' ' + (h24 >= 12 ? 'PM' : 'AM');
}
export function dateLabel(at: number): string {
  return new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
export const appVersionLabel: string = Constants.expoConfig?.version ?? '1.0.0';

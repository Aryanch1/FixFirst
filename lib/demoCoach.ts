import { landlordMessage, proBrief, triage, type SeverityAnswers } from './triage';
import type { MessageKind, MessageResult } from './types';
/**
 * On-device DEMO coach: a rule based engine over the triage catalog.
 * It is genuinely useful offline and clearly labelled DEMO. The live
 * route is the Java backend POST /api/coach (Gemini server side).
 */
const KEYWORDS: [RegExp, string][] = [
  [/gas|spark|smoke|burning smell|carbon monoxide/i, 'smoke-alarm'],
  [/leak|drip|water.*ceiling|burst|pipe/i, 'leak'],
  [/no heat|heating|boiler|radiator|furnace|cold house/i, 'no-heat'],
  [/breaker|trip|power out|no power|fuse/i, 'breaker'],
  [/clog|drain|toilet.*block|sink.*slow/i, 'clog'],
  [/noise|banging|grinding|washer|fridge|dryer|dishwasher/i, 'appliance-noise'],
  [/lock|key|door.*stuck|latched/i, 'door-lock'],
  [/no water|taps dry|water pressure/i, 'no-water'],
  [/ant|mice|mouse|wasp|pest|insect|bed bug/i, 'pest'],
  [/mold|mould|damp|musty|condensation/i, 'mold'],
  [/window|glass|draft|draught/i, 'window'],
  [/alarm|chirp|beep/i, 'smoke-alarm'],
];
export function guessProblem(text: string): string {
  for (const [re, id] of KEYWORDS) if (re.test(text)) return id;
  return 'other';
}
export function demoCoach(kind: MessageKind, problemId: string, answers: SeverityAnswers, note: string): MessageResult {
  const r = triage(problemId, answers);
  const message = kind === 'landlord' ? landlordMessage(r, note)
    : kind === 'pro' ? proBrief(r, note)
    : r.headline + ' First safe step: ' + r.steps[0] + ' Do not touch: ' + r.dontTouch[0] +
      ' Rough cost ' + r.costLabel.toLowerCase() + ', time ' + r.timeLabel + '. ' + r.proWhen;
  return {
    message, source: 'demo',
    tips: [r.headline, 'Estimate only: ' + r.costLabel + ', ' + r.timeLabel + '.', r.proWhen],
  };
}
export function demoAnswer(question: string): string {
  const id = guessProblem(question);
  const emergency = /gas smell|sparking|smoke|flooding/i.test(question);
  const r = triage(id, { gettingWorse: false, waterOrPowerRisk: false, homeUnusable: false, vulnerableAtHome: false, smellSparkSmoke: emergency });
  return r.headline + ' For ' + r.problem.name.toLowerCase() + ', start here: ' + r.steps.join(' ') +
    ' Avoid: ' + r.dontTouch.join(' ') + ' ' + r.proWhen +
    ' General guidance only, not a substitute for a licensed professional.';
}

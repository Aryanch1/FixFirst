import { backendUrl } from './config';
import { demoAnswer, demoCoach } from './demoCoach';
import type { SeverityAnswers } from './triage';
import type { MessageKind, MessageResult } from './types';
/**
 * Live route: Java backend POST /api/coach (Spring Boot, Gemini
 * gemini-3.5-flash-lite server side). Any failure or missing backend
 * falls back to the labelled DEMO on-device engine.
 */
export async function coachMessage(kind: MessageKind, problemId: string, answers: SeverityAnswers, note: string): Promise<MessageResult> {
  if (backendUrl) {
    try {
      const res = await fetch(backendUrl + '/api/coach', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, problemId, note }),
      });
      if (res.ok) {
        const data = (await res.json()) as { message?: string; tips?: string[]; source?: string };
        if (data.message) return { message: data.message, tips: data.tips ?? [], source: data.source === 'live' ? 'live' : 'demo' };
      }
    } catch { /* fall through to demo */ }
  }
  return demoCoach(kind, problemId, answers, note);
}
export async function coachAnswer(question: string): Promise<{ text: string; source: 'live' | 'demo' }> {
  if (backendUrl) {
    try {
      const res = await fetch(backendUrl + '/api/coach', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'summary', problemId: 'other', note: question }),
      });
      if (res.ok) {
        const data = (await res.json()) as { message?: string; source?: string };
        if (data.message) return { text: data.message, source: data.source === 'live' ? 'live' : 'demo' };
      }
    } catch { /* fall through to demo */ }
  }
  return { text: demoAnswer(question), source: 'demo' };
}

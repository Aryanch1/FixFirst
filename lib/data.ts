import { PROBLEMS } from './triage';
/** The problem catalog lives in lib/triage.ts so the engine and its Node tests share one source. */
export const seedProblems = () => PROBLEMS;
export { PROBLEMS };

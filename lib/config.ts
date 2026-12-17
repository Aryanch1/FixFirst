import Constants from 'expo-constants';
/**
 * FixFirst runtime config. The Java backend (backend/, Spring Boot)
 * serves POST /api/coach and calls Gemini server side with the
 * GEMINI_API_KEY environment variable. Set EXPO_PUBLIC_API_URL to the
 * deployed backend origin to go live; without it the app uses its
 * on-device demo coach and labels the result DEMO. The Gemini key
 * lives server-side only, never in app code.
 */
export const API_BASE = (process.env.EXPO_PUBLIC_API_URL ?? '').trim().replace(/\/$/, '');
export const API_BASE_DEFAULT = '';
export const backendUrl: string = API_BASE;
export const firebaseConfigured = false;
export const aiMode: 'live' | 'demo' = backendUrl ? 'live' : 'demo';
export const appName: string = Constants.expoConfig?.name ?? 'FixFirst';
export const appVersion: string = Constants.expoConfig?.version ?? '1.0.0';

# FixFirst design

Daily app #34, built 2026-12-17. Author: Aryanmouli Cherupalli.

## Identity: blueprint workshop

FixFirst looks like a tradesperson's blueprint pinned in a warm workshop. Deep blueprint navy `#0F2A44` headers carry a faint blueprint grid and huge typographic headlines. Safety yellow `#FFC531` is the one strong action color. Warm paper `#F7F3EA` is the ground, teal `#0E7C86` the supporting accent. Cards are ticket stubs with dashed blueprint borders. The hero is typographic with a live urgency gauge, not a photo. Navigation is top segmented tabs (Triage / Plan / Coach / History / Settings). Refresh motif: a wrench tightening in its ring, wired to a header button on web. Display font Archivo 700/800.

Distinct from HeatShield (previous app: sand and orange, Space Grotesk, sun arc hero, flat slate bottom dock) on every axis: palette, font, navigation chrome, hero treatment, card shape and refresh motif. No screen could be mistaken for HeatShield.

## Tokens

- Colors: navy `#0F2A44`, navy deep `#081B2E`, safety yellow `#FFC531`, paper `#F7F3EA`, teal `#0E7C86`, ink `#14232F`, error `#B91C1C`, ok `#15803D`
- Type: Archivo 800 display 34/50, Archivo 700 titles 23, body 15/22, labels 11 letterspaced uppercase
- Radii: cards 18, sheets 30, pills full, inputs 12
- Spacing: 8 point grid, 4/8/16/24/32/48
- Motion: Reanimated springs everywhere, press scale 0.95 with overshoot settle, chip pop, gauge needle spring sweep, staggered card rises, wrench rotation refresh, haptics on primary actions

## Flow inventory

Splash and welcome gate (Google, create account, log in with forgot password, continue without an account) -> Triage home (gauge, problem grid, severity chips, note) -> Problem guide detail -> Fix plan (steps checklist, do not touch, tools, message draft) -> Coach (starter questions, free text, DEMO or LIVE badge) -> History (re-use, clear) -> Settings (profile picture, display name, email and sign in method, password reset, sign out, clear history, help, about with version from app config) -> Help (plain answers, safety). Empty states: history empty, coach before first question, guest account card in settings. Error states: auth errors on welcome, emergency banner on triage, demo fallback badge when the backend is not connected.

## Per screen quality and distinctness

Scored against the 8 shared premium rules in the design reference, plus distinctness from HeatShield.

- Triage: quality 9/10 (bold display type, one theme color discipline, gauge as data hero, ticket cards, whitespace). Distinctness 10/10 (top tabs, blueprint grid, gauge; nothing like the sun arc dock layout).
- Plan: quality 9/10 (big estimate numbers with quiet labels, numbered steps, dashed warning box). Distinctness 9/10.
- Coach: quality 8.5/10 (starter chips, clear DEMO/LIVE badge, calm ticket answer). Distinctness 9/10.
- Detail: quality 8.5/10. Distinctness 9/10.
- History: quality 8/10 (simple ticket list, one tap re-use with visible loaded note on Triage). Distinctness 9/10.
- Welcome: quality 8.5/10 (wrench mark, four clear options). Distinctness 8/10 (shared accounts pattern by design, restyled to blueprint).
- Settings: quality 8/10 (blueprint header, same segmented tabs). Distinctness 8/10.
- Help: quality 8/10. Distinctness 9/10.

## Responsive plan

Breakpoints in `lib/theme.ts` (`useResponsive`): compact under 600dp (360/390/430 phones, 2 column problem grid, full width cards), medium 600 to 840 (foldable folded, 640 content cap, 3 columns), wide 840 to 1280 (tablet and unfolded foldable, 1000 cap, 4 columns, two pane ready), desktop 1280 and up (1440, 1120 centered shell, 4 columns). No horizontal scrolling, tap targets at least 44px, layouts reflow on resize. Widths checked in code at 360, 390, 430, 600, 840, 1024 and 1440 via the breakpoint table; live visual check happens at publish time.

## Safety copy

Every main screen carries the disclaimer: general guidance only, not a substitute for a licensed professional; gas smell, sparking, smoke or unstoppable flooding means leave and call emergency services or your utility first. Cost ranges are always labelled estimate.

/**
 * FixFirst triage engine. Pure TypeScript with no React Native
 * imports, so it is unit tested directly under Node. It maps a home
 * problem plus severity answers to an urgency level, safe first
 * steps, what not to touch, tools, and a rough cost and time range
 * labelled as an estimate. Emergency signals always win: gas smell,
 * sparking, smoke or unstoppable flooding return "act now" with
 * call emergency services or your utility first.
 */
export type UrgencyLevel = 'now' | 'today' | 'week' | 'monitor';
export interface Problem {
  id: string; name: string; icon: string; blurb: string;
  base: number; // 0 monitor .. 3 act now, before severity answers
  steps: string[]; dontTouch: string[]; tools: string[];
  costLow: number; costHigh: number; timeLabel: string; proWhen: string;
}
export interface SeverityAnswers {
  gettingWorse: boolean; waterOrPowerRisk: boolean; homeUnusable: boolean;
  vulnerableAtHome: boolean; smellSparkSmoke: boolean;
}
export interface TriageResult {
  problem: Problem; urgency: UrgencyLevel; score: number; emergency: boolean;
  headline: string; reasons: string[]; steps: string[]; dontTouch: string[];
  tools: string[]; costLabel: string; timeLabel: string; proWhen: string;
}
export const SEVERITY_QUESTIONS: { id: keyof SeverityAnswers; label: string }[] = [
  { id: 'smellSparkSmoke', label: 'Gas smell, sparking, smoke or burning smell' },
  { id: 'gettingWorse', label: 'It is getting worse by the hour' },
  { id: 'waterOrPowerRisk', label: 'Water near electrics, or power or heat fully out' },
  { id: 'homeUnusable', label: 'A room, bathroom or the whole home is unusable' },
  { id: 'vulnerableAtHome', label: 'A baby, elderly person or someone unwell is at home' },
];
const P = (p: Problem): Problem => p;
export const PROBLEMS: Problem[] = [
  P({ id: 'leak', name: 'Leak or drip', icon: 'water', blurb: 'Pipe, tap, ceiling or under sink water where it should not be.', base: 2,
    steps: ['Turn off the water valve for that fixture, or the main shutoff if you cannot find it.', 'Put a bucket and towels down and move anything valuable or electrical away.', 'Take a photo of where the water starts, not just where it lands.', 'Dry the area and watch for 15 minutes to see if it slows.'],
    dontTouch: ['Do not open walls or ceilings to chase the pipe.', 'Do not use electrics or outlets near the water.'],
    tools: ['Bucket', 'Towels', 'Torch', 'Adjustable wrench'], costLow: 0, costHigh: 450, timeLabel: '30 min to half a day', proWhen: 'Call a plumber today if the shutoff does not stop it, the ceiling bulges, or water is near electrics. Renters: message your landlord the same day with photos.' }),
  P({ id: 'no-heat', name: 'No heat', icon: 'thermometer', blurb: 'Heating stopped, radiators cold, or the boiler shows an error.', base: 2,
    steps: ['Check the thermostat is on, set above room temperature, and has fresh batteries if it uses them.', 'Check the boiler or furnace display for an error code and note it exactly.', 'Check other gas or electric appliances to see if the whole supply is out.', 'Keep one room warm, layer clothing, and never use an oven or grill for heat.'],
    dontTouch: ['Do not open the boiler casing or touch gas parts.', 'Do not reset the boiler over and over if it keeps locking out.'],
    tools: ['Torch', 'Thermostat batteries', 'Blankets'], costLow: 0, costHigh: 600, timeLabel: '1 hour to 1 day', proWhen: 'Call a heating engineer or landlord today in cold weather, sooner with a baby, elderly or unwell person at home. Gas smell means leave and call your gas utility.' }),
  P({ id: 'breaker', name: 'Tripped breaker', icon: 'flash', blurb: 'Power out in part of the home, or a breaker keeps tripping.', base: 1,
    steps: ['Unplug or switch off everything on the dead circuit.', 'Find the panel and flip the tripped breaker fully off, then on once.', 'Plug things back one at a time to find what trips it.', 'Note which room and appliance were involved.'],
    dontTouch: ['Do not keep resetting a breaker that trips again right away.', 'Do not open the panel cover or touch wiring inside.'],
    tools: ['Torch', 'Phone charger to test outlets'], costLow: 0, costHigh: 350, timeLabel: '15 min to half a day', proWhen: 'Call an electrician if it trips with nothing plugged in, you smell burning, or outlets feel hot or buzz. Sparking means act now.' }),
  P({ id: 'clog', name: 'Clogged drain', icon: 'funnel', blurb: 'Sink, shower or toilet draining slowly or not at all.', base: 1,
    steps: ['Stop adding water. For a toilet, do not keep flushing.', 'Try a plunger with a good seal, 10 steady pushes.', 'Remove visible hair or debris from the drain cover with gloves.', 'Run hot water slowly once it starts moving.'],
    dontTouch: ['Do not mix drain chemicals, and never add chemical cleaner to a toilet you may plunge.', 'Do not use a metal hanger deep in the pipe.'],
    tools: ['Plunger', 'Gloves', 'Bucket', 'Old towel'], costLow: 0, costHigh: 300, timeLabel: '20 min to half a day', proWhen: 'Call a plumber or landlord if sewage backs up, several drains clog at once, or the only toilet is blocked.' }),
  P({ id: 'appliance-noise', name: 'Appliance noise', icon: 'volume-high', blurb: 'Washer, fridge, dryer or dishwasher banging, grinding or humming.', base: 1,
    steps: ['Stop the cycle if the noise is grinding, burning smelling or shaking hard.', 'Check the load is balanced and nothing loose is trapped.', 'Check the appliance sits level and hoses are not kinked.', 'Record a short video of the noise for a technician.'],
    dontTouch: ['Do not reach inside a running appliance.', 'Do not ignore a burning smell, unplug it and leave it off.'],
    tools: ['Torch', 'Level or phone level app', 'Towel'], costLow: 0, costHigh: 400, timeLabel: '30 min to 1 day', proWhen: 'Book a technician this week if the noise repeats every cycle. Burning smell or sparking means act now and unplug if safe.' }),
  P({ id: 'door-lock', name: 'Door or lock stuck', icon: 'lock-closed', blurb: 'Lock jammed, key will not turn, or a door will not latch.', base: 2,
    steps: ['Check for a second way in or out and keep everyone safe first.', 'Try the spare key and gentle pressure, never force.', 'A little graphite or silicone lubricant in the keyway can free a dry lock.', 'Check hinges and latch alignment with the door open.'],
    dontTouch: ['Do not force the key, a snapped key costs far more.', 'Do not leave the home unsecured overnight, board or chain it and call for help.'],
    tools: ['Spare key', 'Graphite lubricant', 'Screwdriver'], costLow: 0, costHigh: 280, timeLabel: '30 min to half a day', proWhen: 'Call a locksmith or landlord today if you are locked out, cannot lock up, or the door is your only exit.' }),
  P({ id: 'no-water', name: 'No water', icon: 'water-outline', blurb: 'Taps dry or pressure dropped across the home.', base: 2,
    steps: ['Check if neighbours have water, it may be a street supply issue.', 'Check the main shutoff valve is fully open.', 'Check your water utility outage page or phone line.', 'Store drinking water from a neighbour or shop if it lasts.'],
    dontTouch: ['Do not run the boiler or water heater dry if your manual warns against it.', 'Do not dig near buried pipes.'],
    tools: ['Torch', 'Utility phone number'], costLow: 0, costHigh: 500, timeLabel: '1 hour to 1 day', proWhen: 'Call your utility first for supply issues, then a plumber or landlord today if only your home is affected.' }),
  P({ id: 'pest', name: 'Pests or insects', icon: 'bug', blurb: 'Ants, mice signs, wasps, or bites you cannot explain.', base: 1,
    steps: ['Photograph what you see for identification.', 'Seal food, wipe crumbs and fix drips, pests follow food and water.', 'Block obvious entry gaps with filler or mesh.', 'Keep children and pets away from nests and droppings.'],
    dontTouch: ['Do not disturb a wasp or bee nest yourself.', 'Do not scatter loose poison where children or pets can reach it.'],
    tools: ['Gloves', 'Sealed containers', 'Filler or mesh'], costLow: 10, costHigh: 350, timeLabel: '1 hour to a few days', proWhen: 'Call pest control or your landlord this week for rodents, bed bugs or nests. Anyone with a severe allergy and a nest nearby means act today.' }),
  P({ id: 'mold', name: 'Mold or damp smell', icon: 'cloudy', blurb: 'Dark patches, musty smell, or condensation that never clears.', base: 1,
    steps: ['Ventilate daily and run the bathroom fan during and after showers.', 'Find and fix the moisture source first, mold follows water.', 'Small patches on hard surfaces can be cleaned with detergent and gloves.', 'Photograph the area with a coin for scale to track growth.'],
    dontTouch: ['Do not dry scrub large mold areas, it spreads spores.', 'Do not paint over mold without fixing the damp.'],
    tools: ['Gloves', 'Detergent', 'Mask', 'Fan'], costLow: 0, costHigh: 800, timeLabel: '1 hour to several days', proWhen: 'Call your landlord or a damp specialist this week if it covers a large area, returns fast, or anyone has asthma or breathing trouble.' }),
  P({ id: 'window', name: 'Broken window or draft', icon: 'grid', blurb: 'Cracked glass, stuck sash, or cold air pouring in.', base: 1,
    steps: ['Keep people and pets away from broken glass and wear gloves to clear it.', 'Tape a crack in an X to hold it, or cover the opening with board or thick plastic.', 'Lock what you can and note the exact size for a glazier.', 'Temporary draft tape helps until the repair.'],
    dontTouch: ['Do not push on cracked glass.', 'Do not leave a ground floor opening unsecured overnight.'],
    tools: ['Gloves', 'Tape', 'Board or thick plastic', 'Tape measure'], costLow: 15, costHigh: 600, timeLabel: '30 min to 2 days', proWhen: 'Call a glazier or landlord today if the home cannot be secured or weather is coming in.' }),
  P({ id: 'smoke-alarm', name: 'Alarm chirping', icon: 'alarm', blurb: 'Smoke or carbon monoxide alarm beeping, or alarm missing.', base: 2,
    steps: ['If it is a full alarm, not a chirp, get everyone out and call emergency services.', 'A single chirp every minute usually means a low battery, replace it today.', 'Press test after the battery change and note the expiry date on the unit.', 'Never remove the alarm to stop the noise without replacing it.'],
    dontTouch: ['Do not ignore a carbon monoxide alarm, you cannot smell that gas.', 'Do not paint over an alarm.'],
    tools: ['Fresh battery', 'Step stool', 'Torch'], costLow: 5, costHigh: 120, timeLabel: '15 min to half a day', proWhen: 'Replace expired alarms this week. A CO alarm sounding means leave and call emergency services or your gas utility now.' }),
  P({ id: 'other', name: 'Something else', icon: 'construct', blurb: 'Describe it to the coach and get a calm first plan.', base: 1,
    steps: ['Make the area safe: water off, power off, or people away, whichever fits.', 'Photograph the problem and note when it started.', 'Write down what changed recently, new appliance, storm, building work.', 'Use the coach tab to describe it in plain words.'],
    dontTouch: ['Do not open sealed units, gas parts or the electrical panel.', 'Do not start a repair you cannot safely undo.'],
    tools: ['Torch', 'Phone camera', 'Notebook'], costLow: 0, costHigh: 500, timeLabel: 'Varies', proWhen: 'Call a pro or your landlord when the problem involves gas, electrics inside walls, sewage, or anything getting worse fast.' }),
];
export function problemById(id: string): Problem {
  return PROBLEMS.find((p) => p.id === id) ?? PROBLEMS[PROBLEMS.length - 1];
}
const LEVELS: UrgencyLevel[] = ['monitor', 'week', 'today', 'now'];
export function triage(problemId: string, a: SeverityAnswers): TriageResult {
  const problem = problemById(problemId);
  const reasons: string[] = [];
  let score = problem.base;
  if (a.gettingWorse) { score += 1; reasons.push('It is getting worse, so waiting costs more.'); }
  if (a.waterOrPowerRisk) { score += 1; reasons.push('Water near electrics or a full power or heat outage raises the risk.'); }
  if (a.homeUnusable) { score += 1; reasons.push('Part of the home is unusable, which pushes this up the list.'); }
  if (a.vulnerableAtHome && (problemId === 'no-heat' || problemId === 'no-water' || problemId === 'mold' || problemId === 'pest')) {
    score += 1; reasons.push('Someone vulnerable is at home, so this cannot drift.');
  }
  const emergency = a.smellSparkSmoke;
  if (emergency) score = 3;
  score = Math.max(0, Math.min(3, score));
  const urgency = LEVELS[score];
  const headline = emergency
    ? 'Act now: leave the area and call emergency services or your utility first.'
    : urgency === 'now' ? 'Act now: make it safe first, then call for help.'
    : urgency === 'today' ? 'Today: do the safe first steps and book help today.'
    : urgency === 'week' ? 'This week: safe to plan, do not let it drift.'
    : 'Monitor: keep an eye on it and note any change.';
  const steps = emergency
    ? ['Leave the area with everyone and pets. Do not touch switches if you smell gas.', 'Call emergency services or your gas or electric utility from outside.', 'Only re-enter when they say it is safe.']
    : problem.steps;
  if (reasons.length === 0) reasons.push('Based on the problem type alone, with no severity flags raised.');
  return {
    problem, urgency, score, emergency, headline, reasons, steps,
    dontTouch: problem.dontTouch, tools: problem.tools,
    costLabel: 'Estimate $' + problem.costLow + ' to $' + problem.costHigh,
    timeLabel: problem.timeLabel, proWhen: problem.proWhen,
  };
}
export function landlordMessage(r: TriageResult, note: string): string {
  const extra = note.trim() ? ' ' + note.trim() : '';
  return 'Hi, I am writing about a home issue that needs attention: ' + r.problem.name.toLowerCase() + '. ' +
    'FixFirst triage rates it "' + r.urgency + '" (' + r.headline + ')' + extra +
    ' I have taken the safe first steps and have photos ready. Please let me know when someone can look at it, and tell me if there is anything you want me to do in the meantime. Thank you.';
}
export function proBrief(r: TriageResult, note: string): string {
  const extra = note.trim() ? ' Details: ' + note.trim() : '';
  return 'Hello, I need help with: ' + r.problem.name + '. Urgency from my triage: ' + r.urgency + '.' + extra +
    ' Safe first steps already done: ' + r.steps[0] + ' Tools I have: ' + r.tools.join(', ') +
    '. Please quote before starting work. Rough estimate I am working from: ' + r.costLabel + ' (estimate only).';
}

/** Original coach lines, no attributions. One per day, rotating. */
export const COACH_LINES: string[] = [
  'Five minutes of prep beats five weeks of rehab.',
  'Cold muscles lie about what they can do. Warm them up first.',
  'The first rep of your first set should not be your first rep today.',
  'Nobody remembers the warm-up. Everybody remembers the pulled hamstring.',
  'Show up loose. Leave strong.',
  'Slow is smooth. Smooth is how you add weight next month.',
  'You are not late. You are priming.',
  'Move the joints you plan to load. Then load them.',
  'Heavy day tomorrow? Do the boring prep today.',
  'Breathe like you mean it. Then pick up the bar.',
  'Consistency is just showing up on the days you do not feel like it.',
  'Warm-ups are where the good sessions start.',
  'Take the extra set of prep. Skip the excuses.',
  'Be patient with the first ten minutes. They set up the next sixty.',
];

export const WHY_PRIME: { title: string; body: string }[] = [
  { title: 'Pick your move', body: 'Home, gym, warm-up or yoga. One tap.' },
  { title: 'Set the intensity and time', body: 'Easy, Medium or Hard. 10, 15 or 30 minutes.' },
  { title: 'Follow the coach', body: 'A timer, a spoken cue for every exercise, and a note on the common mistake.' },
  { title: 'Stop when it hurts', body: 'Effort should feel hard, not painful. Sharp pain means stop and check with a professional.' },
];

export const dayIndex = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
export const coachLineOfTheDay = () => COACH_LINES[dayIndex() % COACH_LINES.length];

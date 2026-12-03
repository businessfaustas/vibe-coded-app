import type { SessionLog } from '../store/useAppStore';

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();
const startOfDay = (d: Date) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};
export const mondayOf = (d = new Date()) => {
  const m = startOfDay(d);
  m.setDate(m.getDate() - ((m.getDay() + 6) % 7));
  return m;
};

export const sessionsSince = (sessions: SessionLog[], from: Date) => sessions.filter((s) => s.at >= from.getTime());

export const totals = (list: SessionLog[]) => ({
  sessions: list.length,
  minutes: Math.round(list.reduce((n, s) => n + s.seconds, 0) / 60),
  moves: list.reduce((n, s) => n + s.completed, 0),
});

/** Minutes primed on each of the last 7 days, oldest first. */
export function last7Days(sessions: SessionLog[]) {
  const today = startOfDay(new Date());
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const secs = sessions.filter((s) => sameDay(new Date(s.at), d)).reduce((n, s) => n + s.seconds, 0);
    return { label: 'SMTWTFS'[d.getDay()], minutes: Math.round(secs / 60), today: i === 6 };
  });
}

/** Cells for a Monday-first month grid. `day` is null for leading blanks. */
export function monthGrid(sessions: SessionLog[], ref = new Date()) {
  const first = new Date(ref.getFullYear(), ref.getMonth(), 1);
  const days = new Date(ref.getFullYear(), ref.getMonth() + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7;
  const cells: { day: number | null; done: boolean; today: boolean }[] = Array.from({ length: lead }, () => ({ day: null, done: false, today: false }));
  const now = new Date();
  for (let n = 1; n <= days; n++) {
    const d = new Date(ref.getFullYear(), ref.getMonth(), n);
    cells.push({ day: n, done: sessions.some((s) => sameDay(new Date(s.at), d)), today: sameDay(d, now) });
  }
  return cells;
}

export const dayLabel = (at: number) => {
  const d = startOfDay(new Date(at));
  const diff = Math.round((startOfDay(new Date()).getTime() - d.getTime()) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export const monthStart = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), 1);

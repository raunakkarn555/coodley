// Reads the Progress Tracker's data (localStorage 'devpath-v3', topic keys `t-<chapterId>-<index>` → tick timestamp)
// and derives the numbers used by Certificate, Revise and the Profile card. Everything is self-reported.
import { UNITS } from './syllabus';
import { COURSES } from '../config/courses';
import { startOfDay, DAY } from './srs';
import { unitsOf } from './courseUnits';

export const TRACKER_KEY = 'devpath-v3';

export function readTracker() {
  try { return JSON.parse(localStorage.getItem(TRACKER_KEY) || '{}') || {}; } catch { return {}; }
}

export const topicKey = (chapterId, i) => `t-${chapterId}-${i}`;

export function unitStats(data = readTracker()) {
  return UNITS.map((u) => {
    let done = 0; let total = 0; let last = 0;
    const stages = {};
    const chapters = {};
    for (const s of u.stages) for (const c of s.chapters) {
      const st = (stages[s.id] ||= { done: 0, total: 0, last: 0 });
      const ch = (chapters[c.id] = { done: 0, total: 0, last: 0 });
      c.topics.forEach((_, i) => {
        total += 1; st.total += 1; ch.total += 1;
        const v = data[topicKey(c.id, i)];
        if (v) { done += 1; st.done += 1; ch.done += 1; if (typeof v === 'number' && v > ch.last) ch.last = v; if (typeof v === 'number' && v > last) last = v; if (typeof v === 'number' && v > st.last) st.last = v; }
      });
    }
    return { stages, chapters, id: u.id, name: u.name, n: u.n, done, total, pct: total ? Math.round((done / total) * 100) : 0, last, hex: u.hex };
  });
}

export function courseStatus(course, stats = unitStats()) {
  let us = stats.filter((s) => course.units.includes(s.id));
  if (course.stages) us = us.flatMap((u) => course.stages.map((id) => u.stages[id]).filter(Boolean));
  if (course.chapters) us = course.chapters.map((id) => stats.find((s) => s.chapters[id])?.chapters[id]).filter(Boolean);
  const done = us.reduce((n, s) => n + s.done, 0);
  const total = us.reduce((n, s) => n + s.total, 0);
  const last = Math.max(0, ...us.map((s) => s.last));
  return { course, done, total, pct: total ? Math.round((done / total) * 100) : 0, complete: total > 0 && done === total, last };
}

export const allCourseStatus = (data) => { const st = unitStats(data); return COURSES.map((c) => courseStatus(c, st)); };

/** Consecutive days (ending today or yesterday) with at least one topic tick. */
export function streakDays(data = readTracker(), now = Date.now()) {
  const days = new Set();
  for (const v of Object.values(data)) if (typeof v === 'number' && v > 1e12) days.add(startOfDay(v));
  let d = startOfDay(now);
  if (!days.has(d)) d -= DAY;
  let n = 0;
  while (days.has(d)) { n += 1; d -= DAY; }
  return n;
}

/** Totals over the given courses only. A chapter shared by two courses is counted once. */
export function courseTotals(slugs, data = readTracker()) {
  const picked = COURSES.filter((c) => slugs.includes(c.slug));
  const chapterIds = new Set(picked.flatMap((c) => unitsOf(c).flatMap((u) => u.stages.flatMap((s) => s.chapters.map((ch) => ch.id)))));
  const units = unitStats(data).map((u) => {
    const own = Object.entries(u.chapters).filter(([id]) => chapterIds.has(id)).map(([, ch]) => ch);
    const done = own.reduce((n, ch) => n + ch.done, 0);
    const total = own.reduce((n, ch) => n + ch.total, 0);
    return { ...u, done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }).filter((u) => u.total > 0);
  return { done: units.reduce((n, u) => n + u.done, 0), total: units.reduce((n, u) => n + u.total, 0), units };
}

export function totals(data = readTracker()) {
  const st = unitStats(data);
  return { done: st.reduce((n, s) => n + s.done, 0), total: st.reduce((n, s) => n + s.total, 0), units: st };
}

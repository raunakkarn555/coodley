// Spaced repetition (Leitner boxes). Pure functions; storage is done by the page.
// Schedule is OUR choice (not a research claim): box 1 → 1 day, 2 → 3, 3 → 7, 4 → 14, 5 → 30 days.
export const BOX_DAYS = [0, 1, 3, 7, 14, 30];
export const DAY = 24 * 60 * 60 * 1000;

export const startOfDay = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

/** card = {box, due} → next card state after the learner's answer. */
export function review(card, remembered, now = Date.now()) {
  const box = remembered ? Math.min(5, (card?.box || 0) + 1) : 1;
  // Forgotten cards come back soon (10 min); remembered ones after the box interval, from the start of that day.
  const due = remembered ? startOfDay(now) + BOX_DAYS[box] * DAY : now + 10 * 60 * 1000;
  return { box, due, seen: (card?.seen || 0) + 1, lapses: (card?.lapses || 0) + (remembered ? 0 : 1), last: now };
}

/** Build today's queue: due cards first (oldest due first), then up to `newLeft` unseen cards. */
export function buildQueue(cards, state, newLeft, now = Date.now()) {
  const due = []; const fresh = [];
  for (const c of cards) {
    const s = state[c.id];
    if (!s) fresh.push(c);
    else if (s.due <= now) due.push(c);
  }
  due.sort((a, b) => state[a.id].due - state[b.id].due);
  return [...due, ...fresh.slice(0, Math.max(0, newLeft))];
}

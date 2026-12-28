import { describe, it, expect } from 'vitest';
import { review, buildQueue, BOX_DAYS, DAY, startOfDay } from '../src/lib/srs.js';

const now = new Date('2026-12-24T10:00:00').getTime();
describe('srs', () => {
  it('moves up a box and schedules by box interval', () => {
    const a = review(undefined, true, now);
    expect(a.box).toBe(1); expect(a.due).toBe(startOfDay(now) + BOX_DAYS[1] * DAY);
    const b = review(a, true, now); expect(b.box).toBe(2); expect(b.due).toBe(startOfDay(now) + 3 * DAY);
  });
  it('caps at box 5 and resets to box 1 on a miss', () => {
    expect(review({ box: 5 }, true, now).box).toBe(5);
    const m = review({ box: 4, lapses: 0 }, false, now);
    expect(m.box).toBe(1); expect(m.lapses).toBe(1); expect(m.due).toBe(now + 600000);
  });
  it('queue: due first (oldest first), then limited new cards', () => {
    const cards = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id }));
    const state = { a: { due: now - 1000 }, b: { due: now + DAY }, c: { due: now - 5000 } };
    expect(buildQueue(cards, state, 1, now).map((c) => c.id)).toEqual(['c', 'a', 'd']);
    expect(buildQueue(cards, state, 0, now).map((c) => c.id)).toEqual(['c', 'a']);
  });
});

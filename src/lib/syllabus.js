import STUDY_SLUGS from '../config/studySlugs.json';
// Syllabus helpers — numbers from src/config/syllabus.json (generated from the Progress Tracker
// by scripts/generate-syllabus.cjs), words from src/config/syllabusMeta.js.
import data from '../config/syllabus.json';
import { UNIT_META, STAGE_BLURB, COLOR_HEX, JOURNEY } from '../config/syllabusMeta';

export { CAT_LABEL } from '../config/syllabusMeta';
export const TOTALS = data.totals;

const enrich = (u) => ({
  ...u,
  ...UNIT_META[u.id],
  hex: COLOR_HEX[u.color] || COLOR_HEX.green,
  href: `/learn/roadmap/${UNIT_META[u.id].slug}/`,
  stages: u.stages.map((s) => ({
    ...s,
    blurb: STAGE_BLURB[s.id] || '',
    href: `/learn/roadmap/${UNIT_META[u.id].slug}/${s.slug}/`,
    hub: s.study > 0 ? `/study/${STUDY_SLUGS[s.id]}/` : null,
  })),
});

export const UNITS = data.units.map(enrich);
export const UNIT_SLUGS = UNITS.map((u) => u.slug);
export const getUnitBySlug = (slug) => UNITS.find((u) => u.slug === slug) || null;
export const getUnitNeighbours = (slug) => {
  const i = UNITS.findIndex((u) => u.slug === slug);
  return { prev: i > 0 ? UNITS[i - 1] : null, next: i >= 0 && i < UNITS.length - 1 ? UNITS[i + 1] : null };
};
export const JOURNEY_STEPS = JOURNEY.map((j) => ({ ...j, units: j.units.map((id) => UNITS.find((u) => u.id === id)) }));
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export const STAGE_PATHS = UNITS.flatMap((u) => u.stages.map((s) => `${u.slug}/${s.slug}`));
export const getStage = (unitSlug, stageSlug) => {
  const u = getUnitBySlug(unitSlug);
  if (!u) return null;
  const i = u.stages.findIndex((s) => s.slug === stageSlug);
  if (i < 0) return null;
  // prev/next walks across unit boundaries too, so learners can keep going.
  const all = UNITS.flatMap((x) => x.stages.map((s) => ({ unit: x, stage: s })));
  const gi = all.findIndex((o) => o.stage.id === u.stages[i].id);
  return { unit: u, stage: u.stages[i], prev: all[gi - 1] || null, next: all[gi + 1] || null };
};

// A course's units, cut down to its stages when the course is stage based.
import { UNITS } from './syllabus';

const sum = (list, f) => list.reduce((n, x) => n + f(x), 0);

export const unitsOf = (course) => course.units.map((id) => UNITS.find((u) => u.id === id)).filter(Boolean).map((u) => {
  if (!course.stages) return u;
  let stages = u.stages.filter((s) => course.stages.includes(s.id));
  // A course can also keep only some chapters of a stage (C++ and Java share Stage 4.1).
  if (course.chapters) stages = stages.map((s) => {
    const chapters = s.chapters.filter((c) => course.chapters.includes(c.id));
    return { ...s, chapters, count: sum(chapters, (c) => c.topics.length), study: sum(chapters, (c) => c.topics.filter((t) => t[2]).length) };
  });
  return { ...u, stages, count: sum(stages, (s) => s.count), study: sum(stages, (s) => s.study), chapterCount: sum(stages, (s) => s.chapters.length) };
});

export const stageIdsOf = (course) => unitsOf(course).flatMap((u) => u.stages.map((s) => s.id));

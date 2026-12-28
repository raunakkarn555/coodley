// Onboarding: 3 answers → suggested units. Pure function, no browser APIs.
// Unit ids: u1 Frontend, u2 Backend, u3 Databases, u4 DSA, u5 System Design, u6 Job Prep,
// u7 CS Fundamentals, u8 OOP & LLD, u9 AI for Developers, u10 English for Work.
export const GOALS = [
  { id: 'job', label: 'Software job / placement', hint: 'A developer job or campus placement' },
  { id: 'college', label: 'College / degree studies', hint: 'CS fundamentals, DSA, exams' },
  { id: 'english', label: 'English bolna', hint: 'Fluent speaking, meetings, interview' },
  { id: 'build', label: 'Build my own things (projects)', hint: 'Learn to build websites and apps' },
];
export const TIMES = [
  { id: 30, label: '30 minutes / day' },
  { id: 60, label: '1 hour / day' },
  { id: 120, label: '2 hours / day' },
  { id: 180, label: '3+ hours / day' },
];
export const LEVELS = [
  { id: 'new', label: 'Completely new', hint: 'Have not started coding yet' },
  { id: 'some', label: 'Know a little', hint: 'Basic HTML/JS or one language' },
  { id: 'mid', label: 'Intermediate', hint: 'Have built projects' },
];

const MAP = {
  job: { new: ['u1', 'u2', 'u3', 'u4', 'u6'], some: ['u1', 'u2', 'u3', 'u4', 'u5', 'u6'], mid: ['u4', 'u5', 'u6', 'u7', 'u8'] },
  college: { new: ['u1', 'u7', 'u4'], some: ['u4', 'u7', 'u8', 'u3'], mid: ['u4', 'u5', 'u7', 'u8'] },
  english: { new: ['u10'], some: ['u10'], mid: ['u10'] },
  build: { new: ['u1', 'u2', 'u3'], some: ['u1', 'u2', 'u3', 'u9'], mid: ['u2', 'u3', 'u5', 'u9'] },
};

export function suggestUnits({ goal, level }) {
  return (MAP[goal] && MAP[goal][level]) || ['u1'];
}

// Rough planning aid only. ASSUMPTION: about 20 minutes per topic (read + try the example).
export const MINUTES_PER_TOPIC = 20;
export function estimateWeeks(topicCount, minutesPerDay) {
  if (!topicCount || !minutesPerDay) return 0;
  return Math.ceil((topicCount * MINUTES_PER_TOPIC) / (minutesPerDay * 7));
}

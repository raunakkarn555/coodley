export const BUILTIN_AVATARS = [
  { id: 'bolt', icon: 'bolt', color: '#3de8b0' },
  { id: 'owl', icon: 'brain', color: '#5ba4f5' },
  { id: 'fox', icon: 'flame', color: '#f5a623' },
  { id: 'rocket', icon: 'rocket', color: '#a87cf5' },
  { id: 'ghost', icon: 'ghost', color: '#f56565' },
  { id: 'robot', icon: 'bot', color: '#38bdf8' },
];

export function builtinAvatarById(id) {
  return BUILTIN_AVATARS.find((a) => a.id === id) || BUILTIN_AVATARS[0];
}

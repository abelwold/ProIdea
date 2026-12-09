export const milestones = [
  { id: 'course', phase: 'learning', date: '2024-06-14' },
  { id: 'certificate', phase: 'learning', date: '2025-02-28' },
  { id: 'role', phase: 'career', date: '2025-08-18' },
  { id: 'launch', phase: 'career', date: '2026-03-10' },
];

export function milestoneTimeline(phase = 'all', order = 'newest') {
  return milestones.filter(item => phase === 'all' || phase === item.phase)
    .sort((a, b) => order === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
}

export const family = [
  { id: 'mira', name: 'Mira Novak', generation: 1, parents: [] },
  { id: 'dario', name: 'Dario Novak', generation: 1, parents: [] },
  { id: 'lena', name: 'Lena Novak', generation: 2, parents: ['mira', 'dario'] },
  { id: 'ivo', name: 'Ivo Novak', generation: 2, parents: ['mira', 'dario'] },
  { id: 'nia', name: 'Nia Novak', generation: 3, parents: ['lena'] },
  { id: 'tomas', name: 'Tomas Novak', generation: 3, parents: ['ivo'] },
];

export function familyRelations(id) {
  const match = family.find(person => person.id === id);
  if (!match) return { parents: [], siblings: [], children: [] };
  return {
    parents: family.filter(person => match.parents.includes(person.id)),
    siblings: family.filter(person => person.id !== id && person.parents.some(parent => match.parents.includes(parent))),
    children: family.filter(person => person.parents.includes(id)),
  };
}

export const cloudFolders = ['projects', 'reference'];
export const cloudFiles = [
  { id: 'brief', filename: 'Brand brief.txt', folder: 'projects', access: 'team' },
  { id: 'checklist', filename: 'Launch checklist.txt', folder: 'projects', access: 'team' },
  { id: 'draft', filename: 'Personal notes.txt', folder: 'projects', access: 'owner' },
  { id: 'guide', filename: 'Style guide.txt', folder: 'reference', access: 'team' },
  { id: 'budget', filename: 'Budget draft.txt', folder: 'reference', access: 'owner' },
];

export function visibleCloudFiles(folder, role, query = '') {
  if (!cloudFolders.includes(folder) || !['owner', 'teammate'].includes(role)) return [];
  const needle = query.trim().toLowerCase();
  return cloudFiles.filter(file => file.folder === folder &&
    (role === 'owner' || file.access === 'team') && file.filename.toLowerCase().includes(needle));
}

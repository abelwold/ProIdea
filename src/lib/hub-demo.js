export const hubSections = ['trips', 'documents', 'memories'];
export const demoItems = [
  { id: 'rail', section: 'trips', date: '2026-05-16', tag: 'planned' },
  { id: 'coast', section: 'trips', date: '2026-08-08', tag: 'planned' },
  { id: 'packing', section: 'documents', date: '2026-05-04', tag: 'checklist' },
  { id: 'reservation', section: 'documents', date: '2026-04-29', tag: 'note' },
  { id: 'picnic', section: 'memories', date: '2026-04-26', tag: 'journal' },
  { id: 'recipe', section: 'memories', date: '2026-05-09', tag: 'recipe' },
];

function normalize(value) {
  return String(value).normalize('NFD').replace(/\p{M}/gu, '').replace(/[łŁ]/g, 'l').toLowerCase().trim();
}
export function findHubItems(items, { section, search = '', pinned = [], onlyPinned = false }) {
  const query = normalize(search);
  return items.filter(item => (
    item.section === section &&
    (!onlyPinned || pinned.includes(item.id)) &&
    (!query || normalize(`${item.title ?? ''} ${item.text ?? ''}`).includes(query))
  ));
}

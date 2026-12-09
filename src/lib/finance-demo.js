export const budget = 120000;
export const categories = ['essentials', 'transport', 'food', 'other'];
export const exampleExpenses = [
  { id: 1, title: 'supplies', category: 'essentials', cents: 35500 },
  { id: 2, title: 'train', category: 'transport', cents: 16500 },
  { id: 3, title: 'groceries', category: 'food', cents: 24550 },
  { id: 4, title: 'books', category: 'other', cents: 6500 },
];
export const initialDemo = { entries: exampleExpenses, nextId: 5 };

export function parseAmount(value) {
  const match = /^(\d{1,5})(?:[.,](\d{1,2}))?$/.exec(String(value).trim());
  if (!match) return null;
  const cents = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  return cents > 0 ? cents : null;
}

export function expenseTotals(entries) {
  const byCategory = Object.fromEntries(categories.map(key => [key, 0]));
  let total = 0;
  for (const { category, cents } of entries) {
    total += cents;
    byCategory[category] += cents;
  }
  return { byCategory, total, remaining: budget - total };
}

export function addExpense(state, { title, category, cents }) {
  const cleaned = title.trim();
  if (!cleaned || cleaned.length > 65 || !Number.isInteger(cents) || cents < 1 || cents > 9999999 || !categories.includes(category)) {
    return state;
  }
  return {
    entries: [...state.entries, { id: state.nextId, title: cleaned, category, cents, custom: true }],
    nextId: state.nextId + 1,
  };
}

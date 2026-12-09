export const keepsakes = ['letter', 'recipe', 'memory'];
export const openingDays = ['2030-12-09', '2035-12-09', '2040-12-09'];
export const sampleToday = '2026-12-09';

export function makeCapsule(keepsake, openingDay) {
  if (!keepsakes.includes(keepsake) || !openingDays.includes(openingDay)) return null;
  return { keepsake, openingDay };
}

export function canOpen(capsule, previewDay) {
  return Boolean(capsule && previewDay === capsule.openingDay);
}

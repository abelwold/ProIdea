import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { cloudFiles, family, familyRelations, milestones, milestoneTimeline, visibleCloudFiles } from '../src/lib/project-demos.js';
import { getAssetView, parseAssetValue, sampleAssets, updateAssetValue } from '../src/lib/asset-demo.js';
import { canOpen, keepsakes, makeCapsule, openingDays, sampleToday } from '../src/lib/vault-demo.js';
import { demoItems, findHubItems, hubSections } from '../src/lib/hub-demo.js';
import { addExpense, budget, expenseTotals, initialDemo, parseAmount } from '../src/lib/finance-demo.js';
import { contactFor, isService, serviceGroups, servicePrices } from '../src/data/services.js';

const locales = ['en', 'pl'].map(lang =>
  JSON.parse(readFileSync(new URL(`../src/i18n/locales/${lang}/translation.json`, import.meta.url), 'utf8'))
);
const serviceKeys = serviceGroups.flatMap(group => group.services);
assert.equal(serviceKeys.length, new Set(serviceKeys).size);
assert.deepEqual([...serviceKeys].sort(), Object.keys(servicePrices).sort());
for (const key of serviceKeys) {
  assert.equal(contactFor(key), `/contact?service=${key}`);
  for (const curr of ['PLN', 'EUR']) assert.ok(servicePrices[key][curr] > 0);
  for (const locale of locales) assert.ok(locale.services[key].title && locale.services[key].desc);
}
for (const bad of [undefined, '', 'constructor', '__proto__', '<script>', 'punchCard&service=portfolio']) {
  assert.equal(isService(bad), false);
  assert.equal(contactFor(bad), '/contact');
}
const flatten = (obj, path = '') => Object.entries(obj).flatMap(([key, value]) => {
  const full = path + key;
  return typeof value === 'string' ? [[full, value]] : flatten(value, full + '.');
});
const strings = locales.map(locale => new Map(flatten(locale.studio)));
const englishKeys = [...strings[0].keys()];
assert.deepEqual([...strings[1].keys()].filter(key => !/_(?:few|many)$/.test(key)).sort(), englishKeys.sort());
const tokens = value => (value.match(/\{\{\w+\}\}/g) ?? []).sort();
for (const key of englishKeys) assert.deepEqual(tokens(strings[0].get(key)), tokens(strings[1].get(key)), key);
for (const file of ['public/resume.pdf', 'public/resume.htm', 'dist/resume.pdf', 'dist/resume.htm']) assert.ok(!existsSync(file), file);
const sitemap = readFileSync('public/sitemap.xml', 'utf8');
for (const route of ['/projects', '/projects/loyalty-card', '/projects/finance-tracker', '/projects/unifiedlife-hub', '/projects/legacy-vault', '/projects/asset-manager', '/projects/milestone-tracker', '/projects/family-tree', '/projects/private-cloud', '/pricing', '/about', '/contact']) assert.ok(sitemap.includes(route + '</loc>'));
console.log('Verified service destinations and prices, EN/PL translation parity, sitemap routes, and CV exclusion.');

assert.equal(parseAmount('24,50'), 2450);
assert.equal(parseAmount(' 5.2 '), 520);
for (const malformed of ['-2', '0', '1e3', '.1', '1,200.20', '24.555', '100000', 'NaN']) assert.equal(parseAmount(malformed), null);
const start = expenseTotals(initialDemo.entries);
const demo = addExpense(initialDemo, { title: ' Sample lunch ', category: 'food', cents: 2450 });
const result = expenseTotals(demo.entries);
assert.equal(result.total, start.total + 2450);
assert.equal(result.remaining, budget - result.total);
assert.equal(result.byCategory.food, start.byCategory.food + 2450);
assert.equal(demo.entries.at(-1).title, 'Sample lunch');
assert.equal(initialDemo.entries.length, 4);
assert.equal(addExpense(demo, { title: 'Invalid category', category: '__proto__', cents: 500 }), demo);
assert.equal(addExpense(demo, { title: 'Zero amount', category: 'other', cents: 0 }), demo);
console.log('Verified amount validation, cent-accurate finance totals, and immutable sample data.');

const sampleHub = demoItems.map(item => ({ ...item, title: item.id === 'rail' ? 'Pociąg z Łodzi' : item.id }));
assert.deepEqual(hubSections.map(section => findHubItems(sampleHub, { section }).length), [2, 2, 2]);
assert.deepEqual(findHubItems(sampleHub, { section: 'trips', search: ' lodzi ' }).map(item => item.id), ['rail']);
assert.deepEqual(findHubItems(sampleHub, { section: 'documents', pinned: ['rail', 'packing'], onlyPinned: true }).map(item => item.id), ['packing']);
assert.deepEqual(findHubItems(sampleHub, { section: 'memories', search: '<script>' }), []);
for (const locale of locales) for (const item of demoItems) assert.ok(locale.studio.hub.items[item.id].title && locale.studio.hub.items[item.id].text);
console.log('Verified UnifiedLife sections, localized records, pinned filtering and Polish search normalization.');

for (const keepsake of keepsakes) {
  for (const day of openingDays) {
    const capsule = makeCapsule(keepsake, day);
    assert.deepEqual(capsule, { keepsake, openingDay: day });
    assert.equal(canOpen(capsule, sampleToday), false);
    assert.equal(canOpen(capsule, day), true);
  }
  for (const locale of locales) assert.ok(locale.studio.vault.items[keepsake].title && locale.studio.vault.items[keepsake].text);
}
assert.equal(makeCapsule('unknown', openingDays[0]), null);
assert.equal(makeCapsule('letter', sampleToday), null);
assert.equal(canOpen(null, openingDays[0]), false);
console.log('Verified the Legacy Vault opening gate, allowed sample choices, and localized keepsakes.');

const shared = getAssetView(sampleAssets, 'shared');
assert.equal(shared.total, 84800);
assert.deepEqual(shared.rows.map(asset => asset.id), ['land', 'piano']);
assert.deepEqual(shared.groups.map(group => group.value), [78000, 6800, 0]);
const revalued = updateAssetValue(sampleAssets, 'piano', 7500);
assert.equal(getAssetView(revalued, 'shared').total, shared.total + 700);
assert.equal(getAssetView(sampleAssets, 'shared').total, shared.total);
for (const malformed of ['-2', '0', '1e3', '.1', '1,200', '12 000', '100000000', 'NaN']) assert.equal(parseAssetValue(malformed), null);
assert.equal(parseAssetValue(' 7500 '), 7500);
assert.equal(updateAssetValue(sampleAssets, 'unknown', 123), sampleAssets);
assert.equal(updateAssetValue(sampleAssets, 'piano', 9.5), sampleAssets);
console.log('Verified Asset Manager filters, category and total calculations, validation, and immutable sample records.');

assert.deepEqual(milestoneTimeline('learning', 'oldest').map(item => item.id), ['course', 'certificate']);
assert.deepEqual(milestoneTimeline().map(item => item.id), ['launch', 'role', 'certificate', 'course']);
assert.deepEqual(familyRelations('lena').children.map(person => person.id), ['nia']);
assert.deepEqual(familyRelations('lena').siblings.map(person => person.id), ['ivo']);
assert.deepEqual(familyRelations('nia').parents.map(person => person.id), ['lena']);
assert.deepEqual(visibleCloudFiles('projects', 'owner', ' NOTES ').map(file => file.id), ['draft']);
assert.deepEqual(visibleCloudFiles('projects', 'teammate', ' NOTES '), []);
assert.deepEqual(visibleCloudFiles('reference', 'teammate').map(file => file.id), ['guide']);
assert.deepEqual(visibleCloudFiles('reference', 'invalid'), []);
for (const locale of locales) {
  for (const item of milestones) assert.ok(locale.studio.milestone.items[item.id].title && locale.studio.milestone.items[item.id].text);
  for (const person of family) assert.ok(locale.studio.tree.bios[person.id]);
  for (const file of cloudFiles) assert.ok(locale.studio.cloud.files[file.id]);
}
console.log('Verified timeline filters and ordering, family relationships, simulated cloud filtering, and localized records.');

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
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
assert.deepEqual([...strings[1].keys()].filter(key => !['demo.remaining_few', 'demo.remaining_many'].includes(key)).sort(), englishKeys.sort());
const tokens = value => (value.match(/\{\{\w+\}\}/g) ?? []).sort();
for (const key of englishKeys) assert.deepEqual(tokens(strings[0].get(key)), tokens(strings[1].get(key)), key);
for (const file of ['public/resume.pdf', 'public/resume.htm', 'dist/resume.pdf', 'dist/resume.htm']) assert.ok(!existsSync(file), file);
const sitemap = readFileSync('public/sitemap.xml', 'utf8');
for (const route of ['/projects', '/projects/loyalty-card', '/pricing', '/about', '/contact']) assert.ok(sitemap.includes(route + '</loc>'));
console.log('Verified service destinations and prices, EN/PL translation parity, sitemap routes, and CV exclusion.');

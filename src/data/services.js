export const serviceGroups = [
  { key: 'websites', services: ['landingPage', 'multiPage', 'portfolio', 'ecommerce'] },
  { key: 'tools', services: ['punchCard', 'restaurantMenu', 'adminDashboard', 'firebaseSetup', 'customFeature'] },
  { key: 'support', services: ['seoSetup', 'pwaOptimization', 'maintenance'] },
];

export const servicePrices = {
  punchCard: { PLN: 600, EUR: 139.53 },
  landingPage: { PLN: 300, EUR: 69.77 },
  multiPage: { PLN: 700, EUR: 162.79 },
  portfolio: { PLN: 450, EUR: 104.65 },
  ecommerce: { PLN: 1000, EUR: 232.56 },
  restaurantMenu: { PLN: 650, EUR: 151.16 },
  firebaseSetup: { PLN: 300, EUR: 69.77 },
  adminDashboard: { PLN: 800, EUR: 186.05 },
  pwaOptimization: { PLN: 250, EUR: 58.14 },
  seoSetup: { PLN: 200, EUR: 46.51 },
  maintenance: { PLN: 150, EUR: 34.88 },
  customFeature: { PLN: 200, EUR: 46.51 },
};

export function isService(key) {
  return typeof key === 'string' && Object.hasOwn(servicePrices, key);
}

export function contactFor(key) {
  return isService(key) ? `/contact?service=${key}` : '/contact';
}

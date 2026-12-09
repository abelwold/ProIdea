export const assetOwners = ['maya', 'leon', 'shared'];
export const sampleAssets = [
  { id: 'studio', owner: 'maya', category: 'property', value: 265000 },
  { id: 'land', owner: 'shared', category: 'property', value: 78000 },
  { id: 'bicycle', owner: 'leon', category: 'equipment', value: 4200 },
  { id: 'piano', owner: 'shared', category: 'equipment', value: 6800 },
  { id: 'prints', owner: 'maya', category: 'collection', value: 3100 },
];
export const assetCategories = ['property', 'equipment', 'collection'];

export function getAssetView(assets, owner) {
  const rows = owner === 'all' ? assets : assets.filter(asset => asset.owner === owner);
  const groups = assetCategories.map(key => ({
    key, value: rows.reduce((sum, asset) => sum + (asset.category === key ? asset.value : 0), 0),
  }));
  return { rows, groups, total: groups.reduce((sum, group) => sum + group.value, 0) };
}

export function parseAssetValue(input) {
  const value = input.trim();
  if (!/^\d{1,8}$/.test(value)) return null;
  const amount = Number(value);
  return amount > 0 ? amount : null;
}

export function updateAssetValue(assets, id, amount) {
  if (!Number.isInteger(amount) || amount < 1 || amount > 99999999 || !assets.some(asset => asset.id === id)) return assets;
  return assets.map(asset => asset.id === id ? { ...asset, value: amount } : asset);
}

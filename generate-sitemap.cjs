const { writeFileSync } = require('node:fs');
const origin = 'https://pro-idea-abels-projects-56f2149c.vercel.app';
const routes = ['/', '/projects', '/projects/loyalty-card', '/projects/finance-tracker', '/projects/unifiedlife-hub', '/projects/legacy-vault', '/projects/asset-manager', '/projects/milestone-tracker', '/projects/family-tree', '/projects/private-cloud', '/pricing', '/about', '/contact'];
const entries = routes.map(route => `  <url><loc>${origin}${route}</loc></url>`).join('\n');
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`);

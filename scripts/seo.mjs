import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer, loadEnv, transformWithEsbuild } from 'vite';

const env = loadEnv('production', process.cwd(), 'VITE_');
const configured =
  process.env.VITE_SITE_URL ||
  env.VITE_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : '');
const site = configured ? new URL(configured).origin : null;
const template = await readFile('dist/index.html', 'utf8');
const server = await createServer({
  mode: 'production',
  server: { middlewareMode: true, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  appType: 'custom',
});
let renderPage;
try {
  ({ renderPage } = await server.ssrLoadModule('/src/entry-server.tsx'));
} finally {
  await server.close();
}
const { code } = await transformWithEsbuild(
  await readFile('src/data/projects.ts', 'utf8'),
  'projects.ts',
  { format: 'esm', loader: 'ts' },
);
const { projects } = await import(
  'data:text/javascript;base64,' + Buffer.from(code).toString('base64')
);
const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
const title = 'Lokesh Sharma — Node.js Backend Developer';
const description =
  'Lokesh Sharma is a Backend & Full Stack Developer with 2.5+ years of experience building Node.js, NestJS, TypeScript, React.js, Next.js and MongoDB systems.';

function render(pageTitle, summary, path, home = false) {
  const url = site ? new URL(path, site).href : null;
  const tags =
    '<meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"><meta property="og:title" content="' +
    escape(pageTitle) +
    '"><meta property="og:description" content="' +
    escape(summary) +
    '">' +
    (site
      ? '<meta property="og:image" content="' +
        site +
        '/social-preview.png"><meta property="og:url" content="' +
        url +
        '"><link rel="canonical" href="' +
        url +
        '">'
      : '');
  const schema = home
    ? '<script type="application/ld+json">' +
      JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Person',
            name: 'Lokesh Sharma',
            jobTitle: 'Node.js Backend Developer',
            email: 'mailto:lokeshsharma0915@gmail.com',
            worksFor: {
              '@type': 'Organization',
              name: 'Delaine Technologies Pvt. Ltd.',
            },
            ...(url ? { url } : {}),
          },
          {
            '@type': 'WebSite',
            name: 'Lokesh Sharma Portfolio',
            ...(url ? { url } : {}),
          },
        ],
      }).replaceAll('<', '\\u003c') +
      '</script>'
    : '';
  const html = home
    ? template
    : template.replace(/<link rel="preload" as="image"[^>]*>/, '');
  return html
    .replace(
      '<div id="root"></div>',
      () =>
        '<div id="root" data-route="' +
        escape(path) +
        '">' +
        renderPage(path) +
        '</div>',
    )
    .replace(/<title>.*?<\/title>/, '<title>' + escape(pageTitle) + '</title>')
    .replace(
      /<meta name="description" content="[^"]*">/,
      '<meta name="description" content="' + escape(summary) + '">',
    )
    .replace('</head>', tags + schema + '</head>');
}

await writeFile('dist/index.html', render(title, description, '/', true));
await writeFile(
  'dist/404.html',
  render(
    'Page not found — Lokesh Sharma',
    'Find projects and experience on the portfolio home page.',
    '/404',
  ).replace('</head>', '<meta name="robots" content="noindex"></head>'),
);
await mkdir('dist/projects', { recursive: true });
for (const project of projects) {
  const path = '/projects/' + project.slug;
  await writeFile(
    'dist' + path + '.html',
    render(project.name + ' — Lokesh Sharma', project.overview, path),
  );
}
const paths = ['/', ...projects.map((project) => '/projects/' + project.slug)];
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    (site
      ? paths
          .map(
            (path) =>
              '<url><loc>' + escape(new URL(path, site).href) + '</loc></url>',
          )
          .join('')
      : '') +
    '</urlset>',
);
await writeFile(
  'dist/robots.txt',
  site
    ? 'User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n'
    : 'User-agent: *\nDisallow: /\n',
);

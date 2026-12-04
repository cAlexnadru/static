import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const SITE_ORIGIN = 'https://alexandruchiujdea.eu';

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/^p-/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const projectsSource = fs.readFileSync(path.join(rootDir, 'js', 'projects.js'), 'utf8');

const sandbox = {};
vm.runInNewContext(`${projectsSource}\nthis.__projectsConfig = projectsConfig;`, sandbox);
const projectsConfig = sandbox.__projectsConfig;

const allProjects = [
  ...(projectsConfig.concepts || []),
  ...(projectsConfig.showcases || []),
  ...(projectsConfig.useCases || []),
].map((project) => ({
  ...project,
  slug: project.slug || slugify(project.id || project.title),
}));

const projectsDir = path.join(rootDir, 'projects');
fs.mkdirSync(projectsDir, { recursive: true });

for (const project of allProjects) {
  const pageTitle = `${project.title} — Alexandru-Tudor Chiujdea`;
  const pageDesc = project.description;
  const pageUrl = `${SITE_ORIGIN}/projects/${project.slug}`;

  let html = indexHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttr(pageTitle)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${escapeHtmlAttr(pageDesc)}">`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*">/,
    `<link rel="canonical" href="${escapeHtmlAttr(pageUrl)}">`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*">/,
    `<meta property="og:title" content="${escapeHtmlAttr(pageTitle)}">`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*">/,
    `<meta property="og:description" content="${escapeHtmlAttr(pageDesc)}">`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*">/,
    `<meta property="og:url" content="${escapeHtmlAttr(pageUrl)}">`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*">/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(pageTitle)}">`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*">/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(pageDesc)}">`
  );

  const outDir = path.join(projectsDir, project.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  console.log(`Generated /projects/${project.slug}/index.html`);
}

console.log(`Done: ${allProjects.length} project routes generated.`);

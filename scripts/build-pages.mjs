import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = join(projectRoot, 'dist');
const publishFiles = ['index.html', 'styles.css', 'app.js', 'data.js', 'favicon.svg', 'assets'];
const routes = ['discover', 'brands', 'creators', 'gifting', 'how-it-works', 'faq', 'about', 'contact'];

await mkdir(outputRoot, { recursive: true });
await Promise.all(publishFiles.map(file => cp(join(projectRoot, file), join(outputRoot, file), { recursive: true })));

const indexHtml = await readFile(join(projectRoot, 'index.html'), 'utf8');
const nestedIndexHtml = indexHtml.replace(/(href|src)="\.\//g, '$1="../');
await Promise.all(routes.map(async route => {
  const routeDirectory = join(outputRoot, route);
  await mkdir(routeDirectory, { recursive: true });
  await writeFile(join(routeDirectory, 'index.html'), nestedIndexHtml);
}));

process.stdout.write(`Prepared GitHub Pages site in ${outputRoot}\n`);

/**
 * Post-export optimisation (Node built-ins only).
 *
 * Next.js App Router injects its router/React runtime into every static page,
 * even when the tree contains zero Client Components. This portfolio uses only
 * HTML, CSS and semantic anchors: hydrating it would download ~184 KB of
 * compressed JavaScript for no functional benefit. This script removes those
 * hydration scripts from the exported HTML, keeps the project-owned JSON-LD,
 * and deletes the now-unused RSC payloads and JS chunks.
 *
 * It runs after `next build`, never against source files.
 */
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = fileURLToPath(new URL('../out/', import.meta.url));
const publicDirs = new Set(['icons', 'images', 'documents']);

const scriptTag = /<script\b(?![^>]*\btype="application\/ld\+json")[^>]*>[\s\S]*?<\/script\s*>/gi;
const scriptPreload = /<link\b[^>]*\bas="script"[^>]*>/gi;

async function collect(directory, relative = '') {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    const relativePath = join(relative, entry.name);
    if (entry.isDirectory()) files.push(...(await collect(path, relativePath)));
    else files.push({ path, relativePath });
  }
  return files;
}

const files = await collect(outDir);
let htmlCount = 0;
let scriptCount = 0;
let deletedCount = 0;

for (const file of files) {
  const topLevel = file.relativePath.split(/[\\/]/)[0];

  if (file.relativePath.endsWith('.html')) {
    const html = await readFile(file.path, 'utf8');
    const preloads = html.match(scriptPreload)?.length ?? 0;
    const scripts = html.match(scriptTag)?.length ?? 0;
    const pruned = html.replace(scriptPreload, '').replace(scriptTag, '');

    // Fail loudly if the export format changes and something unexpected remains.
    const remaining = pruned.replace(
      /<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script\s*>/gi,
      '',
    );
    if (/<script\b|as="script"/i.test(remaining)) {
      throw new Error(`Unhandled script tag remains in ${file.relativePath}`);
    }

    if (preloads + scripts > 0) {
      await writeFile(file.path, pruned);
      scriptCount += preloads + scripts;
      htmlCount += 1;
    }
    continue;
  }

  if (publicDirs.has(topLevel)) continue;

  const isRuntimeJs = file.relativePath.endsWith('.js');
  const filename = file.relativePath.split(/[\\/]/).at(-1) ?? '';
  // Only Next.js RSC payloads; keep metadata files such as robots.txt.
  const isRscPayload = filename === 'index.txt' || filename.startsWith('__next.');

  if (isRuntimeJs || isRscPayload) {
    await rm(file.path);
    deletedCount += 1;
  }
}

// GitHub Pages ignores paths beginning with "_" unless this marker is present;
// the exported CSS lives in `_next/static/`.
await writeFile(join(outDir, '.nojekyll'), '');

console.log(
  `Static pruning: ${scriptCount} script/preload tags removed from ${htmlCount} HTML files; ` +
    `${deletedCount} unused JS/RSC assets deleted.`,
);

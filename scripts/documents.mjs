#!/usr/bin/env node
/**
 * Page images for the document viewer (src/scripts/documents.ts).
 *
 *   npm run documents       # macOS only, after adding or changing a PDF
 *
 * Finds every "/images/….pdf" named in src/content, draws its pages, and writes
 *   public/media/documents/<name>/<page>-<width>.webp   (240, 1000, 1800)
 * and src/content/documents.json with each page's shape and links.
 */
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(root, 'src/content');
const OUT = path.join(root, 'public/media/documents');
const WIDTHS = [240, 1000, 1800];

const refs = new Set();
for (const file of (await readdir(CONTENT)).filter((f) => f.endsWith('.ts'))) {
  const text = await readFile(path.join(CONTENT, file), 'utf8');
  for (const m of text.matchAll(/["'`](\/images\/[^"'`]+\.pdf)["'`]/gi)) refs.add(m[1]);
}

const documents = {};
for (const src of [...refs].sort()) {
  const pdf = path.join(root, 'public', src);
  const name = path.basename(src, path.extname(src)).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const dir = path.join(OUT, name);
  const temp = await mkdtemp(path.join(os.tmpdir(), 'pages-'));
  const pages = JSON.parse(execFileSync('swift', [path.join(root, 'scripts/pdf-pages.swift'), pdf, temp, String(WIDTHS.at(-1))], { encoding: 'utf8' }));
  await mkdir(dir, { recursive: true });
  await Promise.all(
    pages.flatMap((_, i) =>
      WIDTHS.map((w) =>
        sharp(path.join(temp, `${i + 1}.png`)).resize({ width: w }).webp({ quality: w === 240 ? 74 : 82, smartSubsample: true }).toFile(path.join(dir, `${i + 1}-${w}.webp`)),
      ),
    ),
  );
  await rm(temp, { recursive: true });
  documents[src] = { base: `/media/documents/${name}`, bytes: (await stat(pdf)).size, pages };
  console.log(`${src}: ${pages.length} page${pages.length === 1 ? '' : 's'}`);
}
await writeFile(path.join(CONTENT, 'documents.json'), `${JSON.stringify(documents, null, 1)}\n`);

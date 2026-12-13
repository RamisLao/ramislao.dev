// Makes the small gallery thumbnails: for every local image or video in a project's
// or teaching entry's `media`, writes <name>-thumb.jpg next to it (144 px tall).
// The sheet shows these instead of loading each video just to draw its first frame.
//
//   npm run thumbs           only missing or outdated thumbnails
//   npm run thumbs -- --all  remake every thumbnail
//
// Needs ffmpeg on the PATH.
import { readdirSync, existsSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(root, 'public');
const remakeAll = process.argv.includes('--all');

const HEIGHT = 144; // 2× the 64 px thumbnail strip, so it stays sharp on high-DPI screens
const VIDEO = /\.(mp4|webm|m4v|mov)$/i;
const IMAGE = /\.(jpe?g|png|gif|webp)$/i;

/** The thumbnail path for a media file: clip.mp4 → clip-thumb.jpg (must match thumbSrc in parts.js). */
export const thumbPath = (file) => file.replace(/\.\w+$/, '-thumb.jpg');

async function entries() {
  const list = [];
  const projectsDir = join(root, 'src/data/projects');
  for (const f of readdirSync(projectsDir)) {
    if (!f.endsWith('.js') || f.startsWith('_')) continue;
    const p = (await import(pathToFileURL(join(projectsDir, f)))).default;
    list.push({ media: p.media, base: `/media/projects/${p.id}/` });
  }
  const { teaching } = await import(pathToFileURL(join(root, 'src/data/teaching.js')));
  for (const t of teaching) {
    list.push({ media: t.media, base: `/media/teaching/${t.id}/` });
  }
  return list;
}

let made = 0;
let skipped = 0;
for (const { media, base } of await entries()) {
  if (!Array.isArray(media) || media.length < 2) continue; // one item → no thumbnail strip
  for (const item of media) {
    const src = typeof item === 'string' ? item : item?.src;
    if (!src || /^(https?:)?\/\//.test(src)) continue; // YouTube, Instagram…
    const web = src.startsWith('/') ? src : base + src.replace(/^\.\//, '');
    const file = join(publicDir, web);
    if (!(VIDEO.test(file) || IMAGE.test(file))) continue;
    if (!existsSync(file)) {
      console.warn(`missing: ${web}`);
      continue;
    }
    const out = thumbPath(file);
    if (!remakeAll && existsSync(out) && statSync(out).mtimeMs >= statSync(file).mtimeMs) {
      skipped++;
      continue;
    }
    const seek = VIDEO.test(file) ? ['-ss', '0.1'] : [];
    execFileSync('ffmpeg', ['-v', 'error', '-y', ...seek, '-i', file, '-frames:v', '1', '-vf', `scale=-2:${HEIGHT}:flags=lanczos`, '-q:v', '5', out]);
    console.log(`made: ${thumbPath(web)}`);
    made++;
  }
}
console.log(`${made} made, ${skipped} already up to date`);

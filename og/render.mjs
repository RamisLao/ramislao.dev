// Remakes the link-preview image: og/card.html → public/og-image.jpg (1200 × 630),
// and the LinkedIn header: og/linkedin.html → cv/pdf/linkedin-header.png (1584 × 396).
// Needs Chrome or Edge, and ffmpeg (for the JPG). Run with: npm run og
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const here = fileURLToPath(new URL('.', import.meta.url));
const browsers = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
const browser = browsers.find(existsSync);
if (!browser) throw new Error('No Chrome or Edge found: add its path to og/render.mjs');

function shoot(html, png, width, height, scale) {
  execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    `--force-device-scale-factor=${scale}`,
    `--window-size=${width},${height}`,
    '--virtual-time-budget=2000', // gives the font time to load
    `--screenshot=${png}`,
    pathToFileURL(join(here, html)).href,
  ], { stdio: 'ignore' });
}

const png = join(here, 'card.png');
const jpg = join(here, '..', 'public', 'og-image.jpg');
shoot('card.html', png, 1200, 630, 1);
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', png, '-q:v', '3', jpg]);
rmSync(png);
console.log('Made public/og-image.jpg');

// At LinkedIn's own size, so it shrinks the image less. It goes next to the CVs, outside the public repo.
const out = join(here, '..', 'cv', 'pdf');
mkdirSync(out, { recursive: true });
shoot('linkedin.html', join(out, 'linkedin-header.png'), 1584, 396, 1);
console.log('Made cv/pdf/linkedin-header.png');

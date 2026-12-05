// Remakes the link-preview image: og/card.html → public/og-image.jpg (1200 × 630).
// Needs Chrome or Edge, and ffmpeg (for the JPG). Run with: npm run og
import { execFileSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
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

const png = join(here, 'card.png');
const jpg = join(here, '..', 'public', 'og-image.jpg');
execFileSync(browser, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1200,630',
  '--virtual-time-budget=2000', // gives the font time to load
  `--screenshot=${png}`,
  pathToFileURL(join(here, 'card.html')).href,
], { stdio: 'ignore' });
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', png, '-q:v', '3', jpg]);
rmSync(png);
console.log('Made public/og-image.jpg');

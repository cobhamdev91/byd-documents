#!/usr/bin/env node
/**
 * Render all Vietnamese vector SVG diagrams in assets/diagrams-vi/*.svg
 * to crisp 2x Retina PNGs alongside each SVG using Headless Google Chrome.
 *
 * Usage:
 *   node scripts/render-diagrams.mjs          # render all SVGs
 *   node scripts/render-diagrams.mjs lane-    # render matching subset
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIAGRAM_DIR = path.join(ROOT, 'assets', 'diagrams-vi');
function findChromeBin() {
  const candidates = [
    process.env.CHROME_BIN,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Google Chrome executable. Set CHROME_BIN environment variable.');
}

const CHROME_BIN = findChromeBin();

function parseDimensions(svgText, filename) {
  const vb = svgText.match(/viewBox\s*=\s*["']\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)\s*["']/i);
  if (vb) {
    return { width: Math.ceil(Number(vb[1])), height: Math.ceil(Number(vb[2])) };
  }
  const w = svgText.match(/\bwidth\s*=\s*["']([\d.]+)/i);
  const h = svgText.match(/\bheight\s*=\s*["']([\d.]+)/i);
  if (w && h) {
    return { width: Math.ceil(Number(w[1])), height: Math.ceil(Number(h[1])) };
  }
  throw new Error(`Cannot determine width/height from viewBox in ${filename}`);
}

function main() {
  if (!fs.existsSync(CHROME_BIN)) {
    console.error(`Chrome binary not found at ${CHROME_BIN}`);
    process.exit(1);
  }
  const filter = process.argv[2] || '';
  const files = fs
    .readdirSync(DIAGRAM_DIR)
    .filter((f) => f.endsWith('.svg') && (!filter || f.includes(filter)))
    .sort();

  if (files.length === 0) {
    console.log('No matching SVG files found.');
    return;
  }

  let rendered = 0;
  for (const file of files) {
    const svgPath = path.join(DIAGRAM_DIR, file);
    const pngPath = svgPath.replace(/\.svg$/, '.png');
    const svgText = fs.readFileSync(svgPath, 'utf8');
    const { width, height } = parseDimensions(svgText, file);

    execFileSync(
      CHROME_BIN,
      [
        '--headless',
        '--no-sandbox',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=2',
        `--window-size=${width},${height}`,
        '--default-background-color=ffffff',
        `--screenshot=${pngPath}`,
        pathToFileURL(svgPath).href,
      ],
      { stdio: ['ignore', 'ignore', 'pipe'] }
    );
    const sizeKB = (fs.statSync(pngPath).size / 1024).toFixed(1);
    console.log(`Rendered ${path.basename(pngPath)} (${width}x${height} @2x, ${sizeKB} KB)`);
    rendered++;
  }
  console.log(`Done: ${rendered}/${files.length} diagrams rendered.`);
}

main();


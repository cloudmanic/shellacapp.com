/*
  shots.mjs
  shellacapp.com

  Created on 2026-12-13.
  Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.

  Saves every product picture in mockups/ as a PNG in assets/images/shots/.
  Run it with: npm run shots            (every scene)
          or:  npm run shots mac-chat   (the scenes named)
  It uses the Chrome that is already on the machine, so the pictures get the Mac's own fonts.
*/

import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const page_url = 'file://' + path.join(root, 'mockups', 'index.html');
const out = path.join(root, 'assets', 'images', 'shots');

// Opens each scene and saves the element marked "shot" with a clear background, so the
// rounded corners of a window or a phone stay see-through.
async function main() {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1500, height: 1100 }, deviceScaleFactor: 2 });
  await page.goto(page_url);
  const all = await page.evaluate(() => window.SCENE_NAMES);
  const names = process.argv.length > 2 ? process.argv.slice(2) : all;
  for (const name of names) {
    await page.goto(`${page_url}?scene=${name}`);
    await page.locator('#shot').screenshot({ path: path.join(out, `${name}.png`), omitBackground: true });
    console.log('saved', name);
  }
  await browser.close();
}

main();

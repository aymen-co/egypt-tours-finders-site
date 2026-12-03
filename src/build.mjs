import { cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { aboutPage } from './pages/about.mjs';
import { contactPage } from './pages/contact.mjs';
import { homePage } from './pages/home.mjs';
import { tourPage } from './pages/tour.mjs';
import { toursPage } from './pages/tours.mjs';

const DIST = 'dist';

/** Every page, in the order it is written to dist/. */
const pages = [
  ['index.html', homePage()],
  ['tours.html', toursPage()],
  ['about.html', aboutPage()],
  ['contact.html', contactPage()],
  ['tour.html', tourPage()],
];

/** Copy the files in public/ (robots.txt, icons, ...) straight into dist/. */
const copyPublic = async () => {
  const files = await readdir('public');
  for (const file of files) {
    await cp(join('public', file), join(DIST, file), { recursive: true });
  }
};

const build = async () => {
  await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });
  await cp('src/styles/main.css', join(DIST, 'styles.css'));
  await cp('src/scripts/main.js', join(DIST, 'main.js'));
  await copyPublic();
  for (const [file, html] of pages) await writeFile(join(DIST, file), html);
  console.log('built dist/');
};

await build();

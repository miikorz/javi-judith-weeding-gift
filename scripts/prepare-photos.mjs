import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const originals = new URL('assets/', root);
const output = new URL('public/photos/', root);

// Some originals contain small gallery arrows or dots at their edges.
const crops = {
  'javi-2': [0.02, 0.01, 0.02, 0.04],
  'javi-judith': [0.04, 0.01, 0.04, 0.04],
  'javi-judith-bailey': [0.01, 0.01, 0.01, 0.04],
  'javi-judith-thor': [0.04, 0.01, 0.01, 0.02],
  'judith-2': [0.04, 0.01, 0.01, 0.01],
  'judith-thor-2': [0.04, 0.01, 0.01, 0.01],
};

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
const files = (await readdir(originals)).filter((file) => file.endsWith('.png'));

for (const file of files) {
  const name = file.slice(0, -4);
  const input = fileURLToPath(new URL(file, originals));
  const { width, height } = await sharp(input).metadata();
  const [left, top, right, bottom] = crops[name] ?? [0, 0, 0, 0];
  const crop = {
    left: Math.round(width * left),
    top: Math.round(height * top),
    width: width - Math.round(width * left) - Math.round(width * right),
    height: height - Math.round(height * top) - Math.round(height * bottom),
  };
  for (const [suffix, maxWidth] of [['', 1600], ['-480', 480], ['-800', 800]]) {
    await sharp(input).extract(crop).resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(fileURLToPath(new URL(`${name}${suffix}.webp`, output)));
  }
}

console.log(`Prepared ${files.length} photos.`);

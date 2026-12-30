import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const originals = new URL('assets/', root);
const output = new URL('public/photos/', root);

// A few originals are Instagram screenshots with arrows or dots at the edges.
// [left, top, right, bottom] as a share of the source width / height.
const crops = {
  'javi-2': [0.025, 0.012, 0.025, 0.045],
  'javi-judith': [0.045, 0.012, 0.045, 0.045],
  'javi-judith-bailey': [0.022, 0.012, 0.012, 0.045],
  'javi-judith-thor': [0.045, 0.012, 0.015, 0.028],
  'judith-2': [0.045, 0.012, 0.015, 0.015],
  'judith-thor-2': [0.045, 0.012, 0.015, 0.015],
};

const outputs = [['', 1800], ['-1200', 1200], ['-800', 800], ['-480', 480]];
const manifest = {};

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const files = (await readdir(originals)).filter((file) => file.endsWith('.png')).sort();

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
  const widths = [];

  for (const [suffix, maxWidth] of outputs) {
    const targetWidth = Math.min(maxWidth, crop.width);
    const buffer = await sharp(input)
      .extract(crop)
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality: suffix === '' ? 84 : 82, effort: 5 })
      .toBuffer();
    const info = await sharp(buffer).metadata();
    await writeFile(fileURLToPath(new URL(`${name}${suffix}.webp`, output)), buffer);
    widths.push({ suffix, width: info.width, height: info.height });
  }

  manifest[name] = { width: crop.width, height: crop.height, widths };
}

// Social share card made from the hero photo.
await sharp(fileURLToPath(new URL('javi-judith-bailey-2.png', originals)))
  .resize({ width: 1200, height: 630, fit: 'cover', position: 'left' })
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(fileURLToPath(new URL('public/share.jpg', root)));

await writeFile(fileURLToPath(new URL('manifest.json', output)), JSON.stringify(manifest, null, 2));
console.log(`Prepared ${files.length} photos and share.jpg.`);

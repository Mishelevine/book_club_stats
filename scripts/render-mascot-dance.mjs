// Development only: render the existing artwork with native canvas animation.
import { readFile, mkdir, writeFile } from 'node:fs/promises';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = new URL('../', import.meta.url);
const output = new URL('.qa/dance-frames/', root);
await mkdir(output, { recursive: true });
const sprites = await Promise.all(['book-mascot.png', 'book-mascot-blink.png'].map(async name =>
  `data:image/png;base64,${(await readFile(new URL(`assets/${name}`, root))).toString('base64')}`));
const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
try {
  const page = await browser.newPage();
  const frames = await page.evaluate(async sources => {
    const images = await Promise.all(sources.map(async source => {
      const image = new Image();
      image.src = source;
      await image.decode();
      return image;
    }));
    // Every frame uses the same existing sprite bounds and a fixed foot anchor.
    const source = document.createElement('canvas');
    source.width = images[0].width;
    source.height = images[0].height;
    const sourceContext = source.getContext('2d');
    sourceContext.drawImage(images[0], 0, 0);
    const pixels = sourceContext.getImageData(0, 0, source.width, source.height).data;
    let left = source.width, right = 0, top = source.height, bottom = 0;
    for (let y = 0; y < source.height; y++) {
      for (let x = 0; x < source.width; x++) {
        if (pixels[(y * source.width + x) * 4 + 3] < 128) continue;
        left = Math.min(left, x); right = Math.max(right, x + 1);
        top = Math.min(top, y); bottom = Math.max(bottom, y + 1);
      }
    }
    const height = 300;
    const width = height * (right - left) / (bottom - top);
    // Time, horizontal movement, vertical movement, angle, width, height.
    const poses = [
      [0, 0, 0, 0, 1, 1], [1300, 0, 0, 0, 1, 1],
      [1550, -12, -4, -9, 1, 1], [1800, 0, 0, 0, 1, 1],
      [2050, 12, -4, 9, 1, 1], [2300, 0, 0, 0, 1, 1],
      [2500, -10, -3, -7, 1, 1], [2700, 10, -3, 7, 1, 1],
      [2900, 0, 0, 0, 1, 1], [3150, 0, 0, 0, 1.08, 0.86],
      [3350, 0, -30, -3, 0.97, 1.03], [3550, 0, -54, -5, 1, 1],
      [3750, 0, -28, 3, 1, 1], [3950, 0, 0, 0, 1.12, 0.84],
      [4150, 0, -9, 0, 0.98, 1.02], [4350, 0, 0, -3, 1, 1],
      [4550, 0, 0, 2, 1, 1], [4800, 0, 0, 0, 1, 1],
      [6500, 0, 0, 0, 1, 1],
    ];
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 400;
    const context = canvas.getContext('2d');
    context.imageSmoothingEnabled = false;
    const result = [];
    for (let time = 0; time <= 6500; time += 50) {
      const end = poses.findIndex(pose => pose[0] > time);
      const a = end < 0 ? poses.at(-1) : poses[Math.max(0, end - 1)];
      const b = end < 0 ? a : poses[end];
      const linear = a === b ? 0 : (time - a[0]) / (b[0] - a[0]);
      const eased = (1 - Math.cos(linear * Math.PI)) / 2;
      const [x, y, angle, scaleX, scaleY] = a.slice(1).map((value, index) => value + (b[index + 1] - value) * eased);
      const blink = (time >= 650 && time < 800) || (time >= 3450 && time < 3650) || (time >= 4650 && time < 4800);
      context.clearRect(0, 0, 400, 400);
      context.save();
      context.translate(200 + Math.round(x), 374 + Math.round(y));
      context.rotate(angle * Math.PI / 180);
      context.scale(scaleX, scaleY);
      context.drawImage(images[blink ? 1 : 0], left, top, right - left, bottom - top, -width / 2, -height, width, height);
      context.restore();
      result.push(canvas.toDataURL('image/png').split(',')[1]);
    }
    return result;
  }, sprites);
  for (const [index, frame] of frames.entries()) {
    await writeFile(new URL(`${String(index).padStart(3, '0')}.png`, output), Buffer.from(frame, 'base64'));
  }
  await writeFile(new URL('assets/book-mascot-dance-still.png', root), Buffer.from(frames[0], 'base64'));
  await writeFile(new URL('sequence.json', output), JSON.stringify({ count: frames.length, duration: 50 }));
  console.log(`Rendered ${frames.length} dance frames with the existing mascot artwork.`);
} finally {
  await browser.close();
}

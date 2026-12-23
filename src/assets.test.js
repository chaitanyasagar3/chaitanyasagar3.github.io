// @vitest-environment node
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Guards against very heavy images being added (or added back) to the bundle.
const MAX_IMAGE_BYTES = 1024 * 1024;
const IMAGE_DIR = join(process.cwd(), 'src/assets/img');

test('no image in src/assets/img is larger than 1 MB', () => {
  const files = readdirSync(IMAGE_DIR, { recursive: true })
    .map((name) => ({ name, stats: statSync(join(IMAGE_DIR, name)) }))
    .filter(({ stats }) => stats.isFile())
    .map(({ name, stats }) => ({ name, bytes: stats.size }));

  expect(files.length).toBeGreaterThan(0);
  expect(files.filter(({ bytes }) => bytes > MAX_IMAGE_BYTES)).toEqual([]);
});

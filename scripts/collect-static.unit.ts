import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
// @ts-expect-error plain ESM build script without type declarations
import { collectStatic } from './collect-static.mjs';

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'collect-static-'));
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

describe('collectStatic', () => {
  it('copies the prerendered public output into dist without the Vite manifest', async () => {
    const pub = join(root, '.output/public');
    await mkdir(join(pub, '_build/assets'), { recursive: true });
    await mkdir(join(pub, '.vite'), { recursive: true });
    await writeFile(join(pub, 'index.html'), '<html>ok</html>');
    await writeFile(join(pub, '_build/assets/app.js'), 'js');
    await writeFile(join(pub, '.vite/manifest.json'), '{}');
    await mkdir(join(root, 'dist'));
    await writeFile(join(root, 'dist/stale.txt'), 'old');

    const out = await collectStatic(root);

    expect(out).toBe(join(root, 'dist'));
    expect(await readFile(join(out, 'index.html'), 'utf8')).toBe('<html>ok</html>');
    expect(await readFile(join(out, '_build/assets/app.js'), 'utf8')).toBe('js');
    expect((await readdir(out)).sort()).toEqual(['_build', 'index.html']);
  });

  it('fails loudly when the prerender did not produce index.html', async () => {
    await mkdir(join(root, '.output/public'), { recursive: true });
    await expect(collectStatic(root)).rejects.toThrow(/index\.html/);
  });
});

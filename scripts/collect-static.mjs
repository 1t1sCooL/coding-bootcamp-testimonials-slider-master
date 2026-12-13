import { cp, rm, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const collectStatic = async (root) => {
  const from = resolve(root, '.output/public');
  const to = resolve(root, 'dist');
  await stat(resolve(from, 'index.html'));
  await rm(to, { recursive: true, force: true });
  await cp(from, to, { recursive: true });
  await rm(resolve(to, '.vite'), { recursive: true, force: true });
  return to;
};

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
  const out = await collectStatic(root);
  console.log(`static site collected into ${out}`);
}

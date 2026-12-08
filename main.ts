import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  const src = join(BOT_DIR, 'POSTS.json');
  const dst = join(OUTPUT_DIR, 'POSTS.json');
  copyFileSync(src, dst);
} catch (err) {
  console.error(`POSTS.json: ${src} -> ${dst}; ${(err as Error).message}`);
  process.exit(1);
}

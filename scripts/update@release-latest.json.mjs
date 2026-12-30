import { writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptsDir = dirname(fileURLToPath(import.meta.url));
const outfile = resolve(scriptsDir, '../release-latest.json');

const payload = {
  tag_name: process.env.TAG_NAME || 'unknown',
  created_at: process.env.RELEASE_CREATED_AT || 'unknown',
};

const fileContent = JSON.stringify(payload, null, 2) + '\n';

await writeFile(outfile, fileContent, { encoding: 'utf8', flag: 'w' });

console.log(`write into ${outfile}`);
console.log(fileContent);
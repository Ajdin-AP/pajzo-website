// Packs an app file for the private download page (api/get.mjs).
//
//   node scripts/pack-download.mjs <key> <file> <icon.png> '<json details>'
//
// details: { "name", "platform", "version", "requires", "fileName", "mime" }
//
// This repository is public, so the app and its details are encrypted with the
// key from the private address. The key itself must never be committed.
import { createCipheriv, createHash, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const [key, file, icon, details] = process.argv.slice(2);
if (!/^[A-Za-z0-9_-]{22,}$/.test(key ?? '') || !file || !icon || !details) {
    console.error("usage: node scripts/pack-download.mjs <key> <file> <icon.png> '<json details>'");
    process.exit(1);
}

const body = readFileSync(file);
const meta = Buffer.from(JSON.stringify({
    ...JSON.parse(details),
    size: body.length,
    sha256: createHash('sha256').update(body).digest('hex'),
    icon: readFileSync(icon).toString('base64'),
}));
const length = Buffer.alloc(4);
length.writeUInt32BE(meta.length);

const iv = randomBytes(12);
const cipher = createCipheriv('aes-256-gcm', createHash('sha256').update(key).digest(), iv);
const sealed = Buffer.concat([cipher.update(Buffer.concat([length, meta, body])), cipher.final()]);
writeFileSync(new URL('../downloads/release.bin', import.meta.url), Buffer.concat([iv, cipher.getAuthTag(), sealed]));
console.log(`packed ${body.length} bytes`);

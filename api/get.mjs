// Private download page: /get/<key> shows the page, /get/<key>/<file> sends the
// app. downloads/release.bin is encrypted with the key (this repository is
// public), so a wrong key simply fails to open it. See scripts/pack-download.mjs.
import { createDecipheriv, createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

let opened; // kept between requests while the function stays warm

function open(key) {
    const id = createHash('sha256').update(key).digest();
    if (opened?.id.equals(id)) return opened;
    const sealed = readFileSync(join(process.cwd(), 'downloads', 'release.bin'));
    const decipher = createDecipheriv('aes-256-gcm', id, sealed.subarray(0, 12), { authTagLength: 16 });
    decipher.setAuthTag(sealed.subarray(12, 28));
    let plain;
    try {
        plain = Buffer.concat([decipher.update(sealed.subarray(28)), decipher.final()]);
    } catch {
        return null; // wrong key
    }
    const metaEnd = 4 + plain.readUInt32BE(0);
    opened = { id, meta: JSON.parse(plain.toString('utf8', 4, metaEnd)), body: plain.subarray(metaEnd) };
    return opened;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export default function handler(req, res) {
    const key = String(req.query.key ?? '');
    const file = String(req.query.file ?? '');

    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Cache-Control', 'private, no-store');

    if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.setHeader('Allow', 'GET, HEAD');
        res.statusCode = 405;
        return res.end();
    }

    const release = /^[A-Za-z0-9_-]{22,64}$/.test(key) ? open(key) : null;
    if (!release || (file && file !== release.meta.fileName)) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        return res.end('Not found');
    }

    if (file) return sendFile(req, res, release);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(req.method === 'HEAD' ? undefined : page(key, release.meta));
}

function sendFile(req, res, { meta, body }) {
    let start = 0;
    let end = body.length - 1;
    const etag = `"${meta.sha256}"`;
    res.setHeader('Content-Type', meta.mime);
    res.setHeader('Content-Disposition', `attachment; filename="${meta.fileName}"`);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('ETag', etag);

    // Lets a phone resume a download that was cut off.
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
    const ifRange = req.headers['if-range'];
    if (range && (!ifRange || ifRange === etag)) {
        start = Number(range[1]);
        if (range[2]) end = Math.min(Number(range[2]), end);
        if (start > end) {
            res.statusCode = 416;
            res.setHeader('Content-Range', `bytes */${body.length}`);
            return res.end();
        }
        res.statusCode = 206;
        res.setHeader('Content-Range', `bytes ${start}-${end}/${body.length}`);
    } else {
        res.statusCode = 200;
    }
    res.setHeader('Content-Length', end - start + 1);
    if (req.method === 'HEAD') return res.end();

    // Sent in chunks: Vercel caps unstreamed responses at 4.5 MB.
    const CHUNK = 256 * 1024;
    return new Promise((resolve) => {
        let at = start;
        const next = () => {
            while (at <= end) {
                const piece = body.subarray(at, Math.min(at + CHUNK, end + 1));
                at += piece.length;
                if (!res.write(piece)) return res.once('drain', next);
            }
            res.end();
        };
        res.once('close', resolve);
        next();
    });
}

function page(key, meta) {
    const name = esc(meta.name);
    const megabytes = (meta.size / 1e6).toFixed(1);
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="theme-color" content="#08060e">
<title>${name} for ${esc(meta.platform)}</title>
<link rel="icon" type="image/png" href="/favicon.png">
<style>
@font-face{font-family:'General Sans';src:url('/fonts/general-sans-400.woff2') format('woff2');font-weight:400;font-display:swap}
@font-face{font-family:'General Sans';src:url('/fonts/general-sans-600.woff2') format('woff2');font-weight:600;font-display:swap}
@font-face{font-family:'Clash Display';src:url('/fonts/clash-display-600.woff2') format('woff2');font-weight:600;font-display:swap}
@font-face{font-family:'Bungee';src:url('/fonts/bungee-latin.woff2') format('woff2');font-weight:400;font-display:swap}
:root{color-scheme:dark}
*{box-sizing:border-box;margin:0}
body{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;background:#08060e;color:#f2eefb;font:400 1rem/1.6 'General Sans',system-ui,sans-serif;padding:24px}
a{color:inherit}
:focus-visible{outline:2px solid #ccff4d;outline-offset:4px;border-radius:4px}
.mark{align-self:flex-start;font:400 1.125rem/1 'Bungee',sans-serif;text-decoration:none;padding:8px 0}
main{width:100%;max-width:26rem;margin:auto;padding:48px 0}
.icon{display:block;width:88px;height:88px;margin-left:-3px}
h1{font:600 clamp(2.25rem,10vw,3rem)/1.05 'Clash Display','General Sans',sans-serif;margin:24px 0 8px;overflow-wrap:anywhere}
.facts{color:#b4abcb}
.get{display:flex;align-items:center;justify-content:center;min-height:56px;margin:32px 0 40px;padding:12px 24px;border-radius:14px;background:#ccff4d;color:#08060e;font-weight:600;font-size:1.125rem;text-decoration:none}
.get:hover{background:#dcff85}
.get:focus-visible{border-radius:14px}
h2{font-size:1rem;font-weight:600;margin-bottom:12px}
ol{padding-left:1.25rem;color:#b4abcb}
li+li{margin-top:8px}
li::marker{color:#a07bff}
</style>
</head>
<body>
<a class="mark" href="/">PAJZO</a>
<main>
<img class="icon" src="data:image/png;base64,${meta.icon}" width="88" height="88" alt="">
<h1>${name}</h1>
<p class="facts">Version ${esc(meta.version)} · ${megabytes} MB · ${esc(meta.requires)}</p>
<a class="get" href="/get/${esc(key)}/${encodeURIComponent(meta.fileName)}" download>Download for ${esc(meta.platform)}</a>
<h2>How to install</h2>
<ol>
<li>Open this page on your ${esc(meta.platform)} phone and tap Download.</li>
<li>Open the downloaded file. If your phone asks, allow your browser to install apps.</li>
<li>Tap Install, then open ${name}.</li>
</ol>
</main>
</body>
</html>`;
}

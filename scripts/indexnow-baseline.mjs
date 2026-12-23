import fs from 'node:fs';
import { INDEXNOW_CONFIG, ensureStateDir, scanDistPages, extractPageFingerprint, isEligibleUrl } from './indexnow-config.mjs';

const args = process.argv.slice(2);
const fromLive = args.includes('--live');

ensureStateDir();

let pages = {};
let source = 'local-dist';

if (fromLive) {
  source = 'live-production';
  const idxRes = await fetch(`${INDEXNOW_CONFIG.origin}/sitemap-index.xml`, { signal: AbortSignal.timeout(10000) });
  if (!idxRes.ok) throw new Error(`Failed to fetch sitemap-index.xml: HTTP ${idxRes.status}`);
  const idxXml = await idxRes.text();
  const smUrl = idxXml.match(/<loc>(.*?)<\/loc>/)?.[1];
  if (!smUrl) throw new Error('No sitemap URL in sitemap-index.xml');
  const smRes = await fetch(smUrl, { signal: AbortSignal.timeout(10000) });
  if (!smRes.ok) throw new Error(`Failed to fetch ${smUrl}: HTTP ${smRes.status}`);
  const smXml = await smRes.text();
  const urls = [...smXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).filter(isEligibleUrl);

  for (let i = 0; i < urls.length; i += 8) {
    const batch = urls.slice(i, i + 8);
    await Promise.all(batch.map(async (url) => {
      const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
      if (!r.ok) return;
      const html = await r.text();
      const fp = extractPageFingerprint(html);
      if (!/noindex/i.test(fp.robots)) {
        pages[url] = { ...fp, lastmod: new Date().toISOString().slice(0, 10) };
      }
    }));
  }
} else {
  const scanned = scanDistPages();
  const today = new Date().toISOString().slice(0, 10);
  let prev = null;
  if (fs.existsSync(INDEXNOW_CONFIG.baselineFile)) {
    prev = JSON.parse(fs.readFileSync(INDEXNOW_CONFIG.baselineFile, 'utf8'));
  }
  for (const [url, fp] of Object.entries(scanned)) {
    const old = prev?.pages?.[url];
    const changed = !old || old.contentHash !== fp.contentHash || old.metaHash !== fp.metaHash;
    pages[url] = {
      ...fp,
      lastmod: changed ? today : (old.lastmod || today),
    };
  }
}

const payload = {
  generatedAt: new Date().toISOString(),
  source,
  host: INDEXNOW_CONFIG.host,
  pageCount: Object.keys(pages).length,
  pages,
};

fs.writeFileSync(INDEXNOW_CONFIG.baselineFile, JSON.stringify(payload, null, 2), 'utf8');
console.log(`[indexnow:baseline] Saved ${payload.pageCount} URLs (${source}) -> ${INDEXNOW_CONFIG.baselineFile}`);

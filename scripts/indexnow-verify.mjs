import fs from 'node:fs';
import path from 'node:path';
import { INDEXNOW_CONFIG, isEligibleUrl } from './indexnow-config.mjs';

const args = process.argv.slice(2);
const checkLive = args.includes('--live');

// 1. Local build key file verification
const distKeyPath = path.join(INDEXNOW_CONFIG.distDir, INDEXNOW_CONFIG.keyFileName);
const publicKeyPath = path.resolve('public', INDEXNOW_CONFIG.keyFileName);

let failed = false;

for (const [label, filePath] of [['public', publicKeyPath], ['dist', distKeyPath]]) {
  if (!fs.existsSync(filePath)) {
    console.error(`[FAIL] Missing ${label} key file: ${filePath}`);
    failed = true;
    continue;
  }
  const buf = fs.readFileSync(filePath);
  const hasBom = buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf;
  const text = buf.toString('utf8');
  if (hasBom) {
    console.error(`[FAIL] ${label} key file contains UTF-8 BOM`);
    failed = true;
  }
  if (text !== INDEXNOW_CONFIG.key) {
    console.error(`[FAIL] ${label} key file content mismatch: expected "${INDEXNOW_CONFIG.key}", got "${text}"`);
    failed = true;
  } else {
    console.log(`[PASS] ${label} key file verified (${buf.length} bytes, UTF-8 no BOM)`);
  }
}

// Check key file is NOT in sitemap or rss
const sitemap0Path = path.join(INDEXNOW_CONFIG.distDir, 'sitemap-0.xml');
const rssPath = path.join(INDEXNOW_CONFIG.distDir, 'rss.xml');
for (const [name, p] of [['sitemap-0.xml', sitemap0Path], ['rss.xml', rssPath]]) {
  if (fs.existsSync(p)) {
    const content = fs.readFileSync(p, 'utf8');
    if (content.includes(INDEXNOW_CONFIG.key)) {
      console.error(`[FAIL] IndexNow key leaked into ${name}`);
      failed = true;
    } else {
      console.log(`[PASS] IndexNow key absent from ${name}`);
    }
  }
}

// 2. Optional live verification (before real submit)
if (checkLive) {
  try {
    const keyRes = await fetch(INDEXNOW_CONFIG.keyLocation, { signal: AbortSignal.timeout(10000) });
    const keyBody = (await keyRes.text()).trim();
    if (keyRes.status !== 200 || keyBody !== INDEXNOW_CONFIG.key) {
      console.error(`[FAIL] Live key check failed: HTTP ${keyRes.status}, body="${keyBody.slice(0, 60)}"`);
      failed = true;
    } else {
      console.log(`[PASS] Live keyLocation HTTP 200 & exact match: ${INDEXNOW_CONFIG.keyLocation}`);
    }

    // Verify sitemap & sample queued URLs
    const dryRun = fs.existsSync(INDEXNOW_CONFIG.dryRunFile)
      ? JSON.parse(fs.readFileSync(INDEXNOW_CONFIG.dryRunFile, 'utf8'))
      : null;
    const urls = (dryRun?.payloadPreview?.urlList || []).slice(0, 10);
    for (const u of urls) {
      if (!isEligibleUrl(u)) {
        console.error(`[FAIL] Ineligible URL in queue: ${u}`);
        failed = true;
        continue;
      }
      const r = await fetch(u, { signal: AbortSignal.timeout(10000) });
      const xRobots = r.headers.get('x-robots-tag') || '';
      const html = await r.text();
      const canon = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1] || '';
      const robots = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1] || '';
      if (r.status !== 200 || canon !== u || /noindex/i.test(robots) || /noindex/i.test(xRobots)) {
        console.error(`[FAIL] Live URL check failed: ${u} (HTTP ${r.status}, canonical=${canon}, robots=${robots}, x-robots=${xRobots})`);
        failed = true;
      }
    }
    if (!failed) console.log(`[PASS] Live verification completed (${urls.length} queued URLs sampled)`);
  } catch (err) {
    console.error(`[FAIL] Live network verification error: ${err.message}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log('[indexnow:verify] ALL CHECKS PASSED');

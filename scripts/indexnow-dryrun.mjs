import fs from 'node:fs';
import { INDEXNOW_CONFIG, ensureStateDir, scanDistPages, loadBaseline, loadHistory, computeDiff } from './indexnow-config.mjs';

ensureStateDir();
const currentPages = scanDistPages();
const baseline = loadBaseline();
const history = loadHistory();

if (!baseline) {
  console.error('[indexnow:dry] 未找到基线文件，请先运行 npm run indexnow:baseline');
  process.exit(1);
}

const diff = computeDiff(currentPages, baseline);
const candidates = [...diff.added, ...diff.modified];

// Deduplicate against already submitted identical hashes
const submittedHashes = new Set();
for (const entry of history.submissions || []) {
  if (entry.status === 200 || entry.status === 202) {
    for (const item of entry.items || []) {
      submittedHashes.add(`${item.url}::${item.contentHash}`);
    }
  }
}

const urlItemsToSubmit = candidates.filter((item) => !submittedHashes.has(`${item.url}::${item.contentHash}`));
const urlList = urlItemsToSubmit.map((i) => i.url);

const dryRunResult = {
  generatedAt: new Date().toISOString(),
  baselineGeneratedAt: baseline.generatedAt,
  baselineSource: baseline.source,
  totalBuiltEligible: Object.keys(currentPages).length,
  addedCount: diff.added.length,
  modifiedCount: diff.modified.length,
  unchangedCount: diff.unchanged.length,
  removedCount: diff.removed.length,
  submitCount: urlList.length,
  added: diff.added,
  modified: diff.modified,
  removed: diff.removed,
  payloadPreview: {
    host: INDEXNOW_CONFIG.host,
    key: INDEXNOW_CONFIG.key,
    keyLocation: INDEXNOW_CONFIG.keyLocation,
    urlList,
  },
};

fs.writeFileSync(INDEXNOW_CONFIG.dryRunFile, JSON.stringify(dryRunResult, null, 2), 'utf8');

console.log('=== IndexNow DRY RUN ===');
console.log(`Baseline source: ${baseline.source} (${baseline.generatedAt})`);
console.log(`Built eligible URLs: ${dryRunResult.totalBuiltEligible}`);
console.log(`Added: ${diff.added.length} | Modified: ${diff.modified.length} | Unchanged: ${diff.unchanged.length} | Removed (manual check): ${diff.removed.length}`);
console.log(`URLs queued for submission (after dedup): ${urlList.length}`);
if (diff.removed.length > 0) {
  console.log('Removed URLs (NOT auto-submitted, verify manually):');
  for (const r of diff.removed) console.log('  -', r.url);
}
if (urlList.length > 0) {
  console.log('Sample queued URLs:', urlList.slice(0, 15));
}

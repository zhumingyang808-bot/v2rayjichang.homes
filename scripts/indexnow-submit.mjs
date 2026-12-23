import fs from 'node:fs';
import { INDEXNOW_CONFIG, STATUS_DESCRIPTIONS, ensureStateDir, loadHistory, isEligibleUrl } from './indexnow-config.mjs';

ensureStateDir();

if (!fs.existsSync(INDEXNOW_CONFIG.dryRunFile)) {
  console.error('[indexnow:submit] 请先运行 npm run indexnow:dry 生成增量清单。');
  process.exit(1);
}

const dryRun = JSON.parse(fs.readFileSync(INDEXNOW_CONFIG.dryRunFile, 'utf8'));
const urlList = (dryRun.payloadPreview?.urlList || []).filter(isEligibleUrl);

if (urlList.length === 0) {
  console.log('[indexnow:submit] 0 条实质变更 URL，无需向 IndexNow 提交。');
  process.exit(0);
}

// Guard: Verify live keyLocation returns HTTP 200 and exact key before submitting
const keyRes = await fetch(INDEXNOW_CONFIG.keyLocation, { signal: AbortSignal.timeout(10000) });
const keyText = (await keyRes.text()).trim();
if (keyRes.status !== 200 || keyText !== INDEXNOW_CONFIG.key) {
  console.error(`[indexnow:submit] 中止提交：线上验证文件 ${INDEXNOW_CONFIG.keyLocation} 返回 HTTP ${keyRes.status}，内容不匹配。请先完成生产部署后再提交。`);
  process.exit(1);
}

const payload = {
  host: INDEXNOW_CONFIG.host,
  key: INDEXNOW_CONFIG.key,
  keyLocation: INDEXNOW_CONFIG.keyLocation,
  urlList,
};

let status = 0;
let responseText = '';
try {
  const res = await fetch(INDEXNOW_CONFIG.endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
  status = res.status;
  responseText = await res.text();
} catch (err) {
  console.error(`[indexnow:submit] 请求失败：${err.message}`);
  process.exit(1);
}

const desc = STATUS_DESCRIPTIONS[status] || `HTTP ${status} 未知响应`;
console.log(`[indexnow:submit] 提交 ${urlList.length} 条 URL -> ${desc}`);

const history = loadHistory();
const submittedItems = [...(dryRun.added || []), ...(dryRun.modified || [])].filter((i) => urlList.includes(i.url));
history.submissions.push({
  submittedAt: new Date().toISOString(),
  status,
  statusMeaning: desc,
  count: urlList.length,
  responsePreview: responseText.slice(0, 200),
  items: submittedItems.map((i) => ({ url: i.url, contentHash: i.contentHash, reason: i.reason })),
});
fs.writeFileSync(INDEXNOW_CONFIG.historyFile, JSON.stringify(history, null, 2), 'utf8');

if (status !== 200 && status !== 202) {
  process.exit(1);
}

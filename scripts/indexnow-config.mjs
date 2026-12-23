import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const INDEXNOW_CONFIG = {
  host: 'v2rayjichang.homes',
  origin: 'https://v2rayjichang.homes',
  key: '2e57f56ff7e045e69a995acbddbfbb9f',
  keyFileName: '2e57f56ff7e045e69a995acbddbfbb9f.txt',
  keyLocation: 'https://v2rayjichang.homes/2e57f56ff7e045e69a995acbddbfbb9f.txt',
  endpoint: 'https://api.indexnow.org/indexnow',
  distDir: path.resolve('dist'),
  stateDir: path.resolve('.indexnow'),
  baselineFile: path.resolve('.indexnow', 'baseline.json'),
  historyFile: path.resolve('.indexnow', 'submission-history.json'),
  dryRunFile: path.resolve('.indexnow', 'last-dryrun.json'),
  excludedPaths: ['/404.html', '/404/', '/search/', '/2e57f56ff7e045e69a995acbddbfbb9f.txt'],
};

export const STATUS_DESCRIPTIONS = {
  200: '200 已收到（仅代表 IndexNow 接口接收成功，不代表已被收录）',
  202: '202 等待密钥验证（接口已接收，等待验证 keyLocation，不代表已被收录）',
  400: '400 请求格式错误',
  403: '403 密钥验证失败',
  422: '422 域名或URL不匹配',
  429: '429 请求过于频繁',
};

export function ensureStateDir() {
  fs.mkdirSync(INDEXNOW_CONFIG.stateDir, { recursive: true });
}

export function isEligibleUrl(urlStr) {
  try {
    const u = new URL(urlStr);
    if (u.protocol !== 'https:' || u.hostname !== INDEXNOW_CONFIG.host) return false;
    if (u.hostname === 'localhost' || u.hostname === '127.0.0.1' || u.hostname.endsWith('.pages.dev')) return false;
    for (const ex of INDEXNOW_CONFIG.excludedPaths) {
      if (u.pathname === ex || u.pathname.startsWith('/test') || u.pathname.startsWith('/preview')) return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function extractPageFingerprint(html) {
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '').replace(/\s+/g, ' ').trim();
  const description = (html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"/i)?.[1] || '').replace(/\s+/g, ' ').trim();
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([\s\S]*?)"/i)?.[1] || '').trim();
  const robots = (html.match(/<meta\s+name="robots"\s+content="([\s\S]*?)"/i)?.[1] || '').trim();
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

  // Extract only <main> content, stripping scripts, styles, nav, footer, SVG noise and volatile build attributes
  const mainHtml = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
  const cleanedMain = mainHtml
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/data-astro-[a-z0-9-]+="[^"]*"/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

  const contentHash = crypto.createHash('sha256').update(cleanedMain).digest('hex');
  const metaHash = crypto.createHash('sha256').update(`${title}\n${description}\n${h1}`).digest('hex');
  return { title, description, h1, canonical, robots, contentHash, metaHash, textLength: cleanedMain.length };
}

export function scanDistPages() {
  const distDir = INDEXNOW_CONFIG.distDir;
  if (!fs.existsSync(distDir)) {
    throw new Error('dist/ 目录不存在，请先运行 npm run build');
  }
  const pages = {};
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.name.endsWith('.html')) {
        const rel = path.relative(distDir, full).replace(/\\/g, '/');
        const urlPath = rel === 'index.html' ? '/' : rel === '404.html' ? '/404.html' : '/' + rel.replace(/index\.html$/, '');
        const fullUrl = `${INDEXNOW_CONFIG.origin}${urlPath}`;
        if (!isEligibleUrl(fullUrl)) continue;
        const html = fs.readFileSync(full, 'utf8');
        const fp = extractPageFingerprint(html);
        if (/noindex/i.test(fp.robots)) continue;
        pages[fullUrl] = fp;
      }
    }
  }
  walk(distDir);
  return pages;
}

export function loadBaseline() {
  if (!fs.existsSync(INDEXNOW_CONFIG.baselineFile)) return null;
  return JSON.parse(fs.readFileSync(INDEXNOW_CONFIG.baselineFile, 'utf8'));
}

export function loadHistory() {
  if (!fs.existsSync(INDEXNOW_CONFIG.historyFile)) return { submissions: [] };
  return JSON.parse(fs.readFileSync(INDEXNOW_CONFIG.historyFile, 'utf8'));
}

export function computeDiff(currentPages, baselineData) {
  const prevPages = baselineData?.pages || {};
  const added = [];
  const modified = [];
  const unchanged = [];
  const removed = [];

  for (const [url, cur] of Object.entries(currentPages)) {
    const prev = prevPages[url];
    if (!prev) {
      added.push({ url, reason: 'new_page', title: cur.title, contentHash: cur.contentHash });
    } else if (prev.contentHash !== cur.contentHash || prev.metaHash !== cur.metaHash) {
      const reasons = [];
      if (prev.contentHash !== cur.contentHash) reasons.push('content_changed');
      if (prev.title !== cur.title) reasons.push('title_changed');
      if (prev.description !== cur.description) reasons.push('description_changed');
      if (prev.h1 !== cur.h1) reasons.push('h1_changed');
      modified.push({ url, reason: reasons.join(','), title: cur.title, contentHash: cur.contentHash });
    } else {
      unchanged.push(url);
    }
  }

  for (const url of Object.keys(prevPages)) {
    if (!currentPages[url]) {
      removed.push({ url, reason: 'removed_from_build_needs_manual_check' });
    }
  }

  added.sort((a, b) => a.url.localeCompare(b.url));
  modified.sort((a, b) => a.url.localeCompare(b.url));
  removed.sort((a, b) => a.url.localeCompare(b.url));
  return { added, modified, unchanged, removed };
}

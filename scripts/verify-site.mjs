import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = walkHtml(distDir);
const failures = [];

const requiredAssets = ['robots.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'rss.xml'];
for (const asset of requiredAssets) {
  if (!fs.existsSync(path.join(distDir, asset))) {
    failures.push(`Missing build artifact: ${asset}`);
  }
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(distDir, file);

  if (!/<title>[^<]+<\/title>/i.test(html)) failures.push(`[${rel}] Missing <title>`);
  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) failures.push(`[${rel}] Missing meta description`);
  if (!/<link\s+rel="canonical"\s+href="https:\/\/v2rayjichang\.homes[^"]*"/i.test(html)) failures.push(`[${rel}] Missing canonical`);
  if (!/<h1[^>]*>[\s\S]*?<\/h1>/i.test(html)) failures.push(`[${rel}] Missing <h1>`);

  const htmlNoScript = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const hrefMatches = [...htmlNoScript.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
  for (const href of hrefMatches) {
    if (href === '/rss.xml' || href === '/sitemap-index.xml') continue;
    const clean = href.replace(/^\//, '');
    const candidateDir = path.join(distDir, clean, 'index.html');
    const candidateFile = path.join(distDir, clean);
    if (!fs.existsSync(candidateDir) && !fs.existsSync(candidateFile)) {
      failures.push(`[${rel}] Broken internal link: ${href}`);
    }
  }
}

// Verify exact 1-30 ranking order on /airports/index.html
const airportsPath = path.join(distDir, 'airports', 'index.html');
if (fs.existsSync(airportsPath)) {
  const rankHtml = fs.readFileSync(airportsPath, 'utf8');
  const expected30 = [
    '快狸', '极连云', '光年梯', '大佬云', '光速云', '暮光加速',
    '跨界', 'EdgeNova', '榴莲云', '闪跃', '梯子云 LadderCloud', '灵猫',
    '浪网 WaveNet', '云界线', '逐光云', '灵动云', '环球梯', '二猫云',
    '飞V', '隐形人', '唯兔云', '星岛梦', '微风', '神行加速',
    '速界', '无忧链接', '闪电鼠', '全球云', '飞猫', 'U1S1'
  ];
  let lastIdx = -1;
  for (const name of expected30) {
    const idx = rankHtml.indexOf(`>${name}</a>`, lastIdx + 1);
    if (idx === -1) {
      failures.push(`Exact 1-30 ranking order mismatch at: ${name}`);
      break;
    }
    lastIdx = idx;
  }
} else {
  failures.push('Missing airports/index.html');
}

// Verify >= 20 wiki articles built
const wikiDir = path.join(distDir, 'wiki');
const wikiSlugs = fs.existsSync(wikiDir)
  ? fs.readdirSync(wikiDir, { withFileTypes: true }).filter((d) => d.isDirectory()).length
  : 0;
if (wikiSlugs < 20) {
  failures.push(`Expected at least 20 wiki articles, found ${wikiSlugs}`);
}

console.log(`Checked ${htmlFiles.length} built HTML pages (${wikiSlugs} wiki articles).`);
if (failures.length > 0) {
  console.error('Verification FAILED:');
  for (const f of failures) console.error(' -', f);
  process.exit(1);
}
console.log('Verification PASSED: All SEO tags, canonicals, internal links, 20 wiki articles, sitemap, RSS, and exact 1-30 ranking verified.');

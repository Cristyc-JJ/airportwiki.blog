/**
 * IndexNow 提交脚本
 * 支持传入变更 URL 的 JSON 文件，未传参时自动从 dist/sitemap-0.xml 读取全部可索引 URL。
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'airportwiki.blog';
const DEFAULT_KEY = 'f4e94eb88070419893bf674dd2619c39';
const KEY = process.env.INDEXNOW_KEY || DEFAULT_KEY;
const URL_LIST_FILE = process.argv[2] || '';

function loadUrlsFromSitemap() {
  const candidates = [
    path.join(process.cwd(), 'dist', 'sitemap-0.xml'),
    path.join(process.cwd(), 'dist', 'sitemap.xml'),
  ];
  const sitemapPath = candidates.find((p) => fs.existsSync(p));
  if (!sitemapPath) {
    throw new Error('未找到 dist/sitemap-0.xml 或 dist/sitemap.xml，请先运行 npm run build。');
  }
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  return [...xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/gi)].map((m) => m[1].trim());
}

async function main() {
  if (!KEY) {
    console.error('缺少 IndexNow 密钥，请设置 INDEXNOW_KEY。');
    process.exit(1);
  }

  let urlList = [];
  if (URL_LIST_FILE) {
    if (!fs.existsSync(URL_LIST_FILE)) {
      console.error(`找不到指定的 URL 列表文件: ${URL_LIST_FILE}`);
      process.exit(1);
    }
    urlList = JSON.parse(fs.readFileSync(URL_LIST_FILE, 'utf-8'));
  } else {
    urlList = loadUrlsFromSitemap();
  }

  if (!Array.isArray(urlList) || urlList.length === 0) {
    console.log('待提交 URL 列表为空，无需提交。');
    process.exit(0);
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  };

  console.log(`准备向 IndexNow 提交 ${urlList.length} 个 URL...`);
  console.log(`keyLocation: ${payload.keyLocation}`);

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  const body = await res.text();
  console.log('IndexNow 响应状态:', res.status, res.statusText);
  if (body) {
    console.log('IndexNow 响应内容:', body);
  }
  if (!res.ok) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

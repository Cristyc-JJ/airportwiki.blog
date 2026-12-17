/**
 * IndexNow 增量提交脚本（仅针对实际新增或更新的页面提交）
 * 使用前需将 INDEXNOW_KEY 替换为已部署在站点根目录的真实密钥，并在获得上线授权后执行。
 */
import fs from 'node:fs';

const HOST = 'airportwiki.blog';
const KEY = process.env.INDEXNOW_KEY || '';
const URL_LIST_FILE = process.argv[2] || '';

async function main() {
  if (!KEY) {
    console.log('未设置 INDEXNOW_KEY 环境变量，跳过实际网络提交（当前处于本地预演模式）。');
    process.exit(0);
  }
  if (!URL_LIST_FILE || !fs.existsSync(URL_LIST_FILE)) {
    console.error('请提供包含变更 URL 列表的 JSON 文件路径，例如: node scripts/indexnow.mjs changed-urls.json');
    process.exit(1);
  }
  const urlList = JSON.parse(fs.readFileSync(URL_LIST_FILE, 'utf-8'));
  if (!Array.isArray(urlList) || urlList.length === 0) {
    console.log('变更 URL 列表为空，无需提交。');
    process.exit(0);
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  console.log('IndexNow 响应状态:', res.status);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

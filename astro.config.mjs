import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const buildLastMod = new Date().toISOString();

// 仅允许通过内容审核（reviewStatus: "published"）的正式文章进入 Sitemap
const articlesDir = path.join(process.cwd(), 'src/content/articles');
const unpublishedArticlePaths = new Set();
if (fs.existsSync(articlesDir)) {
  for (const file of fs.readdirSync(articlesDir)) {
    if (!file.endsWith('.md')) continue;
    const raw = fs.readFileSync(path.join(articlesDir, file), 'utf-8');
    if (!/reviewStatus:\s*["']?published["']?/.test(raw)) {
      unpublishedArticlePaths.add(`/articles/${file.replace(/\.md$/, '')}/`);
    }
  }
}

export default defineConfig({
  site: 'https://airportwiki.blog',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => {
        if (page.includes('/404') || page.includes('/search/') || page.includes('/go/')) return false;
        const pathname = new URL(page).pathname;
        if (unpublishedArticlePaths.has(pathname)) return false;
        return true;
      },
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        if (item.url === 'https://airportwiki.blog/') {
          item.priority = 1.0;
          item.changefreq = 'daily';
        } else if (
          item.url.includes('/annual/') ||
          item.url.includes('/rankings/') ||
          item.url.includes('/airports/')
        ) {
          item.priority = 0.9;
        }
        item.lastmod = buildLastMod;
        return item;
      },
    }),
    {
      name: 'sitemap-enhancer',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const outDir = fileURLToPath(dir);
          const xslDirective = '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>';
          for (const name of ['sitemap-index.xml', 'sitemap-0.xml']) {
            const filePath = path.join(outDir, name);
            if (!fs.existsSync(filePath)) continue;
            let xml = fs.readFileSync(filePath, 'utf-8');
            if (!xml.includes('xml-stylesheet')) {
              xml = xml.replace(
                '<?xml version="1.0" encoding="UTF-8"?>',
                `<?xml version="1.0" encoding="UTF-8"?>\n${xslDirective}`
              );
              fs.writeFileSync(filePath, xml, 'utf-8');
            }
          }
          const sitemap0Path = path.join(outDir, 'sitemap-0.xml');
          if (fs.existsSync(sitemap0Path)) {
            fs.copyFileSync(sitemap0Path, path.join(outDir, 'sitemap.xml'));
          }
        },
      },
    },
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});

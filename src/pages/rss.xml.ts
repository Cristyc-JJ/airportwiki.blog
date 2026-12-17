import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  return rss({
    title: '机场百科｜机场推荐与网络服务百科',
    description: '机场推荐、12家机场品牌档案、IPLC/IEPL网络线路百科与全平台客户端指南。',
    site: context.site || 'https://airportwiki.blog',
    items: articles.slice(0, 40).map((a) => ({
      title: a.data.title,
      pubDate: new Date(a.data.publishedAt),
      description: a.data.description,
      link: `/articles/${a.id}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}

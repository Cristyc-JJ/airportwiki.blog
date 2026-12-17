<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:html="http://www.w3.org/TR/REC-html40"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="zh-CN">
      <head>
        <title>XML Sitemap - 机场百科 (airportwiki.blog)</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style type="text/css">
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
            font-size: 14px;
            color: #1f2937;
            background: #f8fafc;
            margin: 0;
            padding: 24px 16px;
          }
          .container {
            max-width: 1080px;
            margin: 0 auto;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 24px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
          }
          h1 {
            font-size: 22px;
            margin: 0 0 8px 0;
            color: #0f172a;
          }
          .desc {
            color: #475569;
            margin: 0 0 16px 0;
            line-height: 1.6;
          }
          .desc a {
            color: #2563eb;
            text-decoration: none;
          }
          .desc a:hover {
            text-decoration: underline;
          }
          .meta {
            display: inline-block;
            background: #eff6ff;
            color: #1d4ed8;
            padding: 6px 12px;
            border-radius: 6px;
            font-size: 13px;
            font-weight: 500;
            margin-bottom: 16px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
          }
          th {
            text-align: left;
            background: #f1f5f9;
            color: #334155;
            font-weight: 600;
            padding: 10px 12px;
            border-bottom: 2px solid #cbd5e1;
          }
          td {
            padding: 9px 12px;
            border-bottom: 1px solid #e2e8f0;
            word-break: break-all;
          }
          tr:hover td {
            background: #f8fafc;
          }
          td a {
            color: #0f172a;
            text-decoration: none;
          }
          td a:hover {
            color: #2563eb;
            text-decoration: underline;
          }
          .num {
            color: #64748b;
            width: 48px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>XML Sitemap - 机场百科 (airportwiki.blog)</h1>
          <p class="desc">
            此 XML 网站地图专供 Bing、Google 等搜索引擎抓取使用。如需浏览普通网页版导航，请访问
            <a href="https://airportwiki.blog/sitemap/">HTML 网站地图</a>。
          </p>

          <xsl:if test="sitemap:sitemapindex">
            <div class="meta">
              索引包含子地图数量：<xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)"/>
            </div>
            <table>
              <thead>
                <tr>
                  <th class="num">#</th>
                  <th>子 Sitemap 地址</th>
                  <th>最后更新 (LastMod)</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                  <tr>
                    <td class="num"><xsl:value-of select="position()"/></td>
                    <td>
                      <xsl:variable name="itemURL">
                        <xsl:value-of select="sitemap:loc"/>
                      </xsl:variable>
                      <a href="{$itemURL}"><xsl:value-of select="sitemap:loc"/></a>
                    </td>
                    <td><xsl:value-of select="sitemap:lastmod"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>

          <xsl:if test="sitemap:urlset">
            <div class="meta">
              共收录可索引 URL：<xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> 条
            </div>
            <table>
              <thead>
                <tr>
                  <th class="num">#</th>
                  <th>页面 URL</th>
                  <th>权重 (Priority)</th>
                  <th>更新频率 (ChangeFreq)</th>
                  <th>最后更新 (LastMod)</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td class="num"><xsl:value-of select="position()"/></td>
                    <td>
                      <xsl:variable name="itemURL">
                        <xsl:value-of select="sitemap:loc"/>
                      </xsl:variable>
                      <a href="{$itemURL}"><xsl:value-of select="sitemap:loc"/></a>
                    </td>
                    <td><xsl:value-of select="sitemap:priority"/></td>
                    <td><xsl:value-of select="sitemap:changefreq"/></td>
                    <td><xsl:value-of select="sitemap:lastmod"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>

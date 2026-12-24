# 个人演示内容总站（Astro 静态版）

把零散发在抖音、小红书、公众号的演讲与 AI 做 PPT 内容集中收拢到一个自己的站里，一点点攒起来。

## 1. 平时怎么新增一篇文章（1 分钟流程）

1. 打开 `src/content/posts/`，复制 `_template.md` 改个英文短文件名（例如 `fix-company-template.md`，注意去掉开头的下划线 `_`）。
2. 把你发过的笔记/脚本正文贴进去，填好顶部 5 行信息（标题、一句话结论、分类、标签、日期）。
3. 推送到 GitHub 后，**首页列表、分类计数、全站中文搜索、`/llms.txt`、`/sitemap.xml`、文章页 JSON-LD** 会全部自动更新，无需改任何一行代码。

## 2. 改站名、昵称与域名（只改 2 处）

- 站名、简介、社交账号链接：编辑 `src/site.config.ts`
- 正式域名：编辑 `astro.config.mjs` 的 `site` 与 `public/robots.txt` 最后一行

## 3. 本地预览与免费上线

```bash
# 本地预览（浏览器打开 http://localhost:4321）
npm run dev

# 打包纯静态文件（输出到 dist/，零服务器运维）
npm run build
```

**¥0 免费上线推荐**：把本目录推到 GitHub 私有或公开仓库 → 登录 Cloudflare Pages（或 Vercel）绑定该仓库 → Build 命令填 `npm run build`，输出目录填 `dist` → 以后每次推新 `.md` 文件 30 秒自动上线。

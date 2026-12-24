import { defineConfig } from 'astro/config';

export default defineConfig({
  // 上线绑定你自己的域名后，只改这一行即可（sitemap / llms.txt / canonical 全自动生效）
  site: 'https://slidenote-ds9.pages.dev',
  output: 'static',
  build: {
    format: 'directory',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});

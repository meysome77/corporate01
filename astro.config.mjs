// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // 本番URL（仮）。sitemap や OGP の絶対URL生成に使う。公開時に実URLへ差し替える。
  site: 'https://fitbase.example.com',
  // フォーム送信などのサーバー処理を可能にする（Astro Actions 用）。
  // mode: 'standalone' は単体で動くサーバーを生成する設定。
  adapter: node({ mode: 'standalone' }),
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});

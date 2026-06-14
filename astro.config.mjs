// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  // フォーム送信などのサーバー処理を可能にする（Astro Actions 用）。
  // mode: 'standalone' は単体で動くサーバーを生成する設定。
  adapter: node({ mode: 'standalone' }),
  vite: {
    plugins: [tailwindcss()],
  },
});

# FIT BASE — 地域フィットネスジム コーポレートサイト（ハンズオン練習）

Astro + Tailwind CSS で制作した、架空の地域総合フィットネスジムのコーポレートサイト。
モダンな Web 制作の「機能・非機能」を実践的に学ぶための **ポートフォリオ練習用プロジェクト**です。

> ⚠️ 練習用のためダミーデータ・フリー素材を使用しています。**本番公開はしていません**。

## 技術スタック

- **Astro 6** / **Tailwind CSS v4**
- **@astrojs/node**（SSR・フォーム送信を可能にする adapter）
- **Astro Actions**（型安全なフォーム受信＋zod 検証）
- **Resend**（確認メールの自動送信）
- **@astrojs/sitemap** / **Content Collections** / **@tailwindcss/typography**
- 動画最適化に **ffmpeg**

## 主な機能

- ヒーロー **背景動画スライドショー**（3本クロスフェード・ffmpeg で 4K→1080p 最適化）
- **体験申込 / お問い合わせフォーム**（クライアント＆サーバー二重検証・確認メール自動返信・入力→確認→完了）
- **お知らせ**（Content Collections で Markdown 記事管理）
- **FAQ**（アコーディオン＋FAQPage 構造化データ）
- **地図**（OpenStreetMap 埋め込み）
- **お客様の声 / トレーナー紹介**
- **スクロール連動アニメーション**（JS 無効・視差軽減に配慮）

## SEO / GEO

- title / description・OGP・canonical・sitemap.xml・robots.txt
- 構造化データ：**LocalBusiness(HealthClub)**・**FAQPage**
- レスポンシブ・表示速度最適化・セマンティック HTML・アクセシビリティ配慮

## ページ構成

トップ / プログラム / 料金 / お知らせ / アクセス / クラブ紹介 / よくある質問 / 体験申込 / お問い合わせ

## セットアップ

```sh
npm install
npm run dev      # 開発サーバ（http://localhost:4321）
npm run build    # 本番ビルド（dist/）
```

### 環境変数（`.env`）

```
RESEND_API_KEY=re_xxxxx   # 確認メール送信用（https://resend.com で発行）
```

`.env` は git 管理しません（`.env.example` が見本）。

## 注記

学習用の練習プロジェクトです。クラブ名・住所・電話・画像・動画はすべてダミー/フリー素材です。

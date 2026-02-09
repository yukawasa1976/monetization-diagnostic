# マネタイズ成熟度診断ツール

スタートアップのマネタイズ設計を、投資家の視点から診断するWebアプリケーション。

## 機能

- **20問の診断**: 5軸（悩みの収集装置、値付けの設計、売る人・仕組み、キャッシュ設計、競争環境理解）×4問
- **レーダーチャート**: 5軸のスコアを視覚化
- **弱点分析**: 最も致命的な弱点を特定し、投資家視点のコメントを提供
- **改善アクション**: 具体的な3つの次の一手を提示
- **相談導線**: 川崎裕一への自然な接続
- **データベース保存**: Supabaseで診断結果を永続化
- **管理画面**: 診断結果の閲覧・統計分析

## ローカル開発

### 1. Supabaseのセットアップ

#### 1-1. アカウント作成
1. https://supabase.com にアクセス
2. GitHubアカウントでサインアップ
3. 新規プロジェクトを作成
   - Name: `monetization-diagnostic`
   - Region: `Northeast Asia (Tokyo)`
   - Database Password: 強力なパスワードを設定

#### 1-2. データベーススキーマの作成
1. Supabaseダッシュボードで「SQL Editor」を開く
2. `supabase/schema.sql` の内容をコピー&ペースト
3. 「Run」をクリックしてテーブルを作成

#### 1-3. 環境変数の設定
1. Supabaseダッシュボードで「Project Settings」→「API」を開く
2. `.env.local.example` をコピーして `.env.local` を作成:
```bash
cp .env.local.example .env.local
```
3. `.env.local` に以下を設定:
```bash
NEXT_PUBLIC_SUPABASE_URL=<あなたのProject URL>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<あなたのanon public key>
ADMIN_PASSWORD=<管理画面用の強力なパスワード>
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. 開発サーバーの起動

```bash
npm run dev
```

### 4. ブラウザで開く

- **診断ツール**: http://localhost:3000
- **管理画面**: http://localhost:3000/admin

## 管理画面の使い方

1. http://localhost:3000/admin にアクセス
2. `.env.local` で設定した `ADMIN_PASSWORD` でログイン
3. 診断結果の一覧・統計を確認
4. 個別の診断詳細を表示

## 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **グラフ**: Recharts
- **アイコン**: Lucide React

## プロジェクト構造

```
monetization-diagnostic/
├── app/
│   ├── layout.tsx          # ルートレイアウト
│   ├── page.tsx             # トップページ
│   └── globals.css          # グローバルスタイル
├── components/
│   ├── DiagnosticFlow.tsx   # 診断フロー
│   └── ResultsPage.tsx      # 結果表示
├── lib/
│   ├── questions.ts         # 質問データ
│   └── scoring.ts           # スコアリングロジック
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 今後の拡張

### Phase 2: データ保存 + 管理画面
- Supabaseでデータベース構築
- 診断結果の保存
- 川崎さん用の管理画面

### Phase 3: PDF生成 + メール送信
- jsPDFで結果をPDF化
- Resendでメール送信

### Phase 4: 分析機能
- 診断データの集計
- 業種別/フェーズ別の傾向分析

## デプロイ

### Vercelへのデプロイ

1. GitHubリポジトリにpush
2. Vercelでインポート
3. 自動ビルド・デプロイ

```bash
npm run build  # ビルドのテスト
```

## ライセンス

Private

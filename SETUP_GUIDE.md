# セットアップガイド

このドキュメントでは、マネタイズ成熟度診断ツールのセットアップ手順を詳しく説明します。

---

## Step 1: Supabaseのセットアップ（所要時間: 10分）

### 1-1. アカウント作成

1. ブラウザで https://supabase.com を開く
2. 「Start your project」をクリック
3. 「Sign in with GitHub」を選択（推奨）
4. GitHubでログイン・認証

### 1-2. 新規プロジェクト作成

1. ダッシュボードで「New Project」をクリック
2. 以下を入力:
   - **Name**: `monetization-diagnostic`
   - **Database Password**: 強力なパスワード（20文字以上推奨）
     - 例: `mD8#k2Lp9@xQ4rT7vN3z`
     - **このパスワードは保存してください**
   - **Region**: `Northeast Asia (Tokyo)` を選択
   - **Pricing Plan**: `Free` を選択

3. 「Create new project」をクリック
4. プロジェクトの準備完了まで約2分待つ

### 1-3. データベーススキーマの作成

1. 左サイドバーの「SQL Editor」をクリック
2. 「New query」をクリック
3. プロジェクトフォルダの `supabase/schema.sql` をエディタで開く
4. 全内容をコピー
5. Supabaseの「SQL Editor」にペースト
6. 右下の「Run」ボタンをクリック
7. "Success. No rows returned" と表示されればOK

### 1-4. API認証情報の取得

1. 左サイドバーの「Project Settings」（歯車アイコン）をクリック
2. 「API」セクションを選択
3. 以下の2つをコピー（後で使います）:
   - **Project URL**
     - 例: `https://abcdefghijk.supabase.co`
   - **anon public** key（`Project API keys`セクション）
     - 例: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`（長い文字列）

---

## Step 2: ローカル環境のセットアップ（所要時間: 5分）

### 2-1. プロジェクトファイルの解凍

```bash
# ダウンロードしたファイルを解凍
tar -xzf monetization-diagnostic.tar.gz

# プロジェクトディレクトリに移動
cd monetization-diagnostic
```

### 2-2. 環境変数ファイルの作成

```bash
# .env.local.exampleをコピー
cp .env.local.example .env.local
```

### 2-3. 環境変数の設定

`.env.local` ファイルをエディタで開き、以下を設定:

```bash
# Supabase設定（Step 1-4でコピーした値）
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijk.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# 管理画面のパスワード（自分で決める）
ADMIN_PASSWORD=your_secure_password_here
```

**重要**: 
- `NEXT_PUBLIC_SUPABASE_URL` と `NEXT_PUBLIC_SUPABASE_ANON_KEY` はSupabaseから取得した実際の値に置き換える
- `ADMIN_PASSWORD` は管理画面アクセス用の強力なパスワードを設定

### 2-4. 依存関係のインストール

```bash
npm install
```

（所要時間: 約1-2分）

### 2-5. 開発サーバーの起動

```bash
npm run dev
```

以下のように表示されればOK:
```
✓ Ready in X.Xs
○ Local: http://localhost:3000
```

---

## Step 3: 動作確認（所要時間: 3分）

### 3-1. 診断ツールの確認

1. ブラウザで http://localhost:3000 を開く
2. 診断を最後まで実行
3. メールアドレス・会社名を入力して「保存して結果を確認」をクリック
4. 「診断結果を保存しました」と表示されればOK

### 3-2. 管理画面の確認

1. ブラウザで http://localhost:3000/admin を開く
2. `.env.local` で設定した `ADMIN_PASSWORD` を入力
3. ログイン後、診断結果が表示されればOK

### 3-3. Supabaseで直接確認

1. Supabaseダッシュボードで「Table Editor」を開く
2. `diagnostics` テーブルを選択
3. 保存した診断結果が1行追加されていればOK

---

## トラブルシューティング

### エラー: "Invalid JWT"

**原因**: Supabase URLまたはキーが正しくない

**対処法**:
1. `.env.local` の内容を確認
2. Supabaseダッシュボードで再度URLとキーをコピー
3. 開発サーバーを再起動（`Ctrl+C` → `npm run dev`）

### エラー: "Failed to save diagnostic"

**原因**: データベーステーブルが作成されていない

**対処法**:
1. Supabaseの「SQL Editor」で `schema.sql` を再実行
2. ブラウザのコンソール（F12）でエラー詳細を確認

### 管理画面にログインできない

**原因**: パスワードが一致していない

**対処法**:
1. `.env.local` の `ADMIN_PASSWORD` を確認
2. スペースや改行が入っていないか確認
3. 開発サーバーを再起動

---

## 次のステップ

### 本番環境へのデプロイ（Vercel）

1. GitHubにプロジェクトをpush
2. https://vercel.com でインポート
3. Environment Variablesに `.env.local` の内容を設定
4. デプロイ

### 独自ドメインの設定

1. Vercelダッシュボードで「Domains」を開く
2. 独自ドメインを追加
3. DNSレコードを設定

---

## サポート

問題が解決しない場合:
1. GitHub Issuesで報告
2. エラーメッセージをスクリーンショット
3. ブラウザのコンソールログを共有

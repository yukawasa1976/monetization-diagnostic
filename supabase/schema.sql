-- 診断結果テーブル
CREATE TABLE diagnostics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  
  -- 診断者情報
  email TEXT,
  company_name TEXT,
  
  -- 診断結果
  answers JSONB NOT NULL,
  axis_scores JSONB NOT NULL,
  weakest_axis TEXT NOT NULL,
  weakest_score INTEGER NOT NULL,
  
  -- メタデータ
  user_agent TEXT,
  ip_address TEXT
);

-- インデックス作成（検索を高速化）
CREATE INDEX idx_diagnostics_created_at ON diagnostics(created_at DESC);
CREATE INDEX idx_diagnostics_weakest_axis ON diagnostics(weakest_axis);
CREATE INDEX idx_diagnostics_company_name ON diagnostics(company_name);

-- Row Level Security (RLS) を有効化
ALTER TABLE diagnostics ENABLE ROW LEVEL SECURITY;

-- 全員が診断結果を作成できる
CREATE POLICY "Anyone can insert diagnostics" 
  ON diagnostics FOR INSERT 
  WITH CHECK (true);

-- 管理者のみが全データを閲覧できる（後で設定）
CREATE POLICY "Admins can view all diagnostics" 
  ON diagnostics FOR SELECT 
  USING (true);  -- 一旦全員が見れる設定（後で管理者のみに制限）

-- 統計用のビュー
CREATE VIEW diagnostic_stats AS
SELECT 
  DATE_TRUNC('day', created_at) AS date,
  COUNT(*) AS total_diagnostics,
  weakest_axis,
  AVG(weakest_score) AS avg_weakest_score
FROM diagnostics
GROUP BY DATE_TRUNC('day', created_at), weakest_axis
ORDER BY date DESC;

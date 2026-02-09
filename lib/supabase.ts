import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// 型定義
export interface DiagnosticRecord {
  id?: string;
  created_at?: string;
  email: string | null;
  company_name: string | null;
  answers: any[];
  axis_scores: any[];
  weakest_axis: string;
  weakest_score: number;
  user_agent?: string | null;
  ip_address?: string | null;
}

// 診断結果を保存
export async function saveDiagnostic(data: DiagnosticRecord) {
  const { data: result, error } = await supabase
    .from('diagnostics')
    .insert([data])
    .select()
    .single();

  if (error) {
    console.error('Error saving diagnostic:', error);
    throw error;
  }

  return result;
}

// 全診断結果を取得（管理画面用）
export async function getAllDiagnostics() {
  const { data, error } = await supabase
    .from('diagnostics')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching diagnostics:', error);
    throw error;
  }

  return data;
}

// 統計情報を取得
export async function getDiagnosticStats() {
  const { data, error } = await supabase
    .from('diagnostics')
    .select('weakest_axis, weakest_score, created_at');

  if (error) {
    console.error('Error fetching stats:', error);
    throw error;
  }

  // 統計を計算
  const total = data.length;
  const last7Days = data.filter((d) => {
    const createdAt = new Date(d.created_at);
    const now = new Date();
    const diff = now.getTime() - createdAt.getTime();
    return diff < 7 * 24 * 60 * 60 * 1000;
  }).length;

  const weakestAxisCounts: { [key: string]: number } = {};
  data.forEach((d) => {
    weakestAxisCounts[d.weakest_axis] =
      (weakestAxisCounts[d.weakest_axis] || 0) + 1;
  });

  const mostCommonWeakness = Object.entries(weakestAxisCounts).sort(
    (a, b) => b[1] - a[1]
  )[0];

  return {
    total,
    last7Days,
    mostCommonWeakness: mostCommonWeakness
      ? { axis: mostCommonWeakness[0], count: mostCommonWeakness[1] }
      : null,
  };
}

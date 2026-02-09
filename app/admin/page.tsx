'use client';

import { useState, useEffect } from 'react';
import { getAllDiagnostics, getDiagnosticStats } from '@/lib/supabase';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [diagnostics, setDiagnostics] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [selectedDiagnostic, setSelectedDiagnostic] = useState<any>(null);

  const handleLogin = () => {
    // 簡易認証（本番環境では適切な認証を実装）
    if (password === 'admin123') {  // 後で環境変数から読み込む
      setIsAuthenticated(true);
      localStorage.setItem('admin_auth', 'true');
      loadData();
    } else {
      alert('パスワードが正しくありません');
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [diagnosticsData, statsData] = await Promise.all([
        getAllDiagnostics(),
        getDiagnosticStats(),
      ]);
      setDiagnostics(diagnosticsData);
      setStats(statsData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const auth = localStorage.getItem('admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
      loadData();
    }
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
          <h1 className="text-2xl font-bold mb-6 text-gray-900">
            管理画面ログイン
          </h1>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              パスワード
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
              placeholder="パスワードを入力"
            />
          </div>
          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            ログイン
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">読み込み中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* ヘッダー */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            マネタイズ診断 - 管理ダッシュボード
          </h1>
          <button
            onClick={() => {
              setIsAuthenticated(false);
              localStorage.removeItem('admin_auth');
            }}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            ログアウト
          </button>
        </div>

        {/* 統計カード */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow">
            <div className="text-sm text-gray-600 mb-1">総診断数</div>
            <div className="text-3xl font-bold text-gray-900">
              {stats?.total || 0}
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow">
            <div className="text-sm text-gray-600 mb-1">過去7日間</div>
            <div className="text-3xl font-bold text-gray-900">
              {stats?.last7Days || 0}
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow">
            <div className="text-sm text-gray-600 mb-1">最多の弱点</div>
            <div className="text-xl font-bold text-gray-900">
              {stats?.mostCommonWeakness?.axis || '-'}
            </div>
            <div className="text-sm text-gray-600">
              ({stats?.mostCommonWeakness?.count || 0}件)
            </div>
          </div>
        </div>

        {/* 診断結果一覧 */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              診断結果一覧
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    日時
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    会社名
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    メール
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    最弱の軸
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    スコア
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    詳細
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {diagnostics.map((diagnostic) => (
                  <tr key={diagnostic.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(diagnostic.created_at).toLocaleString('ja-JP')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {diagnostic.company_name || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {diagnostic.email || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {diagnostic.weakest_axis}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {diagnostic.weakest_score}/25
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => setSelectedDiagnostic(diagnostic)}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        詳細を見る
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 詳細モーダル */}
        {selectedDiagnostic && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedDiagnostic(null)}
          >
            <div
              className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold text-gray-900">診断詳細</h3>
                <button
                  onClick={() => setSelectedDiagnostic(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <div className="text-sm text-gray-600">会社名</div>
                  <div className="text-lg font-semibold">
                    {selectedDiagnostic.company_name || '-'}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">メールアドレス</div>
                  <div className="text-lg font-semibold">
                    {selectedDiagnostic.email || '-'}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">診断日時</div>
                  <div className="text-lg font-semibold">
                    {new Date(selectedDiagnostic.created_at).toLocaleString(
                      'ja-JP'
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h4 className="text-lg font-semibold mb-4">5軸スコア</h4>
                <div className="space-y-3">
                  {selectedDiagnostic.axis_scores.map((axis: any) => (
                    <div key={axis.axis}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">{axis.axis}</span>
                        <span className="text-sm text-gray-600">
                          {axis.score}/25
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${(axis.score / 25) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="text-sm font-semibold text-amber-900 mb-1">
                    最も致命的な弱点
                  </div>
                  <div className="text-lg font-bold text-amber-900">
                    {selectedDiagnostic.weakest_axis} (
                    {selectedDiagnostic.weakest_score}/25)
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

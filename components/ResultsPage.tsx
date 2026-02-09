'use client';

import { useState } from 'react';
import { DiagnosticResult, Answer } from '@/lib/scoring';
import { saveDiagnostic } from '@/lib/supabase';
import { generatePDF, downloadPDF } from '@/lib/pdf';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';

interface ResultsPageProps {
  result: DiagnosticResult;
  answers: Answer[];
  onReset: () => void;
}

export function ResultsPage({ result, answers, onReset }: ResultsPageProps) {
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showSaveForm, setShowSaveForm] = useState(true);
  const [isSendingEmail, setIsSendingEmail] = useState(false);

  const radarData = result.axisScores.map((item) => ({
    axis: item.axis,
    score: item.score,
  }));

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveDiagnostic({
        email: email || null,
        company_name: companyName || null,
        answers,
        axis_scores: result.axisScores,
        weakest_axis: result.weakestAxis,
        weakest_score: result.weakestScore,
        user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
      });
      setIsSaved(true);
      setShowSaveForm(false);
    } catch (error) {
      console.error('Failed to save:', error);
      alert('診断結果の保存に失敗しました。');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownloadPDF = () => {
    const pdf = generatePDF(result, email || undefined, companyName || undefined);
    downloadPDF(pdf);
  };

  const handleSendEmail = async () => {
    if (!email) {
      alert('メールアドレスを入力してください。');
      return;
    }

    setIsSendingEmail(true);
    try {
      const response = await fetch('/api/send-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          companyName,
          result,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }

      alert('診断結果をメールで送信しました！');
    } catch (error) {
      console.error('Failed to send email:', error);
      alert('メール送信に失敗しました。');
    } finally {
      setIsSendingEmail(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-3 text-gray-900">診断結果</h1>
      <p className="text-base text-gray-600 mb-12">
        あなたの事業のマネタイズ成熟度を、投資家の視点から評価しました
      </p>

      {showSaveForm && (
        <div className="bg-blue-50 border-2 border-blue-600 rounded-xl p-8 mb-12">
          <h2 className="text-xl font-semibold mb-4 text-blue-900">
            診断結果を保存しますか？
          </h2>
          <p className="text-base text-blue-900 mb-6">
            メールアドレスを登録すると、診断結果を後から確認できます。
          </p>
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-blue-900 mb-2">
                メールアドレス
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-600 text-gray-900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blue-900 mb-2">
                会社名
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="株式会社〇〇"
                className="w-full px-4 py-3 border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-600 text-gray-900"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg font-semibold"
            >
              {isSaving ? '保存中...' : '保存して結果を確認'}
            </button>
            <button
              onClick={() => setShowSaveForm(false)}
              className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50"
            >
              スキップ
            </button>
          </div>
        </div>
      )}

      {isSaved && (
        <div className="bg-green-50 border-2 border-green-600 rounded-xl p-6 mb-12">
          <p className="text-green-900 font-semibold mb-4">診断結果を保存しました</p>
          <div className="flex gap-3">
            <button
              onClick={handleDownloadPDF}
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold"
            >
              📄 PDFをダウンロード
            </button>
            <button
              onClick={handleSendEmail}
              disabled={isSendingEmail || !email}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-semibold"
            >
              {isSendingEmail ? '送信中...' : '📧 メールで送信'}
            </button>
          </div>
        </div>
      )}

      <div className="bg-gray-50 rounded-xl p-8 mb-12">
        <h2 className="text-xl font-semibold mb-6 text-gray-900">5軸スコア</h2>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#ddd" />
            <PolarAngleAxis dataKey="axis" tick={{ fill: '#666', fontSize: 13 }} />
            <PolarRadiusAxis angle={90} domain={[0, 25]} tick={{ fill: '#666' }} />
            <Radar name="スコア" dataKey="score" stroke="#2563eb" fill="#3b82f6" fillOpacity={0.6} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-8 mb-12">
        <h2 className="text-xl font-semibold mb-4 text-amber-900">
          最も致命的な弱点: {result.weakestAxis}
        </h2>
        <p className="text-base text-amber-900 leading-relaxed whitespace-pre-line">
          {result.comment}
        </p>
      </div>

      <div className="bg-blue-50 border-2 border-blue-600 rounded-xl p-8 mb-12">
        <h2 className="text-xl font-semibold mb-6 text-blue-900">
          今日から始める3つのアクション
        </h2>
        {result.actions.map((action, index) => (
          <div key={index} className="mb-4 pl-6 relative">
            <div className="absolute left-0 top-1 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
              {index + 1}
            </div>
            <p className="text-base text-blue-900 leading-relaxed">{action}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border-2 border-gray-200 rounded-xl p-8 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-900">
          マネタイズ設計の壁打ち相談
        </h2>
        <p className="text-base text-gray-700 leading-relaxed mb-5">
          川崎裕一が、月に数社限定で、マネタイズ設計の壁打ち相談を受け付けています。
        </p>
        <p className="text-base text-gray-700 leading-relaxed mb-6">
          診断結果のスクリーンショットを添えて、X @yukawasa にDMでご連絡ください。
        </p>
        <a
          href="https://twitter.com/yukawasa"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-7 py-3.5 rounded-lg text-base font-semibold"
        >
          @yukawasa に相談する
        </a>
      </div>

      <button
        onClick={onReset}
        className="w-full py-3.5 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-base font-semibold"
      >
        診断をやり直す
      </button>
    </div>
  );
}

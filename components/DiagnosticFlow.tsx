'use client';

import { useState } from 'react';
import { questions } from '@/lib/questions';
import { Answer, generateDiagnosticResult } from '@/lib/scoring';
import { ResultsPage } from './ResultsPage';

export function DiagnosticFlow() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (score: number) => {
    const newAnswer: Answer = {
      questionId: questions[currentQuestion].id,
      axis: questions[currentQuestion].axis,
      score,
    };

    const newAnswers = [...answers, newAnswer];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
    }
  };

  const resetDiagnostic = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
  };

  if (showResults) {
    const result = generateDiagnosticResult(answers);
    return <ResultsPage result={result} answers={answers} onReset={resetDiagnostic} />;
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const question = questions[currentQuestion];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* ヘッダー */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">
          マネタイズ成熟度診断
        </h1>
        <p className="text-lg text-gray-600 mb-2">
          あなたの事業を、投資家の視点から診断します
        </p>
        <p className="text-sm text-gray-500">
          所要時間: 約10分 | 質問数: {questions.length}問
        </p>
      </div>

      {/* プログレスバー */}
      <div className="mb-12">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-600">
            質問 {currentQuestion + 1} / {questions.length}
          </span>
          <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 質問カード */}
      <div className="bg-white border-2 border-gray-200 rounded-xl p-8 mb-6 shadow-sm">
        <div className="mb-2 text-sm font-semibold text-blue-600 uppercase tracking-wide">
          {question.axis}
        </div>
        <h2 className="text-xl font-semibold mb-8 text-gray-900 leading-relaxed">
          {question.question}
        </h2>

        {/* 選択肢 */}
        <div className="flex flex-col gap-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option.score)}
              className="p-5 bg-gray-50 border-2 border-gray-200 rounded-lg text-left transition-all hover:bg-blue-50 hover:border-blue-600 text-gray-900 leading-relaxed"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* 戻るボタン */}
      {currentQuestion > 0 && (
        <button
          onClick={handleBack}
          className="px-6 py-3 bg-transparent border-2 border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
        >
          ← 前の質問に戻る
        </button>
      )}
    </div>
  );
}

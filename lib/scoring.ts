export interface Answer {
  questionId: number;
  axis: string;
  score: number;
}

export interface AxisScore {
  axis: string;
  score: number;
}

export interface DiagnosticResult {
  axisScores: AxisScore[];
  weakestAxis: string;
  weakestScore: number;
  comment: string;
  actions: string[];
}

export function calculateAxisScores(answers: Answer[]): AxisScore[] {
  const axisMap: { [key: string]: { total: number; count: number } } = {};

  answers.forEach((answer) => {
    if (!axisMap[answer.axis]) {
      axisMap[answer.axis] = { total: 0, count: 0 };
    }
    axisMap[answer.axis].total += answer.score;
    axisMap[answer.axis].count += 1;
  });

  return Object.entries(axisMap).map(([axis, data]) => ({
    axis,
    score: Math.round(data.total / data.count),
  }));
}

export function getWeakestAxis(axisScores: AxisScore[]): { axis: string; score: number } {
  return axisScores.reduce(
    (min, current) => (current.score < min.score ? current : min),
    axisScores[0]
  );
}

export function getComment(weakestAxis: string): string {
  const comments: { [key: string]: string } = {
    '悩みの収集装置': `投資家の視点から見ると、あなたの事業は「プロダクトは作っているが、顧客の悩みを体系的に収集する装置が設計されていない」状態です。この状態は致命的です。なぜなら、悩みを集めなければ、何に値段をつけるべきかが見えないからです。

スマートニュースでは、広告主の悩み（リーチ不足、効果測定の困難さ、クリエイティブ制作の負担）を日次で定量測定し、プロダクト改善に反映させました。この循環構造がなければ、どれだけ技術力が高くても、市場の変化についていけません。`,
    '値付けの設計': `投資家の視点から見ると、あなたの事業は「顧客がいるのに、適切な値段がつけられていない」状態です。これは機会損失です。

価格は「コスト+利益」ではなく、「顧客の悩みの深刻度」から決まります。営業に「耳8割、口2割」で顧客の悩みを聞き出させ、WTP（支払い意思額）を検証してください。競合の価格を参考にするのは、競合がすでに市場にいる場合の次善策です。競合不在の市場を選んだなら、価格はあなたが決めるものです。`,
    '売る人・仕組み': `投資家の視点から見ると、あなたの事業は「売る人と売る仕組みの設計が弱い」状態です。優れたプロダクトも、顧客に届かなければ存在しないのと同じです。

営業とプロダクトの循環構造を設計してください。営業が持ち帰った顧客の声が、1週間以内にプロダクトチームに届き、改善案として検討される体制を作る。この速度が、あなたの事業の成長速度を決めます。また、営業の定着率（平均在籍期間24ヶ月以上）がなければ、組織知識は蓄積されません。`,
    'キャッシュ設計': `投資家の視点から見ると、あなたの事業は「売上は立つが、キャッシュが回っていない」状態です。売上と入金は別物です。

LTV回収期間を12ヶ月以内に設計してください。24ヶ月を超えると、成長投資のための資金が枯渇します。また、キャッシュ・コンバージョン・サイクル（CCC）を最適化し、入金を早め、支払いを遅らせる設計をしてください。これは交渉ではなく、ビジネスモデルの設計です。`,
    '競争環境理解': `投資家の視点から見ると、あなたの事業は「OpenAI/Anthropic/Google/Microsoftの4社と同じ土俵で戦おうとしている」状態です。これは勝ち目が薄い戦いです。

4社の死角を突いてください。業種特化（金融・医療・製造）、地域特化（日本の規制、ローカル商習慣）、規制産業特化（セーフティ・ブランド構築）──この3つを組み合わせるほど、4社が手を出しにくい領域になります。汎用的に戦うのではなく、「誰も攻めていない市場」を戦略的に選んでください。`,
  };

  return comments[weakestAxis] || '';
}

export function getActions(weakestAxis: string): string[] {
  const actions: { [key: string]: string[] } = {
    '悩みの収集装置': [
      '今日から「悩み収集ノート」を開始: 顧客接点（営業・サポート・プロダクト内）で収集した悩みを、日次で記録する仕組みを作る',
      'プロダクトに「悩み収集機能」を実装: アンケート、フィードバックボタン、行動ログ解析など、自動収集の装置を組み込む',
      '週次で「悩み→改善」の循環会議: 営業・CS・プロダクトチームが集まり、収集した悩みから次週の改善テーマを決定する',
    ],
    '値付けの設計': [
      '5社の顧客に「いくらなら払うか」をヒアリング: WTP（支払い意思額）を検証し、現在の価格が適正か確認する',
      '売上方程式を分解: 「売上 = 悩みの数 × 悩みあたり売上」のどちらを改善すべきか、定量データで判断する',
      '初日収益化テスト: 次の新規顧客に対して、ベータ期間なしで有料提供し、支払い意思を検証する',
    ],
    '売る人・仕組み': [
      '営業とプロダクトの週次連携会議を設置: 顧客の声を1週間以内にプロダクト改善に反映する体制を作る',
      '営業の定着率を測定: 平均在籍期間が12ヶ月未満なら、報酬・ミッション・成長環境のどれが問題か特定する',
      '販売戦略を明文化: 直販・代理店・プラットフォームのうち、現在のフェーズで最適な選択を文書化し、全員で共有する',
    ],
    'キャッシュ設計': [
      'LTV/CAC比率とLTV回収期間を今週中に計算: 現状を把握し、目標（LTV/CAC=3倍以上、回収期間12ヶ月以内）とのギャップを特定する',
      '支払いサイトを見直す: 顧客との契約で「月初請求・当月末払い」を交渉し、キャッシュインを早める',
      '資金調達の目的を再定義: 「何ヶ月後にFCF黒字化するか」を明確にし、調達資金の使途を成長投資と生存資金に分解する',
    ],
    '競争環境理解': [
      '4社の死角マップを作成: 業種×地域×規制の3軸で、4社が手を出しにくい領域を可視化する',
      '自社の独自価値を再定義: 「4社が同じ機能を実装しても、顧客が自社を選ぶ理由」を3つ言語化する',
      '規制産業へのシフトを検討: 金融・医療・法務など、セーフティ・ブランドが参入障壁になる領域への展開可能性を探る',
    ],
  };

  return actions[weakestAxis] || [];
}

export function generateDiagnosticResult(answers: Answer[]): DiagnosticResult {
  const axisScores = calculateAxisScores(answers);
  const weakest = getWeakestAxis(axisScores);

  return {
    axisScores,
    weakestAxis: weakest.axis,
    weakestScore: weakest.score,
    comment: getComment(weakest.axis),
    actions: getActions(weakest.axis),
  };
}

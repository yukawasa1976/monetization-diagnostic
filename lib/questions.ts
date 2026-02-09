export interface QuestionOption {
  label: string;
  score: number;
}

export interface Question {
  id: number;
  axis: string;
  question: string;
  options: QuestionOption[];
}

export const questions: Question[] = [
  // 軸1: 悩みの収集装置（4問）
  {
    id: 1,
    axis: '悩みの収集装置',
    question: 'あなたのプロダクトは、今日何件の顧客の悩みを自動で収集しましたか？',
    options: [
      { label: 'A. 定量的に測定しており、日次で把握している', score: 25 },
      { label: 'B. 定性的には把握しているが、定量測定はしていない', score: 15 },
      { label: 'C. 顧客の声は営業経由で聞いているが、自動収集はしていない', score: 5 },
      { label: 'D. まだユーザーを増やす段階で、収益化は後回し', score: 0 }
    ]
  },
  {
    id: 2,
    axis: '悩みの収集装置',
    question: '収集した顧客の悩みは、プロダクト改善にどのくらいの期間でフィードバックされますか？',
    options: [
      { label: 'A. 1週間以内に改善サイクルに組み込まれる', score: 25 },
      { label: 'B. 月次で定期的に検討している', score: 15 },
      { label: 'C. 四半期ごとに振り返っている', score: 5 },
      { label: 'D. フィードバックループが確立していない', score: 0 }
    ]
  },
  {
    id: 3,
    axis: '悩みの収集装置',
    question: 'Product-Market Fit（PMF）とProduct-Monetization Fit、両方を意識して設計していますか？',
    options: [
      { label: 'A. 両方を同時に設計し、検証している', score: 25 },
      { label: 'B. PMFを優先し、マネタイズは次のフェーズで検証予定', score: 15 },
      { label: 'C. PMFのみに集中している', score: 5 },
      { label: 'D. 両方の概念を初めて聞いた', score: 0 }
    ]
  },
  {
    id: 4,
    axis: '悩みの収集装置',
    question: 'AI時代において、OpenAI/Anthropic/Google/Microsoftの4社が見落としている「悩みの収集機会」を特定していますか？',
    options: [
      { label: 'A. 業種・地域・規制の組み合わせで明確な死角を特定している', score: 25 },
      { label: 'B. なんとなく「彼らとは違う領域」を狙っている', score: 15 },
      { label: 'C. 同じ土俵で戦うつもり', score: 5 },
      { label: 'D. 4社との競合関係を考えたことがない', score: 0 }
    ]
  },
  // 軸2: 値付けの設計（4問）
  {
    id: 5,
    axis: '値付けの設計',
    question: 'あなたの事業の価格は、どのように決定されましたか？',
    options: [
      { label: 'A. 顧客の悩みの深刻度とWTP（支払い意思額）を検証して決定', score: 25 },
      { label: 'B. 競合の価格を参考に決定', score: 15 },
      { label: 'C. コストに利益を乗せて決定', score: 5 },
      { label: 'D. まだ価格を決めていない', score: 0 }
    ]
  },
  {
    id: 6,
    axis: '値付けの設計',
    question: '売上方程式（売上 = 悩みの数 × 悩みあたり売上）を、定量的に把握していますか？',
    options: [
      { label: 'A. 日次で追跡し、どちらを改善すべきか判断している', score: 25 },
      { label: 'B. 月次で把握している', score: 15 },
      { label: 'C. なんとなく感覚で理解している', score: 5 },
      { label: 'D. 売上方程式を分解したことがない', score: 0 }
    ]
  },
  {
    id: 7,
    axis: '値付けの設計',
    question: '初日から収益を生む設計がありますか？それとも「ユーザーが増えたらマネタイズ」ですか？',
    options: [
      { label: 'A. 初日から収益化し、顧客の支払い意思を検証している', score: 25 },
      { label: 'B. ベータ期間は無料だが、有料化の計画は明確', score: 15 },
      { label: 'C. まずはユーザー獲得、マネタイズは後で考える', score: 5 },
      { label: 'D. 収益化の時期を決めていない', score: 0 }
    ]
  },
  {
    id: 8,
    axis: '値付けの設計',
    question: 'あなたの収益モデルは、「利益率・継続性・在庫なし」の3要素をどの程度満たしていますか？',
    options: [
      { label: 'A. 3要素すべてを満たす設計', score: 25 },
      { label: 'B. 2要素は満たしている', score: 15 },
      { label: 'C. 1要素のみ', score: 5 },
      { label: 'D. 3要素を意識したことがない', score: 0 }
    ]
  },
  // 軸3: 売る人・仕組み（4問）
  {
    id: 9,
    axis: '売る人・仕組み',
    question: '営業が持ち帰った顧客の声は、プロダクト改善に反映されていますか？',
    options: [
      { label: 'A. 週次で営業とプロダクトが連携し、循環している', score: 25 },
      { label: 'B. 月次で連携会議を開いている', score: 15 },
      { label: 'C. たまに情報共有している', score: 5 },
      { label: 'D. 営業とプロダクトは別々に動いている', score: 0 }
    ]
  },
  {
    id: 10,
    axis: '売る人・仕組み',
    question: '営業パーソンの平均在籍期間はどの程度ですか？',
    options: [
      { label: 'A. 24ヶ月以上', score: 25 },
      { label: 'B. 12-24ヶ月', score: 15 },
      { label: 'C. 6-12ヶ月', score: 5 },
      { label: 'D. まだ営業組織がない、または6ヶ月未満', score: 0 }
    ]
  },
  {
    id: 11,
    axis: '売る人・仕組み',
    question: '直販・代理店・プラットフォームのうち、どの販売戦略を選んでいますか？',
    options: [
      { label: 'A. フェーズに応じた戦略的選択をしており、理由を説明できる', score: 25 },
      { label: 'B. とりあえず直販から始めている', score: 15 },
      { label: 'C. 販売チャネルをまだ決めていない', score: 5 },
      { label: 'D. 「売る」という行為の設計をしていない', score: 0 }
    ]
  },
  {
    id: 12,
    axis: '売る人・仕組み',
    question: '顧客獲得速度・プロダクト開発速度・悩みの収集速度・方向転換の柔軟性、4つの速度を測定していますか？',
    options: [
      { label: 'A. 4つすべてを定量的に追跡している', score: 25 },
      { label: 'B. 2-3つは測定している', score: 15 },
      { label: 'C. 1つだけ測定している', score: 5 },
      { label: 'D. 速度という概念で測定したことがない', score: 0 }
    ]
  },
  // 軸4: キャッシュ設計（4問）
  {
    id: 13,
    axis: 'キャッシュ設計',
    question: 'LTV（顧客生涯価値）/CAC（顧客獲得コスト）比率を把握していますか？',
    options: [
      { label: 'A. 3倍以上を維持し、定期的に改善している', score: 25 },
      { label: 'B. 測定はしているが、改善施策は未実施', score: 15 },
      { label: 'C. なんとなく計算したことがある', score: 5 },
      { label: 'D. LTV/CACを計算したことがない', score: 0 }
    ]
  },
  {
    id: 14,
    axis: 'キャッシュ設計',
    question: 'LTV回収期間（CACを回収するまでの期間）は何ヶ月ですか？',
    options: [
      { label: 'A. 12ヶ月以内', score: 25 },
      { label: 'B. 12-24ヶ月', score: 15 },
      { label: 'C. 24ヶ月以上', score: 5 },
      { label: 'D. 測定していない', score: 0 }
    ]
  },
  {
    id: 15,
    axis: 'キャッシュ設計',
    question: 'キャッシュ・コンバージョン・サイクル（CCC）を設計していますか？',
    options: [
      { label: 'A. 入金サイクル短縮と支払いサイクル延長を戦略的に設計', score: 25 },
      { label: 'B. CCCという概念は知っているが、最適化はしていない', score: 15 },
      { label: 'C. 支払いサイトは取引先任せ', score: 5 },
      { label: 'D. CCCを初めて聞いた', score: 0 }
    ]
  },
  {
    id: 16,
    axis: 'キャッシュ設計',
    question: '資金調達の目的は明確ですか？「調達トレッドミル」から降りる計画はありますか？',
    options: [
      { label: 'A. FCF黒字化の道筋が明確で、調達は成長加速のため', score: 25 },
      { label: 'B. 調達は必要だが、黒字化の時期は未確定', score: 15 },
      { label: 'C. 調達できるだけ調達する方針', score: 5 },
      { label: 'D. 資金調達戦略を考えたことがない', score: 0 }
    ]
  },
  // 軸5: 競争環境理解（4問）
  {
    id: 17,
    axis: '競争環境理解',
    question: 'OpenAI/Anthropic/Google/Microsoftの4社が同じ機能を実装したら、あなたの事業はどうなりますか？',
    options: [
      { label: 'A. 業種・地域・規制の組み合わせで差別化されており、影響は限定的', score: 25 },
      { label: 'B. 一部の顧客は奪われるが、独自価値は残る', score: 15 },
      { label: 'C. かなりの顧客を失う可能性がある', score: 5 },
      { label: 'D. 壊滅的な影響を受ける', score: 0 }
    ]
  },
  {
    id: 18,
    axis: '競争環境理解',
    question: 'あなたの事業は、規制産業（金融・医療・法務等）で「セーフティ・ブランド」を構築していますか？',
    options: [
      { label: 'A. 規制当局からの信任を獲得し、参入障壁を構築している', score: 25 },
      { label: 'B. 規制対応はしているが、ブランドにはなっていない', score: 15 },
      { label: 'C. 規制の少ない領域を選んでいる', score: 5 },
      { label: 'D. 規制を考慮したことがない', score: 0 }
    ]
  },
  {
    id: 19,
    axis: '競争環境理解',
    question: 'エンタープライズSaaSの場合、UI層ではなくデータ/サービス層に価値を設計していますか？',
    options: [
      { label: 'A. AIエージェントが顧客接点になる前提で設計している', score: 25 },
      { label: 'B. UI層の価値低下は認識しているが、移行中', score: 15 },
      { label: 'C. まだUI層が主戦場', score: 5 },
      { label: 'D. 価値移転を認識していない', score: 0 }
    ]
  },
  {
    id: 20,
    axis: '競争環境理解',
    question: '競合がいない、またはリスクが大きすぎて既存プレイヤーが手を出さない市場を選んでいますか？',
    options: [
      { label: 'A. 意図的に「誰も攻めていない市場」を選択し、理由を説明できる', score: 25 },
      { label: 'B. 競合は少ないが、偶然そうなった', score: 15 },
      { label: 'C. レッドオーシャンで戦っている', score: 5 },
      { label: 'D. 市場選択の戦略がない', score: 0 }
    ]
  }
];

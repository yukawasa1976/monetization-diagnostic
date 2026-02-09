import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { generatePDF, getPDFBase64 } from '@/lib/pdf';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, companyName, result } = body;

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // PDF生成
    const pdf = generatePDF(result, email, companyName);
    const pdfBase64 = getPDFBase64(pdf);
    
    // Base64からデータ部分のみ抽出
    const base64Data = pdfBase64.split(',')[1];

    // メール送信
    const { data, error } = await resend.emails.send({
      from: 'Monetization Diagnostic <onboarding@resend.dev>',
      to: [email],
      subject: 'マネタイズ診断結果レポート',
      html: `
        <h2>マネタイズ診断結果</h2>
        <p>${companyName ? `${companyName}` : 'お客様'}の診断が完了しました。</p>
        <p>添付のPDFレポートをご確認ください。</p>
        <h3>最も致命的な弱点</h3>
        <p><strong>${result.weakestAxis}</strong> (スコア: ${result.weakestScore}/25)</p>
        <h3>今日から始める3つのアクション</h3>
        <ol>
          ${result.actions.map((action: string) => `<li>${action}</li>`).join('')}
        </ol>
        <p>詳細な分析は、<a href="http://localhost:3000">診断ページ</a>でご確認いただけます。</p>
        <hr>
        <p style="color: #666; font-size: 12px;">
          この診断結果をもとに、マネタイズ設計の改善計画を立てたい創業者の方へ：<br>
          川崎裕一が、月に数社限定で、マネタイズ設計の壁打ち相談を受け付けています。<br>
          診断結果のスクリーンショットを添えて、X (旧Twitter) <a href="https://twitter.com/yukawasa">@yukawasa</a> にDMでご連絡ください。
        </p>
      `,
      attachments: [
        {
          filename: 'monetization-diagnostic.pdf',
          content: base64Data,
        },
      ],
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

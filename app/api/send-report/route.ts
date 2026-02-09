import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { generatePDF, getPDFBase64 } from '@/lib/pdf';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, companyName, result } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const pdf = generatePDF(result, email, companyName);
    const pdfBase64 = getPDFBase64(pdf);
    const base64Data = pdfBase64.split(',')[1];

    const { data, error } = await resend.emails.send({
      from: 'Monetization Diagnostic <onboarding@resend.dev>',
      to: [email],
      subject: 'マネタイズ診断結果レポート',
      html: `<h2>マネタイズ診断結果</h2><p>${companyName || 'お客様'}の診断が完了しました。</p><p>詳細は添付のPDFをご確認ください。</p>`,
      attachments: [{ filename: 'monetization-diagnostic.pdf', content: base64Data }],
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

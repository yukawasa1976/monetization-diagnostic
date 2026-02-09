import jsPDF from 'jspdf';
import { DiagnosticResult } from './scoring';

export function generatePDF(result: DiagnosticResult, email?: string, companyName?: string): jsPDF {
  const pdf = new jsPDF();
  
  // フォント設定（日本語対応のため）
  pdf.setFont('helvetica');
  
  // タイトル
  pdf.setFontSize(20);
  pdf.text('Monetization Diagnostic Report', 105, 20, { align: 'center' });
  
  // 診断日
  pdf.setFontSize(10);
  pdf.text(`Date: ${new Date().toLocaleDateString('ja-JP')}`, 105, 30, { align: 'center' });
  
  // 会社情報
  let yPos = 45;
  if (companyName) {
    pdf.setFontSize(12);
    pdf.text(`Company: ${companyName}`, 20, yPos);
    yPos += 10;
  }
  if (email) {
    pdf.setFontSize(12);
    pdf.text(`Email: ${email}`, 20, yPos);
    yPos += 15;
  } else {
    yPos += 10;
  }
  
  // 5軸スコア
  pdf.setFontSize(14);
  pdf.text('5-Axis Scores', 20, yPos);
  yPos += 10;
  
  pdf.setFontSize(11);
  result.axisScores.forEach((axis) => {
    const percentage = Math.round((axis.score / 25) * 100);
    pdf.text(`${axis.axis}: ${axis.score}/25 (${percentage}%)`, 25, yPos);
    
    // プログレスバー
    pdf.setFillColor(59, 130, 246); // blue-600
    pdf.rect(120, yPos - 4, (axis.score / 25) * 70, 5, 'F');
    pdf.setDrawColor(200, 200, 200);
    pdf.rect(120, yPos - 4, 70, 5);
    
    yPos += 10;
  });
  
  yPos += 10;
  
  // 最弱リンク
  pdf.setFillColor(251, 191, 36); // amber-400
  pdf.rect(15, yPos - 5, 180, 40, 'F');
  
  pdf.setFontSize(13);
  pdf.text('Critical Weakness', 20, yPos + 5);
  
  pdf.setFontSize(11);
  pdf.text(`${result.weakestAxis} (Score: ${result.weakestScore}/25)`, 20, yPos + 15);
  
  // コメント（英語のみ、日本語は文字化けするため）
  const commentLines = pdf.splitTextToSize('See detailed analysis in the web version.', 170);
  pdf.text(commentLines, 20, yPos + 25);
  
  yPos += 50;
  
  // 改善アクション
  pdf.setFontSize(14);
  pdf.text('Action Items', 20, yPos);
  yPos += 10;
  
  pdf.setFontSize(11);
  result.actions.forEach((action, index) => {
    // アクションは英語のみ（日本語は文字化けを避ける）
    const actionText = `${index + 1}. See web version for detailed actions`;
    const lines = pdf.splitTextToSize(actionText, 170);
    pdf.text(lines, 25, yPos);
    yPos += 10 * lines.length;
    
    if (yPos > 270) {
      pdf.addPage();
      yPos = 20;
    }
  });
  
  // フッター
  pdf.setFontSize(10);
  pdf.text('For detailed Japanese analysis, visit:', 105, 280, { align: 'center' });
  pdf.text('http://localhost:3000', 105, 287, { align: 'center' });
  
  return pdf;
}

export function downloadPDF(pdf: jsPDF, filename: string = 'monetization-diagnostic.pdf') {
  pdf.save(filename);
}

export function getPDFBlob(pdf: jsPDF): Blob {
  return pdf.output('blob');
}

export function getPDFBase64(pdf: jsPDF): string {
  return pdf.output('dataurlstring');
}

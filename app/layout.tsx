import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'マネタイズ成熟度診断 | 川崎裕一',
  description: 'あなたの事業のマネタイズ設計を、投資家の視点から診断します',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}

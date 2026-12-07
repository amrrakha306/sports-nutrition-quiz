import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'امتحان الشفوي والعملي - تغذية الرياضيين | على الله حكايتنا',
  description: 'امتحان شامل | 180 سؤال - 18 موديل',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar">
      <body>{children}</body>
    </html>
  )
}

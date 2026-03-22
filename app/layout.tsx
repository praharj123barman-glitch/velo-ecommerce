import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AURM — Handcrafted Leather Goods',
  description: 'Premium handcrafted leather goods. Built to last a lifetime.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

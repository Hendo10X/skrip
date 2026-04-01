import type { Metadata } from 'next'
import { Karla, DM_Sans } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'

const karla = Karla({
  subsets: ['latin'],
  variable: '--font-karla',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Skrip',
  description: 'Lightweight headless CMS powered by markdown',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn('h-full antialiased', karla.variable, dmSans.variable)}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Karla, Instrument_Serif } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'

const karla = Karla({
  subsets: ['latin'],
  variable: '--font-karla',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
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
      className={cn('h-full antialiased', karla.variable, instrumentSerif.variable)}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  )
}

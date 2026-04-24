import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

/* ===== FONTS =====
   Inter: Clean sans-serif for body text
   Playfair Display: Elegant serif for headings (film poster aesthetic)
*/
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
})

export const metadata: Metadata = {
  title: 'Nerissa Eryn | Filmmaker & Visual Storyteller',
  description: 'Portfolio of Nerissa Eryn - A film student crafting cinematic narratives that explore the depths of human emotion and the poetry of visual storytelling.',
  generator: 'v0.app',
  keywords: ['filmmaker', 'film student', 'visual storyteller', 'cinematography', 'portfolio'],
  authors: [{ name: 'Nerissa Eryn' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Nerissa Eryn | Filmmaker & Visual Storyteller',
    description: 'Crafting cinematic narratives that explore the depths of human emotion.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-film-dark`}>
      <body className="font-sans antialiased bg-film-dark text-film-cream">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

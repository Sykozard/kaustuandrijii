import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'kaustuandriji | Our Love Story',
  description: 'A romantic space for Kaustu and Riji - our memories, our love, our forever',
  keywords: ['love', 'couple', 'memories', 'romantic'],
  authors: [{ name: 'Kaustu & Riji' }],
}

export const viewport: Viewport = {
  themeColor: '#0a0608',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans min-h-screen gradient-romantic">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}

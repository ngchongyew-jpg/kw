import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: "KingdomWealth — Build Wealth God's Way",
  description:
    "Get the free PDF guide: 7 Biblical Principles to Build Wealth God's Way. Weekly newsletter for Christians who want to honor God with their finances.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} bg-cream text-warm-brown font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}

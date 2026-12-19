import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Archivo_Black } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
})

const archivo = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'JB Lawn Care & Hauling | Junk Removal, Lawn Mowing & Yard Cleanup in the East Bay',
  description: 'JB Lawn Care & Hauling provides affordable junk removal, lawn mowing, landscaping, yard cleanup, gutter cleaning, and dump trailer rental. Based in Alameda, serving Oakland, Hayward, Fremont, and the rest of the East Bay. Same-day estimates. Call 341-260-0331.',
  icons: {
    icon: '/favicon.png',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${archivo.variable}`}>
      <body className={jakarta.className}>{children}</body>
    </html>
  )
}

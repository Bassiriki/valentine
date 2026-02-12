import type { Metadata } from 'next'
import { Dancing_Script, Nunito } from 'next/font/google'

import './globals.css'

const _dancingScript = Dancing_Script({ subsets: ['latin'], variable: '--font-serif' })
const _nunito = Nunito({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Fatoumata - Veux-tu être ma Valentine ?',
  description: 'Une demande spéciale pour la Saint-Valentin',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${_dancingScript.variable} ${_nunito.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}

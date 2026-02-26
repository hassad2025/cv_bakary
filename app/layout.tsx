import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Bakary SACKO - Analyste des risques budgétaires',
  description: 'Portfolio de Bakary SACKO, étudiant en Master 1 Contrôle de gestion et Audit organisationnel',
  keywords: 'risques budgétaires, contrôle de gestion, audit, analyse financière, tableau de bord',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
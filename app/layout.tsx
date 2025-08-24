import './globals.css'
import type { Metadata } from 'next'
import Providers from '@/components/Providers'

export const metadata: Metadata = {
  title: 'TypingRush',
  description: 'Prueba de mecanografía minimalista para desarrolladores',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-[var(--bg)] text-[var(--fg)]">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

'use client'

import dynamic from 'next/dynamic'
import ModePicker from '@/components/ModePicker'
import Leaderboard from '@/components/Leaderboard'
import ThemeToggle from '@/components/ThemeToggle'
import AuthButton from '@/components/AuthButton'
import Logo from '@/components/Logo'
import Footer from '@/components/Footer'
import { useState } from 'react'

// 👇 Importa TypingTest sin SSR
const TypingTest = dynamic(() => import('@/components/TypingTest'), { ssr: false })

export default function Page() {
  const [mode, setMode] = useState<'time_30'|'words_10'|'words_25'|'words_50'|'words_100'>('time_30')

  return (
    <main className="container-prose py-8">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo width={24} height={24} />
          <h1 className="text-xl">TypingRush</h1>
          <span className="text-xs" style={{ color: 'var(--muted)' }}>beta</span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <AuthButton />
        </div>
      </header>

      <section className="mt-6">
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          Minimalista, preciso y con vibra dev. Elige un modo y empieza a escribir.
        </p>
        <div className="mt-4">
          <ModePicker value={mode} onChange={setMode} />
        </div>

        {/* El componente con aleatoriedad solo se monta en cliente */}
        <TypingTest mode={mode} />

        <Leaderboard />
      </section>
      
      <Footer />
    </main>
  )
}

'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { WORDS_10, WORDS_25, WORDS_50, WORDS_100 } from '@/lib/words'
import { computeStats, type Sample } from '@/lib/metrics'
import StatsRow from './StatsRow'
import { saveLocalResult } from '@/lib/storage'

type Mode = 'time_30' | 'words_10' | 'words_25' | 'words_50' | 'words_100'

function shuffle<T>(arr: readonly T[]): T[] {
  const a = Array.from(arr) // copia mutable desde readonly
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function TypingTest({ mode }: { mode: Mode }) {
  // Estado principal
  const [target, setTarget] = useState<string>('') // vacío en SSR → se llena en cliente
  const [pos, setPos] = useState(0)
  const [errors, setErrors] = useState(new Set<number>())
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [done, setDone] = useState(false)
  const [samples, setSamples] = useState<Sample[]>([])
  const [timer, setTimer] = useState<number>(Infinity)

  // Control de guardado e intervalo (para evitar múltiples POST)
  const savedRef = useRef(false)
  const intervalRef = useRef<number | null>(null)
  const posRef = useRef(0)

  const containerRef = useRef<HTMLDivElement>(null)

  // Genera palabras solo en cliente al montar/cambiar de modo
  useEffect(() => {
    let src
    switch (mode) {
      case 'words_10':
        src = WORDS_10
        break
      case 'words_25':
        src = WORDS_25
        break
      case 'words_50':
        src = WORDS_50
        break
      case 'words_100':
        src = WORDS_100
        break
      default:
        src = WORDS_50 // fallback para time_30
    }
    setTarget(shuffle(src).join(' '))
    setPos(0)
    setErrors(new Set())
    setStartedAt(null)
    setElapsed(0)
    setDone(false)
    setSamples([])
    setTimer(mode === 'time_30' ? 30 : Infinity)

    // reset de controladores
    savedRef.current = false
    posRef.current = 0
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [mode])

  // Manejo de teclado
  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (!target || done) return

      if (e.key.length === 1) {
        // Solo iniciar el timer cuando se escribe la primera letra
        if (!startedAt) setStartedAt(Date.now())
        
        const expected = target[pos] ?? ''
        if (e.key === expected) {
          setPos((p) => {
            const newPos = p + 1
            posRef.current = newPos
            return newPos
          })
        } else {
          setErrors((prev) => new Set(prev).add(pos))
          setPos((p) => {
            const newPos = p + 1
            posRef.current = newPos
            return newPos
          })
        }
        e.preventDefault()
      } else if (e.key === 'Backspace') {
        setPos((p) => {
          const newPos = Math.max(0, p - 1)
          posRef.current = newPos
          return newPos
        })
        setErrors((prev) => {
          const next = new Set(prev)
          next.delete(pos - 1)
          return next
        })
        e.preventDefault()
      }
    },
    [done, pos, target, startedAt]
  )

  useEffect(() => {
    const h = (e: KeyboardEvent) => onKey(e)
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onKey])

  // Focus al área cuando hay target
  useEffect(() => {
    if (target) containerRef.current?.focus()
  }, [target])

  // Intervalo de tick (1s) para tiempo y muestras; se apaga al terminar
  useEffect(() => {
    if (!startedAt) return
    intervalRef.current = window.setInterval(() => {
      if (done) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }
        return
      }

      const now = Date.now()
      const sec = Math.floor((now - startedAt) / 1000)
      setElapsed(sec)
      setSamples((prev) => {
        const rawChars = posRef.current
        const lastT = prev.at(-1)?.t ?? -1
        if (sec !== lastT) return [...prev, { t: sec, rawChars }]
        return prev
      })
      if (mode === 'time_30') setTimer((t) => (t === Infinity ? 30 : t) - 1)
    }, 1000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [startedAt, mode, done])

  // Detecta fin (tiempo o llegó al final del texto)
  useEffect(() => {
    if (!target) return
    if (mode === 'time_30' && timer <= 0 && !done) setDone(true)
    if (mode !== 'time_30' && pos >= target.length && !done) setDone(true)
  }, [timer, pos, target, mode, done])

  // Cálculos de métricas
  const correct = useMemo(() => {
    let c = 0
    for (let i = 0; i < pos; i++) if (!errors.has(i) && target[i] !== ' ') c++
    return c
  }, [errors, pos, target])

  const incorrect = useMemo(() => {
    let ic = 0
    for (let i = 0; i < pos; i++) if (errors.has(i) && target[i] !== ' ') ic++
    return ic
  }, [errors, pos, target])

  const stats = useMemo(
    () =>
      target
        ? computeStats(correct, incorrect, Math.max(elapsed, 1), samples)
        : { wpm: 0, rawWpm: 0, acc: 0, char: { correct: 0, incorrect: 0 }, consistency: 0 },
    [correct, incorrect, elapsed, samples, target]
  )

  // Dividir el texto en palabras para renderizado estático (siempre ejecutar este hook)
  const words = useMemo(() => target ? target.split(' ') : [], [target])

  // Guardar resultado: exactamente una vez
  useEffect(() => {
    if (!done || !target || savedRef.current) return

    savedRef.current = true
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    let modeLabel
    switch (mode) {
      case 'time_30':
        modeLabel = '30s'
        break
      case 'words_10':
        modeLabel = '10 palabras'
        break
      case 'words_25':
        modeLabel = '25 palabras'
        break
      case 'words_50':
        modeLabel = '50 palabras'
        break
      case 'words_100':
        modeLabel = '100 palabras'
        break
      default:
        modeLabel = mode
    }
    const payload = { ...stats, mode: modeLabel, createdAt: new Date().toISOString() }

    // Local
    saveLocalResult(payload)
    // Nube (si /api/results está configurado con Supabase)
    fetch('/api/results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {})
  }, [done, stats, mode, target])

  if (!target) {
    return <div className="mt-6 text-sm" style={{ color: 'var(--muted)' }}>Generando texto…</div>
  }

  return (
    <div className="mt-6">
      <div
        tabIndex={0}
        ref={containerRef}
        className="code-grid rounded-xl p-4 ring-2 ring-transparent focus:ring-[var(--accent)] outline-none relative"
        style={{ border: '1px solid var(--border)' }}
        aria-label="Área de escritura"
        suppressHydrationWarning
      >
        <div className="flex flex-wrap gap-x-2 gap-y-1 leading-relaxed">
          {words.map((word, wordIdx) => {
            let charPosition = 0
            // Calcular la posición inicial de esta palabra en el texto completo
            for (let i = 0; i < wordIdx; i++) {
              charPosition += words[i].length + 1 // +1 para el espacio
            }
            
            const isSpaceCursor = pos === charPosition + word.length && wordIdx < words.length - 1
            
            return (
              <div key={wordIdx} className="relative inline-block">
                {word.split('').map((char, charIdx) => {
                  const globalCharPos = charPosition + charIdx
                  const isTyped = globalCharPos < pos
                  const isCurrent = globalCharPos === pos
                  const isError = errors.has(globalCharPos)
                  
                  let className = 'relative text-lg md:text-xl select-none'
                  if (isTyped) {
                    className += isError ? ' char-incorrect' : ' char-correct'
                  } else {
                    className += ' char-pending'
                  }
                  
                  return (
                    <span key={charIdx} className={className}>
                      {char}
                      {isCurrent && <span className="char-caret absolute"></span>}
                    </span>
                  )
                })}
                {/* Cursor para el espacio después de la palabra */}
                {isSpaceCursor && (
                  <span className="char-caret absolute" style={{ left: '100%' }}></span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-3 text-xs" style={{ color: 'var(--muted)' }}>
        {mode === 'time_30' ? `Tiempo restante: ${Math.max(0, timer)}s` : `Progreso: ${pos}/${target.length}`}
      </div>

      <StatsRow {...stats} />

      {done && (
        <div className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>
          Resultado guardado en este dispositivo. Si configuras Supabase, también se guardará en la nube y aparecerá en la
          tabla.
        </div>
      )}
    </div>
  )
}

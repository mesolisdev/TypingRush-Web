'use client'

import { useEffect, useState } from 'react'

type Row = { id: string; name: string | null; wpm: number; acc: number; mode: string; created_at: string }

export default function Leaderboard(){
  const [rows, setRows] = useState<Row[] | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const load = () => {
    setLoading(true)
    setErr(null)
    // cache-busting con ts y no-store para evitar respuestas viejas
    fetch(`/api/leaderboard?ts=${Date.now()}`, { cache: 'no-store' })
      .then(r => r.ok ? r.json() : Promise.reject(r.statusText))
      .then(d => setRows(d.rows as Row[]))
      .catch(() => setErr('No disponible'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between">
        <h3 className="text-sm mb-2" style={{ color: 'var(--muted)' }}>Tabla de clasificación</h3>
        <button className="btn" onClick={load}>{loading ? 'Actualizando…' : 'Actualizar'}</button>
      </div>
      {err && <div className="text-xs" style={{ color: 'var(--muted)' }}>{err}</div>}
      <div className="overflow-x-auto rounded-xl" style={{ border: '1px solid var(--table-border)' }}>
        <table className="w-full text-sm">
          <thead style={{ backgroundColor: 'var(--table-header-bg)' }}>
            <tr>
              <th className="p-2 text-left" style={{ color: 'var(--fg)' }}>Usuario</th>
              <th className="p-2 text-left" style={{ color: 'var(--fg)' }}>WPM</th>
              <th className="p-2 text-left" style={{ color: 'var(--fg)' }}>Acc.</th>
              <th className="p-2 text-left" style={{ color: 'var(--fg)' }}>Modo</th>
              <th className="p-2 text-left" style={{ color: 'var(--fg)' }}>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {rows?.length
              ? rows.map(r => (
                  <tr key={r.id} style={{ borderTop: '1px solid var(--table-border)' }}>
                    <td className="p-2" style={{ color: 'var(--fg)' }}>{r.name ?? 'anónimo'}</td>
                    <td className="p-2" style={{ color: 'var(--fg)' }}>{r.wpm}</td>
                    <td className="p-2" style={{ color: 'var(--fg)' }}>{r.acc}%</td>
                    <td className="p-2" style={{ color: 'var(--fg)' }}>{r.mode}</td>
                    <td className="p-2" style={{ color: 'var(--fg)' }}>{new Date(r.created_at).toLocaleString()}</td>
                  </tr>
                ))
              : <tr><td className="p-2" style={{ color: 'var(--muted)' }} colSpan={5}>Sin datos…</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}

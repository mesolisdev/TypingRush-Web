'use client'

type Mode = 'time_30' | 'words_10' | 'words_25' | 'words_50' | 'words_100'

export default function ModePicker({ value, onChange }:{ value: Mode; onChange: (m: Mode)=>void }){
  const modes: {key: Mode; label: string}[] = [
    { key: 'time_30', label: '30s' },
    { key: 'words_10', label: '10 palabras' },
    { key: 'words_25', label: '25 palabras' },
    { key: 'words_50', label: '50 palabras' },
    { key: 'words_100', label: '100 palabras' }
  ]
  return (
    <div className="flex gap-2 items-center">
      {modes.map(m => (
        <button key={m.key}
          className={`btn ${value===m.key ? 'border-[var(--accent)]' : ''}`}
          style={value === m.key ? { color: 'var(--accent)' } : { color: 'var(--muted)' }}
          onClick={()=>onChange(m.key)}>
          {m.label}
        </button>
      ))}
    </div>
  )
}
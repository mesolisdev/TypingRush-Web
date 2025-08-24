import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] pt-8 pb-6">
      <div className="container-prose">
        <div className="flex flex-col items-center gap-3 text-center">
          {/* Stack en formato código */}
          <div className="font-mono text-sm">
            <span style={{ color: 'var(--muted)' }}>&lt;</span>
            <span style={{ color: 'var(--primary)' }}>stack</span>
            <span style={{ color: 'var(--muted)' }}>&gt;</span>
            <br />
            <span className="ml-4 text-xs" style={{ color: 'var(--fg)' }}>
              Next.js + TypeScript + Supabase + Tailwind
            </span>
            <br />
            <span style={{ color: 'var(--muted)' }}>&lt;/</span>
            <span style={{ color: 'var(--primary)' }}>stack</span>
            <span style={{ color: 'var(--muted)' }}>&gt;</span>
          </div>
          
          {/* Inspiración */}
          <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--muted)' }}>
            <span>💡</span>
            <span>Inspired by</span>
            <Link 
              href="https://monkeytype.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:underline transition-all duration-200"
              style={{ color: 'var(--primary)' }}
            >
              monkeytype
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

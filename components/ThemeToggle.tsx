'use client'

import { useEffect, useState } from 'react'

export default function ThemeToggle(){
  const [dark, setDark] = useState(true)
  const [mounted, setMounted] = useState(false)
  
  useEffect(()=>{
    setMounted(true)
    const saved = localStorage.getItem('typingrush_theme')
    const initial = saved ? saved === 'dark' : true
    setDark(initial)
    document.documentElement.classList.toggle('dark', initial)
  }, [])
  // Avoid hydration mismatch
  if (!mounted) {
    return <button className="btn">Tema: ...</button>
  }
  
  return (
    <button
      className="btn"
      onClick={()=>{
        const next = !dark
        setDark(next)
        document.documentElement.classList.toggle('dark', next)
        localStorage.setItem('typingrush_theme', next ? 'dark' : 'light')
      }}
    >{dark ? 'Tema: Oscuro' : 'Tema: Claro'}</button>
  )
}
'use client'

import { signIn, signOut, useSession } from 'next-auth/react'

export default function AuthButton(){
  const { data: session } = useSession()
  return (
    <div>
      {session?.user ? (
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-400">Hola, {session.user.name ?? 'usuario'}</span>
          <button className="btn" onClick={()=>signOut()}>Salir</button>
        </div>
      ) : (
        <button className="btn" onClick={()=>signIn()}>Entrar</button>
      )}
    </div>
  )
}
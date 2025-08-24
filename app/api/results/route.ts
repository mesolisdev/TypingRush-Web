import { NextResponse } from 'next/server'
import { getAdminClient } from '@/lib/supabase'
import { auth } from '@/auth'

export async function POST(req: Request) {
  const supa = getAdminClient()
  if (!supa) {
    // Supabase not configured. Silently succeed for local.
    return NextResponse.json({ ok: true, saved: false })
  }
  const session = await auth()
  const body = await req.json()
  const userId = session?.user?.email ?? null
  const name = session?.user?.name ?? null

  const { data, error } = await supa.from('results').insert({
    user_id: userId,
    name,
    wpm: body.wpm,
    raw_wpm: body.rawWpm,
    acc: body.acc,
    correct: body.char?.correct ?? 0,
    incorrect: body.char?.incorrect ?? 0,
    consistency: body.consistency,
    mode: body.mode
  }).select('id')

  if (error) return NextResponse.json({ ok:false, error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true, id: data?.[0]?.id })
}
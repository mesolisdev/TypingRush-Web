export const dynamic = 'force-dynamic';
export const revalidate = 0;

import { NextResponse } from 'next/server';
import { getAdminClient } from '@/lib/supabase';

export async function GET() {
  const supa = getAdminClient();
  if (!supa) {
    return NextResponse.json({ rows: [], info: 'no-admin-client' }, {
      headers: { 'Cache-Control': 'no-store' }
    });
  }

  // Útil para verificar que apuntas al proyecto correcto
  console.log('[leaderboard] using', process.env.SUPABASE_URL);

  const { data, error } = await supa
    .from('results')
    .select('id, name, wpm, acc, mode, created_at')
    .gt('wpm', 0)                                // oculta registros basura
    .order('created_at', { ascending: false })   // lo más reciente primero
    .limit(20);

  if (error) {
    return NextResponse.json({ rows: [], error: error.message }, {
      status: 500,
      headers: { 'Cache-Control': 'no-store' }
    });
  }

  return NextResponse.json({ rows: data }, {
    headers: { 'Cache-Control': 'no-store' }
  });
}

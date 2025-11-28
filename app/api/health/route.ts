import { NextResponse } from 'next/server'
import { createPublicClient } from '@/lib/supabase-server'

/**
 * Health check endpoint
 * Verifica que la aplicación y servicios externos estén funcionando
 */
export async function GET() {
  const checks = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    checks: {
      supabase: 'unknown' as 'ok' | 'error' | 'unknown',
    },
  }

  try {
    // Verificar conexión a Supabase
    const supabase = await createPublicClient()
    const { error } = await supabase.from('tattoo_artists').select('id').limit(1)
    
    if (error && error.code !== 'PGRST116') {
      // PGRST116 = no rows returned (es normal si no hay datos)
      checks.checks.supabase = 'error'
      checks.status = 'degraded'
    } else {
      checks.checks.supabase = 'ok'
    }
  } catch (error) {
    checks.checks.supabase = 'error'
    checks.status = 'error'
  }

  const statusCode = checks.status === 'ok' ? 200 : checks.status === 'degraded' ? 200 : 503

  return NextResponse.json(checks, { status: statusCode })
}


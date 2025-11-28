import { createPublicClient } from '@/lib/supabase-server'
import { loadBookingFlow } from '@/lib/booking-flow'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

type PageProps = {
  searchParams: Promise<{
    flow_id?: string
    artist_id?: string
  }>
}

export default async function DebugPage({ searchParams }: PageProps) {
  const params = await searchParams
  const { flow_id, artist_id } = params

  const supabase = await createPublicClient()

  const normalizedFlowId = flow_id?.toLowerCase().trim()
  const normalizedArtistId = artist_id?.toLowerCase().trim()

  // Test 1: Verificar acceso a booking_flows
  const { data: allFlows, error: flowsError } = await supabase
    .from('booking_flows')
    .select('id, appointment_type, artist_id, duration_minutes')
    .limit(20)

  // Test 2: Buscar el flujo específico
  let specificFlow = null
  let specificFlowError = null
  if (normalizedFlowId) {
    const result = await supabase
      .from('booking_flows')
      .select('*')
      .eq('id', normalizedFlowId)
      .maybeSingle()
    specificFlow = result.data
    specificFlowError = result.error
  }

  // Test 3: Verificar acceso a tattoo_artists
  const { data: allArtists, error: artistsError } = await supabase
    .from('tattoo_artists')
    .select('id, name, user_id')
    .limit(20)

  // Test 4: Buscar artista por user_id
  let specificArtist = null
  let specificArtistError = null
  if (normalizedArtistId) {
    const result = await supabase
      .from('tattoo_artists')
      .select('id, name, user_id, email')
      .eq('user_id', normalizedArtistId)
      .maybeSingle()
    specificArtist = result.data
    specificArtistError = result.error
  }

  // Test 5: Probar loadBookingFlow
  let flowConfig = null
  try {
    flowConfig = await loadBookingFlow(normalizedFlowId || undefined, normalizedArtistId || undefined)
  } catch (error: any) {
    console.error('Error en loadBookingFlow:', error)
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">🔍 Diagnóstico del Flujo de Reserva</h1>

        <div className="space-y-6">
          {/* Parámetros */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">Parámetros Recibidos</h2>
            <pre className="bg-gray-100 p-3 rounded text-sm">
              {JSON.stringify({ flow_id, artist_id, normalizedFlowId, normalizedArtistId }, null, 2)}
            </pre>
          </div>

          {/* Test 1: Acceso a booking_flows */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">
              Test 1: Acceso a booking_flows
              {flowsError ? ' ❌' : ' ✅'}
            </h2>
            {flowsError ? (
              <div className="bg-red-50 p-3 rounded">
                <p className="text-red-800 font-semibold">Error:</p>
                <pre className="text-sm text-red-700 mt-1">
                  {JSON.stringify({
                    code: flowsError.code,
                    message: flowsError.message,
                    details: flowsError.details,
                    hint: flowsError.hint
                  }, null, 2)}
                </pre>
                {flowsError.code === '42501' && (
                  <p className="text-red-700 mt-2">
                    ⚠️ Error de RLS: Necesitas una política que permita SELECT público en booking_flows
                  </p>
                )}
              </div>
            ) : (
              <div>
                <p className="text-green-700 mb-2">✅ Puede acceder a la tabla</p>
                <p className="text-sm text-gray-600 mb-2">
                  Flujos encontrados: {allFlows?.length || 0}
                </p>
                {allFlows && allFlows.length > 0 && (
                  <div className="mt-2">
                    <p className="text-sm font-semibold mb-1">Primeros flujos:</p>
                    <pre className="bg-gray-100 p-2 rounded text-xs overflow-auto max-h-40">
                      {JSON.stringify(allFlows.slice(0, 5), null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Test 2: Flujo específico */}
          {normalizedFlowId && (
            <div className="bg-white p-4 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-2">
                Test 2: Buscar flujo específico ({normalizedFlowId})
                {specificFlowError ? ' ❌' : specificFlow ? ' ✅' : ' ⚠️'}
              </h2>
              {specificFlowError ? (
                <div className="bg-red-50 p-3 rounded">
                  <p className="text-red-800 font-semibold">Error:</p>
                  <pre className="text-sm text-red-700 mt-1">
                    {JSON.stringify({
                      code: specificFlowError.code,
                      message: specificFlowError.message,
                      details: specificFlowError.details,
                      hint: specificFlowError.hint
                    }, null, 2)}
                  </pre>
                </div>
              ) : specificFlow ? (
                <div className="bg-green-50 p-3 rounded">
                  <p className="text-green-800 font-semibold">✅ Flujo encontrado:</p>
                  <pre className="text-sm text-green-700 mt-1">
                    {JSON.stringify(specificFlow, null, 2)}
                  </pre>
                </div>
              ) : (
                <div className="bg-yellow-50 p-3 rounded">
                  <p className="text-yellow-800">⚠️ Flujo no encontrado con ese ID</p>
                  {allFlows && allFlows.length > 0 && (
                    <div className="mt-2">
                      <p className="text-sm">¿Está en la lista de flujos disponibles?</p>
                      <p className="text-xs text-gray-600 mt-1">
                        {allFlows.some(f => f.id?.toLowerCase() === normalizedFlowId) 
                          ? '✅ Sí, pero la consulta .eq() no lo encuentra (problema de UUID)' 
                          : '❌ No está en la lista'}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Test 3: Acceso a tattoo_artists */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">
              Test 3: Acceso a tattoo_artists
              {artistsError ? ' ❌' : ' ✅'}
            </h2>
            {artistsError ? (
              <div className="bg-red-50 p-3 rounded">
                <p className="text-red-800 font-semibold">Error:</p>
                <pre className="text-sm text-red-700 mt-1">
                  {JSON.stringify({
                    code: artistsError.code,
                    message: artistsError.message,
                    details: artistsError.details,
                    hint: artistsError.hint
                  }, null, 2)}
                </pre>
                {artistsError.code === '42501' && (
                  <p className="text-red-700 mt-2">
                    ⚠️ Error de RLS: Necesitas una política que permita SELECT público en tattoo_artists
                  </p>
                )}
              </div>
            ) : (
              <div>
                <p className="text-green-700 mb-2">✅ Puede acceder a la tabla</p>
                <p className="text-sm text-gray-600 mb-2">
                  Artistas encontrados: {allArtists?.length || 0}
                </p>
                {allArtists && allArtists.length > 0 && (
                  <div className="mt-2">
                    <p className="text-sm font-semibold mb-1">Primeros artistas:</p>
                    <pre className="bg-gray-100 p-2 rounded text-xs overflow-auto max-h-40">
                      {JSON.stringify(allArtists.slice(0, 5), null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Test 4: Artista específico */}
          {normalizedArtistId && (
            <div className="bg-white p-4 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-2">
                Test 4: Buscar artista por user_id ({normalizedArtistId})
                {specificArtistError ? ' ❌' : specificArtist ? ' ✅' : ' ⚠️'}
              </h2>
              {specificArtistError ? (
                <div className="bg-red-50 p-3 rounded">
                  <p className="text-red-800 font-semibold">Error:</p>
                  <pre className="text-sm text-red-700 mt-1">
                    {JSON.stringify({
                      code: specificArtistError.code,
                      message: specificArtistError.message,
                      details: specificArtistError.details,
                      hint: specificArtistError.hint
                    }, null, 2)}
                  </pre>
                </div>
              ) : specificArtist ? (
                <div className="bg-green-50 p-3 rounded">
                  <p className="text-green-800 font-semibold">✅ Artista encontrado:</p>
                  <pre className="text-sm text-green-700 mt-1">
                    {JSON.stringify(specificArtist, null, 2)}
                  </pre>
                </div>
              ) : (
                <div className="bg-yellow-50 p-3 rounded">
                  <p className="text-yellow-800">⚠️ Artista no encontrado con ese user_id</p>
                  {allArtists && allArtists.length > 0 && (
                    <div className="mt-2">
                      <p className="text-sm">User IDs disponibles:</p>
                      <pre className="bg-gray-100 p-2 rounded text-xs overflow-auto max-h-40">
                        {JSON.stringify(
                          allArtists.map(a => ({ id: a.id, user_id: a.user_id, name: a.name })),
                          null,
                          2
                        )}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Test 5: loadBookingFlow */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-2">
              Test 5: loadBookingFlow()
              {flowConfig ? ' ✅' : ' ❌'}
            </h2>
            {flowConfig ? (
              <div className="bg-green-50 p-3 rounded">
                <p className="text-green-800 font-semibold">✅ Configuración cargada:</p>
                <pre className="text-sm text-green-700 mt-1">
                  {JSON.stringify(flowConfig, null, 2)}
                </pre>
              </div>
            ) : (
              <div className="bg-red-50 p-3 rounded">
                <p className="text-red-800">❌ No se pudo cargar la configuración del flujo</p>
                <p className="text-sm text-red-700 mt-2">
                  Esto es lo que causa el 404. Revisa los tests anteriores para identificar el problema.
                </p>
              </div>
            )}
          </div>

          {/* Resumen */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h2 className="text-lg font-semibold mb-2 text-blue-900">📋 Resumen</h2>
            <ul className="list-disc list-inside space-y-1 text-sm text-blue-800">
              <li>
                {flowsError 
                  ? '❌ No puede leer booking_flows (problema de RLS o tabla no existe)'
                  : '✅ Puede leer booking_flows'}
              </li>
              <li>
                {normalizedFlowId && (specificFlowError || !specificFlow)
                  ? '❌ No encuentra el flujo específico'
                  : normalizedFlowId && specificFlow
                  ? '✅ Encuentra el flujo específico'
                  : '⏭️ No se probó (falta flow_id)'}
              </li>
              <li>
                {artistsError
                  ? '❌ No puede leer tattoo_artists (problema de RLS o tabla no existe)'
                  : '✅ Puede leer tattoo_artists'}
              </li>
              <li>
                {normalizedArtistId && (specificArtistError || !specificArtist)
                  ? '❌ No encuentra el artista por user_id'
                  : normalizedArtistId && specificArtist
                  ? '✅ Encuentra el artista por user_id'
                  : '⏭️ No se probó (falta artist_id)'}
              </li>
              <li>
                {flowConfig
                  ? '✅ loadBookingFlow() funciona correctamente'
                  : '❌ loadBookingFlow() falla (esto causa el 404)'}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}


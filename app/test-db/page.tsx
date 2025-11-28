import { createClient } from '@/lib/supabase-server'

export default async function TestDBPage() {
  const supabase = await createClient()

  // Test 1: Conexión a Supabase
  let connectionStatus = '❌ Error'
  let connectionError = ''
  
  try {
    const { data, error } = await supabase.from('tattoo_artists').select('count')
    if (error) {
      connectionError = error.message
    } else {
      connectionStatus = '✅ Conectado'
    }
  } catch (e: any) {
    connectionError = e.message
  }

  // Test 2: Verificar si existe la tabla
  let tableExists = '❌ No existe'
  let tableError = ''
  
  try {
    const { data, error } = await supabase.from('tattoo_artists').select('id').limit(1)
    if (error) {
      tableError = error.message
    } else {
      tableExists = '✅ Existe'
    }
  } catch (e: any) {
    tableError = e.message
  }

  // Test 3: Buscar el tatuador específico
  let artistExists = '❌ No encontrado'
  let artistData = null
  let artistError = ''
  
  try {
    const { data, error } = await supabase
      .from('tattoo_artists')
      .select('id, name, email, commission_percentage')
      .eq('id', '13A2136D-3F2E-40D3-9FC9-9FE5A7200115')
      .single()
    
    if (error) {
      artistError = error.message
    } else if (data) {
      artistExists = '✅ Encontrado'
      artistData = data
    }
  } catch (e: any) {
    artistError = e.message
  }

  // Test 4: Listar TODOS los tatuadores
  let allArtists: any[] = []
  let allArtistsError = ''
  
  try {
    const { data, error } = await supabase
      .from('tattoo_artists')
      .select('id, name, email')
    
    if (error) {
      allArtistsError = error.message
    } else if (data) {
      allArtists = data
    }
  } catch (e: any) {
    allArtistsError = e.message
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          🔍 Diagnóstico de Base de Datos
        </h1>

        {/* Test 1: Conexión */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Test 1: Conexión a Supabase</h2>
          <p className="text-2xl mb-2">{connectionStatus}</p>
          {connectionError && (
            <div className="bg-red-50 border border-red-200 rounded p-3 mt-3">
              <p className="text-red-800 text-sm font-mono">{connectionError}</p>
            </div>
          )}
        </div>

        {/* Test 2: Tabla existe */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Test 2: Tabla tattoo_artists</h2>
          <p className="text-2xl mb-2">{tableExists}</p>
          {tableError && (
            <div className="bg-red-50 border border-red-200 rounded p-3 mt-3">
              <p className="text-red-800 text-sm font-mono">{tableError}</p>
            </div>
          )}
        </div>

        {/* Test 3: Tatuador específico */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">
            Test 3: Tatuador con ID: 13A2136D-3F2E-40D3-9FC9-9FE5A7200115
          </h2>
          <p className="text-2xl mb-2">{artistExists}</p>
          
          {artistData && (
            <div className="bg-green-50 border border-green-200 rounded p-4 mt-3">
              <p className="font-semibold text-green-900">Datos del tatuador:</p>
              <pre className="mt-2 text-sm font-mono text-green-800">
                {JSON.stringify(artistData, null, 2)}
              </pre>
            </div>
          )}
          
          {artistError && (
            <div className="bg-red-50 border border-red-200 rounded p-3 mt-3">
              <p className="text-red-800 text-sm font-mono">{artistError}</p>
            </div>
          )}
        </div>

        {/* Test 4: Todos los tatuadores */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Test 4: Todos los Tatuadores</h2>
          
          {allArtists.length > 0 ? (
            <div className="space-y-3">
              <p className="text-green-600 font-semibold">
                ✅ Encontrados: {allArtists.length} tatuador(es)
              </p>
              {allArtists.map((artist) => (
                <div key={artist.id} className="bg-gray-50 border border-gray-200 rounded p-3">
                  <p className="font-mono text-xs text-gray-500 mb-1">ID: {artist.id}</p>
                  <p className="font-semibold">{artist.name}</p>
                  <p className="text-sm text-gray-600">{artist.email}</p>
                  <a
                    href={`/reserva/${artist.id}`}
                    className="text-purple-600 hover:underline text-sm mt-2 inline-block"
                  >
                    → Ir a página de reserva
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
              <p className="text-yellow-800">
                ⚠️ No hay tatuadores en la base de datos
              </p>
            </div>
          )}
          
          {allArtistsError && (
            <div className="bg-red-50 border border-red-200 rounded p-3 mt-3">
              <p className="text-red-800 text-sm font-mono">{allArtistsError}</p>
            </div>
          )}
        </div>

        {/* Instrucciones */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-bold text-blue-900 mb-2">📋 Qué hacer según los resultados:</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>
              <strong>Si Test 1 falla:</strong> Problema con .env.local o credenciales de Supabase
            </li>
            <li>
              <strong>Si Test 2 falla:</strong> No ejecutaste supabase-setup.sql en Supabase
            </li>
            <li>
              <strong>Si Test 3 falla pero Test 4 muestra otros tatuadores:</strong> 
              Usa el ID de uno de los tatuadores que aparecen
            </li>
            <li>
              <strong>Si Test 4 no muestra tatuadores:</strong> 
              Ejecuta crear-tatuador-demo.sql en Supabase
            </li>
          </ul>
        </div>

        {/* Variables de entorno */}
        <div className="bg-gray-100 border border-gray-300 rounded-lg p-6 mt-6">
          <h3 className="font-bold text-gray-900 mb-2">🔑 Variables de Entorno:</h3>
          <div className="font-mono text-xs space-y-1 text-gray-700">
            <p>
              NEXT_PUBLIC_SUPABASE_URL: {' '}
              <span className={process.env.NEXT_PUBLIC_SUPABASE_URL ? 'text-green-600' : 'text-red-600'}>
                {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Configurada' : '❌ No configurada'}
              </span>
            </p>
            <p>
              NEXT_PUBLIC_SUPABASE_ANON_KEY: {' '}
              <span className={process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'text-green-600' : 'text-red-600'}>
                {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Configurada' : '❌ No configurada'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}


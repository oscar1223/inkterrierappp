import { createPublicClient } from '@/lib/supabase-server'

export const dynamic = 'force-dynamic'

export default async function TestFlowPage() {
  const supabase = await createPublicClient()
  
  const flowId = '3c588c36-6680-4aa9-aba9-953bdd691ed8'
  
  // Test 1: Intentar leer el flujo directamente
  console.log('🔍 Test 1: Consultando flujo directamente...')
  const { data: flow, error: flowError } = await supabase
    .from('booking_flows')
    .select('*')
    .eq('id', flowId)
    .maybeSingle()
  
  // Test 2: Listar todos los flujos
  console.log('🔍 Test 2: Listando todos los flujos...')
  const { data: allFlows, error: allFlowsError } = await supabase
    .from('booking_flows')
    .select('id, appointment_type, artist_id, duration_minutes, requires_consent')
    .limit(20)
  
  // Test 3: Verificar permisos RLS
  console.log('🔍 Test 3: Verificando acceso a la tabla...')
  const { count: countData, error: countError } = await supabase
    .from('booking_flows')
    .select('id', { count: 'exact', head: true })
  
  return (
    <main className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Diagnóstico de Booking Flows</h1>
        
        <div className="space-y-6">
          {/* Test 1: Flujo específico */}
          <div className="border rounded-lg p-4">
            <h2 className="font-semibold mb-2">Test 1: Consultar flujo específico</h2>
            <p className="text-sm text-gray-600 mb-2">Flow ID: {flowId}</p>
            {flowError ? (
              <div className="bg-red-50 border border-red-200 rounded p-3">
                <p className="text-red-800 font-semibold">Error:</p>
                <pre className="text-xs text-red-600 mt-1 overflow-auto">
                  {JSON.stringify({
                    code: flowError.code,
                    message: flowError.message,
                    details: flowError.details,
                    hint: flowError.hint
                  }, null, 2)}
                </pre>
              </div>
            ) : flow ? (
              <div className="bg-green-50 border border-green-200 rounded p-3">
                <p className="text-green-800 font-semibold">✅ Flujo encontrado:</p>
                <pre className="text-xs text-green-600 mt-1 overflow-auto">
                  {JSON.stringify(flow, null, 2)}
                </pre>
              </div>
            ) : (
              <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                <p className="text-yellow-800">⚠️ Flujo no encontrado (sin error)</p>
              </div>
            )}
          </div>
          
          {/* Test 2: Todos los flujos */}
          <div className="border rounded-lg p-4">
            <h2 className="font-semibold mb-2">Test 2: Listar todos los flujos</h2>
            {allFlowsError ? (
              <div className="bg-red-50 border border-red-200 rounded p-3">
                <p className="text-red-800 font-semibold">Error:</p>
                <pre className="text-xs text-red-600 mt-1 overflow-auto">
                  {JSON.stringify({
                    code: allFlowsError.code,
                    message: allFlowsError.message,
                    details: allFlowsError.details,
                    hint: allFlowsError.hint
                  }, null, 2)}
                </pre>
                <p className="text-red-700 text-sm mt-2">
                  💡 Este error sugiere un problema de RLS (Row Level Security)
                </p>
              </div>
            ) : allFlows && allFlows.length > 0 ? (
              <div className="bg-green-50 border border-green-200 rounded p-3">
                <p className="text-green-800 font-semibold">
                  ✅ Se encontraron {allFlows.length} flujos:
                </p>
                <div className="mt-2 space-y-2">
                  {allFlows.map((f: any) => (
                    <div key={f.id} className="bg-white rounded p-2 text-xs">
                      <p><strong>ID:</strong> {f.id}</p>
                      <p><strong>ID (lowercase):</strong> {f.id?.toLowerCase()}</p>
                      <p><strong>Tipo:</strong> {f.appointment_type}</p>
                      <p><strong>Artista:</strong> {f.artist_id}</p>
                      <p><strong>Duración:</strong> {f.duration_minutes} min</p>
                      <p><strong>Requiere consentimiento:</strong> {f.requires_consent ? 'Sí' : 'No'}</p>
                      {f.id?.toLowerCase() === flowId.toLowerCase() && (
                        <p className="text-green-600 font-bold mt-1">✅ Este es el flujo que buscamos!</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                <p className="text-yellow-800">⚠️ No se encontraron flujos (tabla vacía o RLS muy restrictivo)</p>
              </div>
            )}
          </div>
          
          {/* Test 3: Conteo */}
          <div className="border rounded-lg p-4">
            <h2 className="font-semibold mb-2">Test 3: Verificar acceso a la tabla</h2>
            {countError ? (
              <div className="bg-red-50 border border-red-200 rounded p-3">
                <p className="text-red-800 font-semibold">Error al contar:</p>
                <pre className="text-xs text-red-600 mt-1 overflow-auto">
                  {JSON.stringify({
                    code: countError.code,
                    message: countError.message
                  }, null, 2)}
                </pre>
              </div>
            ) : (
              <div className="bg-green-50 border border-green-200 rounded p-3">
                <p className="text-green-800">
                  ✅ Puede acceder a la tabla. Total de flujos: {countData || 'N/A'}
                </p>
              </div>
            )}
          </div>
          
          {/* Recomendaciones */}
          <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
            <h2 className="font-semibold mb-2 text-blue-900">Recomendaciones</h2>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Si ves errores de permisos, necesitas crear una política RLS que permita lectura pública</li>
              <li>Si no ves el flujo en la lista pero existe en Supabase, verifica que el ID coincida exactamente</li>
              <li>Si ves el flujo en la lista pero no con la consulta directa, puede ser un problema de comparación de UUIDs</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}


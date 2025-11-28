export default function BookTestPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Test de Ruta /book</h1>
      <p className="text-gray-600">Si ves esto, la ruta /book funciona correctamente.</p>
      <div className="mt-4 space-y-2">
        <p className="font-semibold">Prueba estas URLs:</p>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
          <li>
            <a href="/book?flow_id=616d87ae-8d3f-4abb-b232-e95cea576e13&artist_id=13a2136d-3f2e-40d3-9fc9-9fe5a7200115" className="text-blue-600 hover:underline">
              /book?flow_id=...&artist_id=...
            </a>
          </li>
          <li>
            <a href="/book?artist_id=13a2136d-3f2e-40d3-9fc9-9fe5a7200115" className="text-blue-600 hover:underline">
              /book?artist_id=... (flujo legacy)
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}


'use client'

import { useState } from 'react'

type SignedConsent = {
  id: string
  booking_id: string
  client_name: string
  client_email: string
  signed_at: string
  bookings?: {
    service_type: string
    booking_date: string
  }
}

type ConsentHistoryProps = {
  consents: SignedConsent[]
}

export default function ConsentHistory({ consents }: ConsentHistoryProps) {
  const [showSignature, setShowSignature] = useState<string | null>(null)

  if (consents.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Consentimientos Firmados
        </h3>
        <div className="text-center py-8">
          <svg
            className="w-12 h-12 text-gray-400 mx-auto mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <p className="text-gray-500">
            Aún no hay consentimientos firmados
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Los consentimientos aparecerán aquí cuando tus clientes los firmen
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Consentimientos Firmados
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Historial de consentimientos firmados por tus clientes
        </p>
      </div>

      <div className="divide-y divide-gray-200">
        {consents.map((consent) => (
          <div key={consent.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="font-medium text-gray-900">
                    {consent.client_name}
                  </h4>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    <svg
                      className="w-3 h-3 mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Firmado
                  </span>
                </div>

                <div className="text-sm text-gray-600 space-y-1">
                  <p>
                    <span className="font-medium">Email:</span> {consent.client_email}
                  </p>
                  {consent.bookings && (
                    <>
                      <p>
                        <span className="font-medium">Servicio:</span>{' '}
                        {consent.bookings.service_type}
                      </p>
                      <p>
                        <span className="font-medium">Fecha de cita:</span>{' '}
                        {new Date(consent.bookings.booking_date).toLocaleDateString('es-MX', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </>
                  )}
                  <p>
                    <span className="font-medium">Firmado el:</span>{' '}
                    {new Date(consent.signed_at).toLocaleDateString('es-MX', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowSignature(showSignature === consent.id ? null : consent.id)}
                className="ml-4 text-sm text-purple-600 hover:text-purple-800 font-medium"
              >
                {showSignature === consent.id ? 'Ocultar' : 'Ver detalles'}
              </button>
            </div>

            {showSignature === consent.id && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-2">
                    Este consentimiento fue firmado digitalmente y está almacenado de forma segura.
                  </p>
                  <div className="flex gap-2">
                    <a
                      href={`/consent?booking_id=${consent.booking_id}&artist_id=${consent.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-purple-600 hover:text-purple-800 font-medium"
                    >
                      Ver consentimiento completo →
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

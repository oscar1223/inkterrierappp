'use client'

import { useState } from 'react'
import { initiateDepositPayment } from '@/app/actions/deposit-actions'

type DepositPageFormProps = {
  bookingId: string
  depositAmount: number
  serviceType: string
  clientName: string
}

export default function DepositPageForm({
  bookingId,
  depositAmount,
  serviceType,
  clientName,
}: DepositPageFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePayment = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await initiateDepositPayment(bookingId)

      if (response.error) {
        setError(response.error)
        setLoading(false)
        return
      }

      if (response.checkoutUrl) {
        // Redirigir a Stripe Checkout
        window.location.href = response.checkoutUrl
      } else {
        setError('No se pudo obtener la URL de pago')
        setLoading(false)
      }
    } catch (err: any) {
      setError(err.message || 'Error al iniciar el pago')
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 rounded p-4">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-sm text-red-800">{error}</p>
          </div>
        </div>
      )}

      {/* Información de pago */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-medium text-gray-700">Monto a pagar:</span>
          <span className="text-3xl font-bold text-gray-900">
            ${depositAmount.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN
          </span>
        </div>
        
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-start gap-3 mb-4">
            <svg
              className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div className="text-sm text-gray-600">
              <p className="font-medium text-gray-900 mb-1">Información importante:</p>
              <ul className="space-y-1 list-disc list-inside ml-2">
                <li>La fianza se descontará del precio total del servicio</li>
                <li>El pago es seguro y se procesa a través de Stripe</li>
                <li>Recibirás un recibo por email después del pago</li>
                <li>La fianza es no reembolsable si cancelas con menos de 48 horas de anticipación</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Botón de pago */}
      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Procesando...
          </span>
        ) : (
          'Proceder al Pago'
        )}
      </button>

      {/* Información de seguridad */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <svg
            className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
          <div className="text-xs text-gray-600">
            <p className="font-medium text-gray-900 mb-1">Pago Seguro</p>
            <p>
              Tus datos de pago están protegidos y encriptados. Utilizamos Stripe, una plataforma de pago segura y certificada.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}


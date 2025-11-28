import { createClient } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import DepositPageForm from '@/components/DepositPageForm'

type PageProps = {
  searchParams: Promise<{
    booking_id?: string
    artist_id?: string
  }>
}

export default async function DepositPage({ searchParams }: PageProps) {
  const params = await searchParams
  const { booking_id, artist_id } = params

  // Validar parámetros requeridos
  if (!booking_id || !artist_id) {
    console.error('❌ DepositPage: Faltan parámetros booking_id o artist_id')
    notFound()
  }

  const supabase = await createClient()

  // Normalizar UUIDs
  const normalizedBookingId = booking_id.toLowerCase().trim()
  const normalizedArtistId = artist_id.toLowerCase().trim()

  // Obtener información de la reserva con el flujo asociado
  const { data: booking, error: bookingError } = await supabase
    .from('bookings')
    .select(`
      *,
      tattoo_artists (
        id,
        name,
        email
      ),
      booking_flows (
        duration_minutes
      )
    `)
    .eq('id', normalizedBookingId)
    .eq('artist_id', normalizedArtistId)
    .single()

  if (bookingError || !booking) {
    console.error('❌ DepositPage: Error obteniendo reserva:', bookingError)
    notFound()
  }

  // Verificar si el pago ya fue realizado
  if (booking.fianza_pagada && booking.payment_status === 'paid') {
    return (
      <main className="min-h-screen bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Pago Ya Realizado
            </h1>
            <p className="text-gray-600 mb-4">
              La fianza para esta reserva ya fue pagada anteriormente.
            </p>
            <p className="text-sm text-gray-500 mb-2">
              Reserva: {booking.service_type} • {new Date(booking.booking_date).toLocaleDateString('es-MX', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
            {booking.stripe_payment_intent_id && (
              <p className="text-xs text-gray-400 mt-2">
                ID de pago: {booking.stripe_payment_intent_id.substring(0, 20)}...
              </p>
            )}
          </div>
        </div>
      </main>
    )
  }

  // Determinar el monto de fianza a usar
  // Si el artista compartió este enlace, significa que quiere que se pague
  // Si fianza_monto es 0, usar monto por defecto para permitir pagos posteriores
  let depositAmount = parseFloat(booking.fianza_monto?.toString() || '0')
  const defaultFianza = 500 // $500 MXN por defecto
  
  // Si el monto es 0, usar el monto por defecto (permite que el artista solicite pago después)
  if (depositAmount <= 0) {
    depositAmount = defaultFianza
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">
            Pago de Fianza
          </h1>
          <p className="text-sm sm:text-base text-gray-500">
            Reserva con {booking.tattoo_artists?.name || 'el artista'}
          </p>
        </div>

        {/* Información de la reserva */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h2 className="font-semibold text-gray-900 mb-3">Detalles de tu Reserva</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Tipo de servicio:</span>
              <span className="font-medium text-gray-900">{booking.service_type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Fecha y hora:</span>
              <span className="font-medium text-gray-900">
                {new Date(booking.booking_date).toLocaleDateString('es-MX', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duración:</span>
              <span className="font-medium text-gray-900">
                {booking.duration_minutes} minutos
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Cliente:</span>
              <span className="font-medium text-gray-900">{booking.client_name}</span>
            </div>
          </div>
        </div>

        {/* Formulario de pago */}
        <DepositPageForm 
          bookingId={normalizedBookingId}
          depositAmount={depositAmount}
          serviceType={booking.service_type || 'Servicio'}
          clientName={booking.client_name}
        />
      </div>
    </main>
  )
}


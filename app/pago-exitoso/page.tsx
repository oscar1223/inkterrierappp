import Link from 'next/link'

// Forzar renderizado dinámico para evitar problemas con searchParams
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

type PageProps = {
  searchParams: Promise<{
    booking_id?: string
    no_payment?: string
  }>
}

export default async function PaymentSuccessPage({ searchParams }: PageProps) {
  const params = await searchParams
  const bookingId = params.booking_id
  const noPayment = params.no_payment === 'true'

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Success Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header with Success Icon */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4">
              <svg
                className="w-12 h-12 text-green-600"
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
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {noPayment ? '¡Reserva Confirmada!' : '¡Pago Exitoso!'}
            </h1>
            <p className="text-green-100 text-lg">
              {noPayment ? 'Tu reserva ha sido confirmada' : 'Tu fianza ha sido procesada correctamente'}
            </p>
          </div>

          {/* Body Content */}
          <div className="p-8 md:p-12">
            <div className="space-y-6">
          {/* Success Message */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-green-900 mb-3">
              Confirmación de Reserva
            </h2>
            <p className="text-green-800 leading-relaxed">
              {noPayment 
                ? 'Tu reserva ha sido confirmada exitosamente sin requerir pago. Hemos enviado un email de confirmación con todos los detalles a tu correo electrónico.'
                : 'Tu reserva ha sido confirmada exitosamente. Hemos enviado un email de confirmación con todos los detalles a tu correo electrónico.'}
            </p>
          </div>

              {/* What's Next */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900">¿Qué sigue ahora?</h3>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 font-bold text-sm">1</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Revisa tu email</p>
                      <p className="text-gray-600 text-sm">
                        {noPayment
                          ? 'Te enviamos un email con todos los detalles de tu reserva.'
                          : 'Te enviamos un email con todos los detalles de tu reserva y un recibo de pago.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 font-bold text-sm">2</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Confirmación del tatuador</p>
                      <p className="text-gray-600 text-sm">
                        El tatuador se pondrá en contacto contigo para confirmar los detalles
                        finales de tu cita.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 font-bold text-sm">3</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Prepárate para tu cita</p>
                      <p className="text-gray-600 text-sm">
                        Llega 10 minutos antes de tu cita.
                        {!noPayment && ' Tu fianza será descontada del precio total del servicio.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Important Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5"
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
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-1">
                      Información Importante
                    </h4>
                    <ul className="text-blue-800 text-sm space-y-1 list-disc list-inside">
                      <li>Guarda tu email de confirmación como comprobante</li>
                      {!noPayment && <li>La fianza es no reembolsable 48 horas antes de la cita</li>}
                      <li>Si necesitas cancelar, contacta al tatuador lo antes posible</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Contact Support */}
              <div className="border-t pt-6">
                <p className="text-gray-600 text-sm text-center mb-4">
                  ¿Tienes alguna pregunta o necesitas ayuda?
                </p>
                <div className="flex justify-center gap-4">
                  <a
                    href="mailto:soporte@inkterrier.com"
                    className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium text-sm transition-colors"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Contactar Soporte
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Link
                  href="/"
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg text-center transition-all transform hover:scale-[1.02]"
                >
                  Volver al Inicio
                </Link>
                <a
                  href="mailto:soporte@inkterrier.com"
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-lg text-center transition-colors"
                >
                  Contactar Tatuador
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            Número de referencia: Revisa tu email para los detalles completos
          </p>
        </div>
      </div>
    </main>
  )
}

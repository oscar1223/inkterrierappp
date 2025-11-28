import Link from 'next/link'

// Forzar renderizado dinámico
export const dynamic = 'force-dynamic'

export default function PaymentCancelledPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Cancelled Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-600 p-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4">
              <svg
                className="w-12 h-12 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Pago Cancelado
            </h1>
            <p className="text-orange-100 text-lg">
              No se completó el proceso de pago
            </p>
          </div>

          {/* Body Content */}
          <div className="p-8 md:p-12">
            <div className="space-y-6">
              {/* Info Message */}
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                <h2 className="text-xl font-bold text-orange-900 mb-3">
                  ¿Qué pasó?
                </h2>
                <p className="text-orange-800 leading-relaxed">
                  El proceso de pago fue cancelado y no se realizó ningún cargo. Tu reserva no
                  ha sido confirmada.
                </p>
              </div>

              {/* Reasons */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900">
                  Posibles razones para la cancelación:
                </h3>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-orange-400 rounded-full mt-2"></div>
                    <p className="text-gray-600">
                      Cancelaste el pago manualmente en la página de Stripe
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-orange-400 rounded-full mt-2"></div>
                    <p className="text-gray-600">
                      Hubo un problema con tu método de pago
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-orange-400 rounded-full mt-2"></div>
                    <p className="text-gray-600">
                      Cerraste la ventana del navegador antes de completar el pago
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-orange-400 rounded-full mt-2"></div>
                    <p className="text-gray-600">
                      La sesión de pago expiró (después de 30 minutos)
                    </p>
                  </div>
                </div>
              </div>

              {/* What Now */}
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
                    <h4 className="font-semibold text-blue-900 mb-2">
                      ¿Qué puedo hacer ahora?
                    </h4>
                    <ul className="text-blue-800 text-sm space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>
                          Puedes intentar realizar la reserva nuevamente haciendo clic en el
                          botón de abajo
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>
                          Verifica que tu tarjeta tenga fondos suficientes y esté habilitada
                          para pagos en línea
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>
                          Si el problema persiste, contacta a tu banco o prueba con otro
                          método de pago
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* No Charges Info */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-600"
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
                  <p className="text-green-800 font-medium text-sm">
                    No se realizó ningún cargo a tu tarjeta
                  </p>
                </div>
              </div>

              {/* Contact Support */}
              <div className="border-t pt-6">
                <p className="text-gray-600 text-sm text-center mb-4">
                  ¿Necesitas ayuda o tienes preguntas?
                </p>
                <div className="flex justify-center">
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
                <button
                  onClick={() => window.history.back()}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg text-center transition-all transform hover:scale-[1.02]"
                >
                  Intentar Nuevamente
                </button>
                <Link
                  href="/"
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-lg text-center transition-colors"
                >
                  Volver al Inicio
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            Todos nuestros pagos son procesados de forma segura a través de Stripe
          </p>
        </div>
      </div>
    </main>
  )
}

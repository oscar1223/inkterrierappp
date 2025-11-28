'use client'

import { useState } from 'react'
import { useFormState, useFormStatus } from 'react-dom'
import { initiateBooking } from '@/app/actions/booking-actions'
import AvailabilityCalendar from './AvailabilityCalendar'
import { DayAvailability, formatDateSpanish } from '@/lib/availability'

type BookingFormProps = {
  artistId: string
  artistName: string
  availability: DayAvailability[]
  defaultFianza: number
}

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
    >
      {pending ? (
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
        'Continuar con el pago'
      )}
    </button>
  )
}

export default function BookingForm({
  artistId,
  artistName,
  availability,
  defaultFianza,
}: BookingFormProps) {
  const [state, formAction] = useFormState(initiateBooking, { success: false })
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [selectedTime, setSelectedTime] = useState<string>('')

  const handleSelectSlot = (date: string, time: string) => {
    setSelectedDate(date)
    setSelectedTime(time)
    // Scroll suave al formulario cuando se selecciona una hora (solo en móvil)
    if (window.innerWidth < 768) {
      setTimeout(() => {
        const formElement = document.getElementById('booking-form')
        if (formElement) {
          formElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 200)
    }
  }

  // Redirigir a Stripe Checkout cuando recibamos la URL
  if (state?.checkoutUrl) {
    window.location.href = state.checkoutUrl
  }

  const isFormValid = selectedDate && selectedTime

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Error Message */}
      {state?.error && (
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
            <p className="text-sm text-red-800">{state.error}</p>
          </div>
        </div>
      )}

      {/* Calendar */}
      <AvailabilityCalendar
        availability={availability}
        onSelectSlot={handleSelectSlot}
        selectedDate={selectedDate}
        selectedTime={selectedTime}
      />

      {/* Form - Solo mostrar si hay fecha y hora seleccionada */}
      {isFormValid && (
        <div id="booking-form" className="border-t border-gray-200 pt-8">
          {/* Resumen de la cita seleccionada */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">Cita seleccionada</p>
                <p className="text-base font-semibold text-gray-900">
                  {formatDateSpanish(new Date(selectedDate))} a las {selectedTime}
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedDate('')
                  setSelectedTime('')
                }}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Cambiar
              </button>
            </div>
          </div>

          {/* Formulario */}
          <form action={formAction} className="space-y-5">
            {/* Hidden Fields */}
            <input type="hidden" name="artist_id" value={artistId} />
            <input type="hidden" name="booking_date" value={selectedDate} />
            <input type="hidden" name="booking_time" value={selectedTime} />
            <input type="hidden" name="fianza_monto" value={defaultFianza} />

            <h3 className="text-lg font-semibold text-gray-900 mb-5">Información de contacto</h3>

            {/* Nombre */}
            <div>
              <label htmlFor="client_name" className="block text-sm font-medium text-gray-700 mb-1.5">
                Nombre completo *
              </label>
              <input
                type="text"
                id="client_name"
                name="client_name"
                required
                autoComplete="name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
                placeholder="Juan Pérez"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="client_email" className="block text-sm font-medium text-gray-700 mb-1.5">
                Email *
              </label>
              <input
                type="email"
                id="client_email"
                name="client_email"
                required
                autoComplete="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
                placeholder="tu@email.com"
              />
            </div>

            {/* Teléfono */}
            <div>
              <label htmlFor="client_phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                Teléfono <span className="text-gray-400 font-normal">(opcional)</span>
              </label>
              <input
                type="tel"
                id="client_phone"
                name="client_phone"
                autoComplete="tel"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
                placeholder="+52 55 1234 5678"
              />
            </div>

            {/* Tipo de Servicio */}
            <div>
              <label htmlFor="service_type" className="block text-sm font-medium text-gray-700 mb-1.5">
                Tipo de servicio
              </label>
              <select
                id="service_type"
                name="service_type"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base bg-white appearance-none"
              >
                <option value="Tatuaje">Tatuaje</option>
                <option value="Retoque">Retoque</option>
                <option value="Cover Up">Cover Up</option>
                <option value="Consulta">Consulta</option>
              </select>
            </div>

            {/* Payment Info - Minimalista */}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600">Fianza requerida</span>
                <span className="text-lg font-semibold text-gray-900">
                  ${defaultFianza.toLocaleString('es-MX')} MXN
                </span>
              </div>
              <p className="text-xs text-gray-500">
                La fianza se descontará del precio total. Serás redirigido a Stripe para completar el pago de forma segura.
              </p>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <SubmitButton />
            </div>

            {/* Terms - Minimalista */}
            <p className="text-xs text-gray-400 text-center pt-2">
              Al continuar, aceptas nuestros{' '}
              <a href="/terminos" className="text-gray-600 hover:text-gray-900 underline">
                términos y condiciones
              </a>
            </p>
          </form>
        </div>
      )}

      {/* Mensaje cuando no hay selección */}
      {!isFormValid && (
        <div className="text-center py-8 text-gray-400">
          <p className="text-sm">Selecciona una fecha y hora para continuar</p>
        </div>
      )}
    </div>
  )
}

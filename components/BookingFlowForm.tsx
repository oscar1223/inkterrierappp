'use client'

import { useState } from 'react'
import { useFormState, useFormStatus } from 'react-dom'
import { initiateBookingFlow } from '@/app/actions/booking-actions'
import MonthCalendar from './MonthCalendar'
import TimeSelector from './TimeSelector'
import ConsentForm from './ConsentForm'
import { DayAvailability, formatDateSpanish } from '@/lib/availability'
import { BookingFlowConfig } from '@/lib/booking-flow'
import { formatDuration } from '@/lib/booking-utils'

type BookingFlowFormProps = {
  flowConfig: BookingFlowConfig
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
        'Confirmar reserva'
      )}
    </button>
  )
}

export default function BookingFlowForm({
  flowConfig,
  artistId,
  artistName,
  availability,
  defaultFianza,
}: BookingFlowFormProps) {
  const [state, formAction] = useFormState(initiateBookingFlow, { success: false })
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [consented, setConsented] = useState(!flowConfig.requiresConsent) // Si no requiere consentimiento, ya está consentido

  const handleSelectDate = (date: string) => {
    setSelectedDate(date)
    setSelectedTime('') // Resetear la hora cuando se cambia de día
    // Scroll suave al selector de hora (solo en móvil)
    if (window.innerWidth < 768) {
      setTimeout(() => {
        const timeSelector = document.getElementById('time-selector')
        if (timeSelector) {
          timeSelector.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 200)
    }
  }

  const handleSelectTime = (time: string) => {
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

  // Obtener los slots disponibles para el día seleccionado
  const selectedDayAvailability = selectedDate
    ? availability.find(day => day.date === selectedDate)
    : null

  // Redirigir a Stripe Checkout cuando recibamos la URL
  if (state?.checkoutUrl) {
    window.location.href = state.checkoutUrl
  }

  const isFormValid = selectedDate && selectedTime && consented

  // Determinar qué pasos mostrar
  const showConsent = flowConfig.requiresConsent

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

      {/* Paso 1: Calendario Mensual */}
      {!selectedDate && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Selecciona un día</h2>
          <MonthCalendar
            availability={availability}
            onSelectDate={handleSelectDate}
            selectedDate={selectedDate}
          />
        </div>
      )}

      {/* Paso 2: Selector de Hora */}
      {selectedDate && !selectedTime && selectedDayAvailability && (
        <div id="time-selector" className="border-t border-gray-200 pt-8">
          <div className="mb-4">
            <button
              onClick={() => {
                setSelectedDate('')
                setSelectedTime('')
              }}
              className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Cambiar día
            </button>
          </div>
          <TimeSelector
            availableSlots={selectedDayAvailability.slots}
            selectedTime={selectedTime}
            onSelectTime={handleSelectTime}
            selectedDate={selectedDate}
          />
        </div>
      )}

      {/* Paso 3: Formulario - Solo mostrar si hay fecha y hora seleccionada */}
      {selectedDate && selectedTime && (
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
                  {(() => {
                    // Crear fecha usando componentes explícitos para evitar problemas de zona horaria
                    const [year, month, day] = selectedDate.split('-').map(Number)
                    const date = new Date(year, month - 1, day)
                    return formatDateSpanish(date)
                  })()} a las {selectedTime}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Tipo: {flowConfig.appointmentType} • Duración: {formatDuration(flowConfig.durationMinutes)}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setSelectedTime('')
                  }}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Cambiar hora
                </button>
                <button
                  onClick={() => {
                    setSelectedDate('')
                    setSelectedTime('')
                  }}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Cambiar día
                </button>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <form action={formAction} className="space-y-5">
            {/* Hidden Fields */}
            <input type="hidden" name="artist_id" value={artistId} />
            <input type="hidden" name="booking_date" value={selectedDate} />
            <input type="hidden" name="booking_time" value={selectedTime} />
            <input type="hidden" name="service_type" value={flowConfig.appointmentType} />
            <input type="hidden" name="duration_minutes" value={flowConfig.durationMinutes} />
            <input type="hidden" name="flow_id" value={flowConfig.flowId || ''} />
            <input type="hidden" name="requires_consent" value={flowConfig.requiresConsent ? 'true' : 'false'} />
            <input type="hidden" name="fianza_monto" value="0" />
            <input type="hidden" name="consented" value={consented ? 'true' : 'false'} />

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

            {/* Información sobre el pago */}
            <div className="pt-4 border-t border-gray-200">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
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
                  <div>
                    <p className="text-sm font-medium text-blue-900">
                      Reserva confirmada
                    </p>
                    <p className="text-xs text-blue-700 mt-1">
                      Tu reserva será confirmada inmediatamente. Si se requiere pago de fianza, el artista te proporcionará un enlace de pago.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Consent Form - Solo si requiere consentimiento */}
            {showConsent && (
              <ConsentForm onConsentChange={setConsented} />
            )}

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

    </div>
  )
}


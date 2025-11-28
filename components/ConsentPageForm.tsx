'use client'

import { useState } from 'react'
import { useFormState, useFormStatus } from 'react-dom'
import { submitConsent } from '@/app/actions/consent-actions'

type ConsentPageFormProps = {
  bookingId: string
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
        'Firmar Consentimiento'
      )}
    </button>
  )
}

export default function ConsentPageForm({ bookingId }: ConsentPageFormProps) {
  const [state, formAction] = useFormState(submitConsent, { success: false })
  const [readTerms, setReadTerms] = useState(false)
  const [consented, setConsented] = useState(false)

  // Si el consentimiento fue enviado exitosamente
  if (state?.success) {
    return (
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          ¡Consentimiento Firmado Exitosamente!
        </h2>
        <p className="text-gray-600 mb-6">
          Tu consentimiento ha sido registrado correctamente. Recibirás un email de confirmación.
        </p>
        <a
          href="/"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Volver al Inicio
        </a>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="booking_id" value={bookingId} />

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

      {/* Términos y condiciones */}
      <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-4">Términos y Condiciones</h3>
        <div className="text-sm text-gray-700 space-y-3 max-h-96 overflow-y-auto">
          <p>
            Al firmar este consentimiento, acepto los siguientes términos y condiciones relacionados con mi sesión de tatuaje:
          </p>
          
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900">1. Naturaleza Permanente del Tatuaje</h4>
            <p>
              Entiendo y acepto que los tatuajes son permanentes y que su eliminación requiere procedimientos costosos y dolorosos que pueden dejar cicatrices.
            </p>

            <h4 className="font-medium text-gray-900">2. Cuidado Post-Tatuaje</h4>
            <p>
              Me comprometo a seguir todas las instrucciones de cuidado post-tatuaje proporcionadas por el artista, incluyendo pero no limitado a:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Mantener el área limpia y seca según las indicaciones</li>
              <li>Aplicar cremas o ungüentos recomendados</li>
              <li>Evitar exposición al sol, agua de piscina o mar durante el período de curación</li>
              <li>No rascar ni arrancar costras</li>
            </ul>

            <h4 className="font-medium text-gray-900">3. Riesgos y Complicaciones</h4>
            <p>
              Entiendo que los tatuajes pueden tener riesgos incluyendo pero no limitados a: infecciones, reacciones alérgicas, cicatrices, y cambios en la apariencia del tatuaje con el tiempo.
            </p>

            <h4 className="font-medium text-gray-900">4. Cancelaciones y Reembolsos</h4>
            <p>
              Comprendo que la fianza es no reembolsable si cancelo con menos de 48 horas de anticipación. En caso de cancelación por parte del artista, se me reembolsará la fianza completa.
            </p>

            <h4 className="font-medium text-gray-900">5. Fotografías y Portafolio</h4>
            <p>
              Autorizo al artista a tomar fotografías de mi tatuaje para su portafolio profesional y uso promocional, siempre respetando mi privacidad.
            </p>

            <h4 className="font-medium text-gray-900">6. Capacidad Legal</h4>
            <p>
              Confirmo que soy mayor de edad (18 años o más) y tengo capacidad legal para realizar esta reserva y firmar este consentimiento.
            </p>

            <h4 className="font-medium text-gray-900">7. Información Veraz</h4>
            <p>
              Declaro que toda la información proporcionada es veraz y completa, especialmente en relación a condiciones médicas, alergias o medicamentos que puedan afectar el proceso de tatuado.
            </p>
          </div>
        </div>
      </div>

      {/* Checkbox de lectura */}
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={readTerms}
          onChange={(e) => setReadTerms(e.target.checked)}
          className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
        <span className="text-sm text-gray-700">
          He leído y comprendo completamente los términos y condiciones anteriores
        </span>
      </label>

      {/* Checkbox de consentimiento */}
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={consented}
          onChange={(e) => setConsented(e.target.checked)}
          disabled={!readTerms}
          required
          className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <span className={`text-sm ${readTerms ? 'text-gray-700' : 'text-gray-400'}`}>
          Acepto los términos y condiciones y doy mi consentimiento informado para proceder con la sesión de tatuaje *
        </span>
      </label>

      {!readTerms && consented && (
        <p className="text-xs text-red-600">
          Por favor lee los términos y condiciones antes de aceptar
        </p>
      )}

      {/* Submit Button */}
      <div className="pt-4">
        <SubmitButton />
      </div>

      {/* Información adicional */}
      <p className="text-xs text-gray-400 text-center pt-2">
        Al firmar este consentimiento, confirmas que has leído y comprendido todos los términos.
        Si tienes alguna pregunta, contacta al artista antes de firmar.
      </p>
    </form>
  )
}


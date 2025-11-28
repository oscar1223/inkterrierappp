'use client'

import { useState } from 'react'

type ConsentFormProps = {
  onConsentChange: (consented: boolean) => void
}

export default function ConsentForm({ onConsentChange }: ConsentFormProps) {
  const [consented, setConsented] = useState(false)
  const [readTerms, setReadTerms] = useState(false)

  const handleConsentChange = (value: boolean) => {
    setConsented(value)
    onConsentChange(value)
  }

  return (
    <div className="border-t border-gray-200 pt-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Formulario de Consentimiento</h3>

      <div className="space-y-4">
        {/* Términos y condiciones */}
        <div className="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
          <h4 className="font-medium text-gray-900 mb-2">Términos y Condiciones</h4>
          <div className="text-sm text-gray-600 space-y-2">
            <p>
              Al proceder con esta reserva, acepto los siguientes términos y condiciones:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Entiendo que los tatuajes son permanentes y requieren cuidados especiales</li>
              <li>Me comprometo a seguir las instrucciones de cuidado post-tatuaje</li>
              <li>Comprendo que la fianza es no reembolsable si cancelo con menos de 48 horas de anticipación</li>
              <li>Autorizo al artista a tomar fotografías de mi tatuaje para su portafolio</li>
              <li>Confirmo que soy mayor de edad y tengo capacidad legal para realizar esta reserva</li>
            </ul>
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
            He leído y comprendo los términos y condiciones
          </span>
        </label>

        {/* Checkbox de consentimiento */}
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={consented}
            onChange={(e) => handleConsentChange(e.target.checked)}
            disabled={!readTerms}
            className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            required
          />
          <span className={`text-sm ${readTerms ? 'text-gray-700' : 'text-gray-400'}`}>
            Acepto los términos y condiciones y doy mi consentimiento para proceder con la reserva *
          </span>
        </label>

        {!readTerms && consented && (
          <p className="text-xs text-red-600">
            Por favor lee los términos y condiciones antes de aceptar
          </p>
        )}
      </div>
    </div>
  )
}


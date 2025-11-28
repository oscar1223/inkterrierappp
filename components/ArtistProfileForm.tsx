'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { updateArtistProfile } from '@/app/actions/profile-actions'
import { useEffect, useRef } from 'react'

type ArtistProfile = {
  id: string
  name: string
  commission_percentage: number
  user_id: string
}

type ArtistProfileFormProps = {
  profile: ArtistProfile | null
  userEmail: string
}

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02]"
    >
      {pending ? 'Guardando...' : 'Guardar Perfil'}
    </button>
  )
}

export default function ArtistProfileForm({ profile, userEmail }: ArtistProfileFormProps) {
  const [state, formAction] = useFormState(updateArtistProfile, { success: false })
  const formRef = useRef<HTMLFormElement>(null)

  // Mostrar notificación de éxito
  useEffect(() => {
    if (state?.success) {
      // Opcional: Scroll al inicio para ver el mensaje
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [state])

  const isOnboarding = !profile

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
          <h2 className="text-2xl font-bold text-white">
            {isOnboarding ? 'Completa tu Perfil' : 'Editar Perfil'}
          </h2>
          <p className="text-purple-100 text-sm mt-1">{userEmail}</p>
        </div>

        {/* Messages */}
        {state?.success && (
          <div className="mx-6 mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-green-600 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-green-800 font-medium">
                {isOnboarding ? '¡Perfil creado exitosamente!' : '¡Perfil actualizado exitosamente!'}
              </p>
            </div>
          </div>
        )}

        {state?.error && (
          <div className="mx-6 mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-red-600 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-red-800 font-medium">{state.error}</p>
            </div>
          </div>
        )}

        {/* Onboarding Message */}
        {isOnboarding && (
          <div className="mx-6 mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800">
              <strong>¡Bienvenido!</strong> Para comenzar, completa tu información básica de perfil.
            </p>
          </div>
        )}

        {/* Form */}
        <form ref={formRef} action={formAction} className="p-6 space-y-6">
          {/* Nombre */}
          <div>
            <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
              Nombre Completo *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              defaultValue={profile?.name || ''}
              required
              minLength={2}
              maxLength={100}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              placeholder="Ej: Carlos Rodríguez"
            />
            <p className="mt-1 text-sm text-gray-500">
              El nombre con el que te identificarán tus clientes
            </p>
          </div>

          {/* Porcentaje de Comisión */}
          <div>
            <label
              htmlFor="commission_percentage"
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              Porcentaje de Comisión (%) *
            </label>
            <input
              type="number"
              id="commission_percentage"
              name="commission_percentage"
              defaultValue={profile?.commission_percentage || 50}
              required
              min={0}
              max={100}
              step={0.01}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              placeholder="50"
            />
            <p className="mt-1 text-sm text-gray-500">
              Porcentaje de comisión que recibes por cada tatuaje (0-100)
            </p>
          </div>

          {/* Info Box */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Información:</h3>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
              <li>Todos los campos marcados con * son obligatorios</li>
              <li>El porcentaje de comisión se usa para calcular tus ingresos</li>
              <li>Puedes actualizar tu perfil en cualquier momento</li>
            </ul>
          </div>

          {/* Submit Button */}
          <SubmitButton />
        </form>
      </div>
    </div>
  )
}

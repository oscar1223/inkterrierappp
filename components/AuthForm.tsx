'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase-browser'
import { useRouter, useSearchParams } from 'next/navigation'
import Logo from '@/components/Logo'

type AuthMode = 'signin' | 'signup'
type UserRole = 'artist' | 'studio' | null

export default function AuthForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<AuthMode>('signin')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClient()

  // Obtener el rol de los parámetros de URL
  const roleParam = searchParams.get('role') as UserRole

  /**
   * Determina la ruta de redirección según el rol del usuario
   */
  const getRedirectPath = async (userId: string): Promise<string> => {
    // Si hay un parámetro role en la URL, usarlo
    if (roleParam === 'artist') {
      return '/dashboard'
    }
    if (roleParam === 'studio') {
      return '/crm'
    }

    // Si no hay role param, verificar en la base de datos
    try {
      // Verificar si es artista
      const { data: artistData } = await supabase
        .from('tattoo_artists')
        .select('id')
        .eq('user_id', userId)
        .single()

      if (artistData) {
        return '/dashboard'
      }

      // Verificar si es estudio
      const { data: studioData } = await supabase
        .from('studios')
        .select('id')
        .eq('user_id', userId)
        .single()

      if (studioData) {
        return '/crm'
      }

      // Por defecto, redirigir a dashboard
      return '/dashboard'
    } catch (error) {
      console.error('Error verificando rol:', error)
      return '/dashboard'
    }
  }

  /**
   * Crea el perfil del usuario según el rol seleccionado
   */
  const createUserProfile = async (userId: string, userEmail: string) => {
    if (!roleParam) return

    try {
      if (roleParam === 'artist') {
        // Crear perfil de artista si no existe
        const { error } = await supabase
          .from('tattoo_artists')
          .insert({
            user_id: userId,
            name: userEmail.split('@')[0], // Nombre temporal del email
            email: userEmail,
            commission_percentage: 90, // Comisión por defecto
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })

        if (error && error.code !== '23505') {
          // 23505 = unique violation (ya existe)
          console.error('Error creando perfil de artista:', error)
        }
      } else if (roleParam === 'studio') {
        // Crear perfil de estudio si no existe
        const { error } = await supabase
          .from('studios')
          .insert({
            user_id: userId,
            name: userEmail.split('@')[0], // Nombre temporal del email
            email: userEmail,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })

        if (error && error.code !== '23505') {
          console.error('Error creando perfil de estudio:', error)
        }
      }
    } catch (error) {
      console.error('Error en createUserProfile:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      if (mode === 'signin') {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) throw error
        if (!data.user) throw new Error('No se pudo obtener información del usuario')

        setMessage({ type: 'success', text: 'Inicio de sesión exitoso' })

        // Determinar ruta de redirección basada en rol
        const redirectPath = await getRedirectPath(data.user.id)

        router.push(redirectPath)
        router.refresh()
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        })

        if (error) throw error
        if (!data.user) throw new Error('No se pudo crear la cuenta')

        // Crear perfil según el rol
        await createUserProfile(data.user.id, email)

        setMessage({
          type: 'success',
          text: 'Cuenta creada exitosamente. Revisa tu email para confirmar.'
        })

        // Si el email está confirmado automáticamente, redirigir
        if (data.session) {
          const redirectPath = await getRedirectPath(data.user.id)
          setTimeout(() => {
            router.push(redirectPath)
            router.refresh()
          }, 2000)
        } else {
          setEmail('')
          setPassword('')
        }
      }
    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error.message || 'Ocurrió un error. Intenta nuevamente.'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8 mb-4">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Logo variant="full" size="md" />
        </div>

        {/* Role Badge */}
        {roleParam && (
          <div className="mb-4 text-center">
            <span
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                roleParam === 'artist'
                  ? 'bg-purple-100 text-purple-800'
                  : 'bg-blue-100 text-blue-800'
              }`}
            >
              {roleParam === 'artist' ? '🎨 Tatuador' : '🏢 Estudio'}
            </span>
          </div>
        )}

        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          {mode === 'signin' ? 'Iniciar Sesión' : 'Crear Cuenta'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="tu@email.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
          </div>

          {message && (
            <div
              className={`p-3 rounded text-sm ${
                message.type === 'success'
                  ? 'bg-green-100 text-green-700 border border-green-400'
                  : 'bg-red-100 text-red-700 border border-red-400'
              }`}
            >
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Procesando...' : mode === 'signin' ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'signin' ? 'signup' : 'signin')
              setMessage(null)
            }}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            {mode === 'signin'
              ? '¿No tienes cuenta? Regístrate'
              : '¿Ya tienes cuenta? Inicia sesión'}
          </button>
        </div>
      </div>
    </div>
  )
}

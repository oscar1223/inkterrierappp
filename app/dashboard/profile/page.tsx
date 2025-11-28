import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import ArtistProfileForm from '@/components/ArtistProfileForm'
import ConsentHistory from '@/components/ConsentHistory'
import AvailabilitySettings from '@/components/AvailabilitySettings'
import Link from 'next/link'

export default async function ProfilePage() {
  const supabase = await createClient()

  // Verificar autenticación
  const { data: { user }, error: userError } = await supabase.auth.getUser()

  if (userError || !user) {
    redirect('/login')
  }

  // Intentar obtener el perfil del tatuador
  const { data: profile, error: profileError } = await supabase
    .from('tattoo_artists')
    .select('*')
    .eq('user_id', user.id)
    .single()

  // PGRST116 = no rows returned (el perfil no existe aún)
  if (profileError && profileError.code !== 'PGRST116') {
    console.error('Error fetching profile:', profileError)
  }

  const isOnboarding = !profile

  // Obtener consentimientos firmados (solo si el perfil existe)
  let consents = []
  if (profile) {
    const { data: consentsData } = await supabase
      .from('signed_consents')
      .select(`
        *,
        bookings (
          service_type,
          booking_date
        )
      `)
      .eq('artist_id', profile.id)
      .order('signed_at', { ascending: false })
      .limit(10)

    consents = consentsData || []
  }

  // Obtener disponibilidad del artista (solo si el perfil existe)
  let availability = []
  if (profile) {
    const { data: availabilityData } = await supabase
      .from('artist_availability')
      .select('*')
      .eq('artist_id', profile.id)
      .order('day_of_week', { ascending: true })

    availability = availabilityData || []
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb Navigation */}
        <nav className="mb-6">
          <Link
            href="/dashboard"
            className="text-purple-600 hover:text-purple-800 font-medium flex items-center gap-2 transition-colors"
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Volver al Dashboard
          </Link>
        </nav>

        {/* Page Title */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {isOnboarding ? 'Configuración Inicial' : 'Mi Perfil'}
          </h1>
          <p className="text-gray-600">
            {isOnboarding
              ? 'Completa tu información para comenzar a usar la plataforma'
              : 'Gestiona tu información personal y preferencias'}
          </p>
        </div>

        {/* Profile Stats (solo si el perfil existe) */}
        {!isOnboarding && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Estado</p>
                  <p className="text-2xl font-bold text-green-600 mt-1">Activo</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Comisión</p>
                  <p className="text-2xl font-bold text-purple-600 mt-1">
                    {profile.commission_percentage}%
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Perfil</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">100%</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Form Component */}
        <ArtistProfileForm profile={profile} userEmail={user.email || 'No email'} />

        {/* Availability and Consents - Solo mostrar si el perfil ya existe */}
        {!isOnboarding && (
          <div className="mt-8 space-y-8">
            {/* Configuración de Disponibilidad */}
            <AvailabilitySettings availability={availability} artistId={profile.id} />

            {/* Historial de Consentimientos */}
            <ConsentHistory consents={consents} />
          </div>
        )}

        {/* Additional Info */}
        {!isOnboarding && (
          <div className="mt-8 text-center text-sm text-gray-600">
            <p>
              ¿Necesitas ayuda? Contacta al soporte en{' '}
              <a href="mailto:soporte@inkterrier.com" className="text-purple-600 hover:underline">
                soporte@inkterrier.com
              </a>
            </p>
          </div>
        )}
      </div>
    </main>
  )
}

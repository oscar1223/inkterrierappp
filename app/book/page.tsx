import { createPublicClient } from '@/lib/supabase-server'
import { notFound, redirect } from 'next/navigation'
import BookingFlowForm from '@/components/BookingFlowForm'
import { calculateAvailability } from '@/lib/availability'
import { loadBookingFlow } from '@/lib/booking-flow'
import Logo from '@/components/Logo'

// Forzar renderizado dinámico para evitar problemas de generación estática
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

type PageProps = {
  searchParams: Promise<{
    flow_id?: string
    artist_id?: string
    type?: string
    duration?: string
  }>
}

export default async function BookPage({ searchParams }: PageProps) {
  const params = await searchParams
  const { flow_id, artist_id, type, duration } = params

  // Validar que al menos tenemos flow_id o artist_id
  if (!flow_id && !artist_id) {
    console.error('❌ BookPage: No se proporcionó flow_id ni artist_id')
    notFound()
  }

  // Normalizar UUIDs a minúsculas para evitar problemas de case-sensitivity
  const normalizedFlowId = flow_id?.toLowerCase().trim()
  const normalizedArtistId = artist_id?.toLowerCase().trim()

  const supabase = await createPublicClient()

  // Cargar configuración del flujo con timeout implícito
  let flowConfig: Awaited<ReturnType<typeof loadBookingFlow>>
  try {
    flowConfig = await loadBookingFlow(normalizedFlowId || undefined, normalizedArtistId || undefined)
  } catch (error) {
    console.error('❌ BookPage: Error cargando flujo:', error)
    notFound()
  }

  if (!flowConfig) {
    console.error('❌ BookPage: No se pudo cargar la configuración del flujo', { 
      flow_id: normalizedFlowId, 
      artist_id: normalizedArtistId 
    })
    notFound()
  }

  // Obtener información del artista
  // El artistId del flowConfig puede ser:
  // 1. El user_id (auth.users.id) - si viene de booking_flows.artist_id
  // 2. El id de tattoo_artists - si viene directamente de la URL
  // Intentamos buscar primero por user_id, luego por id
  const artistIdForQuery = flowConfig.artistId.toLowerCase().trim()
  
  // Primero intentar buscar por user_id (caso más común - viene de booking_flows)
  let { data: artist, error: artistError } = await supabase
    .from('tattoo_artists')
    .select('id, name, email, commission_percentage')
    .eq('user_id', artistIdForQuery)
    .maybeSingle()

  // Si no se encuentra por user_id, intentar buscar por id (caso cuando viene directamente de la URL)
  if (!artist && !artistError && normalizedArtistId) {
    const result = await supabase
      .from('tattoo_artists')
      .select('id, name, email, commission_percentage')
      .eq('id', normalizedArtistId)
      .maybeSingle()
    artist = result.data
    artistError = result.error
  }

  if (artistError) {
    console.error('❌ BookPage: Error obteniendo artista:', {
      code: artistError.code,
      message: artistError.message
    })
    notFound()
  }

  if (!artist) {
    console.error('❌ BookPage: Artista no encontrado')
    notFound()
  }

  // Obtener todas las reservas del artista (próximos 30 días)
  // Usar el id del artista de tattoo_artists, no el user_id
  const today = new Date()
  const thirtyDaysLater = new Date(today)
  thirtyDaysLater.setDate(today.getDate() + 30)

  const { data: bookings, error: bookingsError } = await supabase
    .from('bookings')
    .select('booking_date, payment_status, duration_minutes')
    .eq('artist_id', artist.id) // Usar el id del artista de tattoo_artists
    .gte('booking_date', today.toISOString())
    .lte('booking_date', thirtyDaysLater.toISOString())

  if (bookingsError) {
    console.error('Error fetching bookings:', bookingsError)
  }

  // Calcular disponibilidad usando la duración del flujo
  const availability = calculateAvailability(
    today,
    30,
    bookings || [],
    flowConfig.durationMinutes / 60 // Convertir minutos a horas
  )

  // Configuración de fianza por defecto (puedes hacerlo dinámico por artista)
  const defaultFianza = 500 // $500 MXN

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Logo variant="full" size="md" href="/" />
        </div>

        {/* Minimalist Header */}
        <div className="mb-8 sm:mb-12 text-center">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">
            Reserva de {flowConfig.appointmentType}
          </h1>
          <p className="text-sm sm:text-base text-gray-500">
            Con {artist.name} • Duración estimada: {flowConfig.durationMinutes / 60}h {flowConfig.durationMinutes % 60}m
          </p>
        </div>

        {/* Booking Flow Form */}
        <BookingFlowForm
          flowConfig={flowConfig}
          artistId={artist.id}
          artistName={artist.name}
          availability={availability}
          defaultFianza={defaultFianza}
        />
      </div>
    </main>
  )
}


import { createClient } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import BookingForm from '@/components/BookingForm'
import { calculateAvailability } from '@/lib/availability'

type PageProps = {
  params: Promise<{
    artistId: string
  }>
}

export default async function BookingPage({ params }: PageProps) {
  const { artistId } = await params
  const supabase = await createClient()

  // 1. Obtener información del artista
  const { data: artist, error: artistError } = await supabase
    .from('tattoo_artists')
    .select('id, name, email, commission_percentage')
    .eq('id', artistId)
    .single()

  if (artistError || !artist) {
    notFound()
  }

  // 2. Obtener todas las reservas del artista (próximos 30 días)
  const today = new Date()
  const thirtyDaysLater = new Date(today)
  thirtyDaysLater.setDate(today.getDate() + 30)

  const { data: bookings, error: bookingsError } = await supabase
    .from('bookings')
    .select('booking_date, payment_status, duration_minutes')
    .eq('artist_id', artistId)
    .gte('booking_date', today.toISOString())
    .lte('booking_date', thirtyDaysLater.toISOString())

  if (bookingsError) {
    console.error('Error fetching bookings:', bookingsError)
  }

  // 3. Calcular disponibilidad
  const availability = calculateAvailability(today, 30, bookings || [])

  // 4. Configuración de fianza por defecto (puedes hacerlo dinámico por artista)
  const defaultFianza = 500 // $500 MXN

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Minimalist Header */}
        <div className="mb-8 sm:mb-12 text-center">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-2">
            Reserva con {artist.name}
          </h1>
          <p className="text-sm sm:text-base text-gray-500">
            Selecciona una fecha y hora disponible
          </p>
        </div>

        {/* Booking Form */}
        <BookingForm
          artistId={artist.id}
          artistName={artist.name}
          availability={availability}
          defaultFianza={defaultFianza}
        />
      </div>
    </main>
  )
}

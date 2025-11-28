// Configuración de horarios de trabajo
export const WORK_HOURS = {
  start: 9, // 9 AM
  end: 17, // 5 PM
  slotDuration: 60, // Duración de cada slot en minutos (1 hora)
}

export type TimeSlot = {
  time: string // Formato "HH:MM"
  datetime: Date
  available: boolean
}

export type DayAvailability = {
  date: string // Formato "YYYY-MM-DD"
  slots: TimeSlot[]
}

/**
 * Genera todos los slots de tiempo para un día específico
 */
export function generateTimeSlots(date: Date): TimeSlot[] {
  const slots: TimeSlot[] = []
  const year = date.getFullYear()
  const month = date.getMonth()
  const day = date.getDate()

  for (let hour = WORK_HOURS.start; hour < WORK_HOURS.end; hour++) {
    const slotDate = new Date(year, month, day, hour, 0, 0)
    const timeString = `${hour.toString().padStart(2, '0')}:00`

    slots.push({
      time: timeString,
      datetime: slotDate,
      available: true, // Por defecto disponible
    })
  }

  return slots
}

/**
 * Verifica si un slot específico está ocupado por una reserva
 */
export function isSlotOccupied(
  slotDate: Date,
  bookings: Array<{ booking_date: string; duration_minutes?: number }>,
  defaultDurationHours: number = 2
): boolean {
  for (const booking of bookings) {
    const bookingStart = new Date(booking.booking_date)
    // Convertir duration_minutes a horas, o usar defaultDurationHours si no está disponible
    const bookingDurationHours = booking.duration_minutes 
      ? booking.duration_minutes / 60 
      : defaultDurationHours
    const bookingEnd = new Date(bookingStart.getTime() + bookingDurationHours * 60 * 60 * 1000)

    // El slot está ocupado si cae dentro del rango de la reserva
    if (slotDate >= bookingStart && slotDate < bookingEnd) {
      return true
    }
  }

  return false
}

/**
 * Verifica si un slot ya pasó (está en el pasado)
 */
export function isSlotInPast(slotDate: Date): boolean {
  return slotDate < new Date()
}

/**
 * Calcula la disponibilidad para un rango de días
 */
export function calculateAvailability(
  startDate: Date,
  daysCount: number,
  bookings: Array<{ booking_date: string; payment_status: string; duration_minutes?: number }>,
  defaultDurationHours: number = 2
): DayAvailability[] {
  const availability: DayAvailability[] = []

  // Filtrar solo reservas confirmadas o pendientes
  const activeBookings = bookings.filter(
    (b) => b.payment_status === 'paid' || b.payment_status === 'pending'
  )

  for (let i = 0; i < daysCount; i++) {
    const currentDate = new Date(startDate)
    currentDate.setDate(startDate.getDate() + i)

    const slots = generateTimeSlots(currentDate)

    // Marcar slots como no disponibles según las reservas
    const slotsWithAvailability = slots.map((slot) => ({
      ...slot,
      available:
        !isSlotInPast(slot.datetime) && !isSlotOccupied(slot.datetime, activeBookings, defaultDurationHours),
    }))

    availability.push({
      date: currentDate.toISOString().split('T')[0],
      slots: slotsWithAvailability,
    })
  }

  return availability
}

/**
 * Formatea una fecha para mostrar en español
 */
export function formatDateSpanish(date: Date): string {
  return new Intl.DateTimeFormat('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

/**
 * Obtiene el nombre del día de la semana
 */
export function getDayName(date: Date): string {
  return new Intl.DateTimeFormat('es-MX', { weekday: 'short' }).format(date)
}

/**
 * Verifica si una fecha es fin de semana
 */
export function isWeekend(date: Date): boolean {
  const day = date.getDay()
  return day === 0 || day === 6 // Domingo o Sábado
}

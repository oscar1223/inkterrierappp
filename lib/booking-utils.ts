/**
 * Utilidades para trabajar con flujos de reserva (usables en cliente y servidor)
 */

/**
 * Formatea la duración en minutos a formato legible (Xh Ym)
 */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60

  if (hours === 0) {
    return `${mins}m`
  }

  if (mins === 0) {
    return `${hours}h`
  }

  return `${hours}h ${mins}m`
}


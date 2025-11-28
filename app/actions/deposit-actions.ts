'use server'

type DepositResponse = {
  success: boolean
  error?: string
  checkoutUrl?: string
}

/**
 * Inicia el proceso de pago de fianza para una reserva existente
 */
export async function initiateDepositPayment(
  bookingId: string
): Promise<DepositResponse> {
  try {
    if (!bookingId) {
      return {
        success: false,
        error: 'ID de reserva no proporcionado',
      }
    }

    // Normalizar UUID
    const normalizedBookingId = bookingId.toLowerCase().trim()

    // Llamar a la API de Stripe para crear la sesión de checkout
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    const response = await fetch(`${baseUrl}/api/stripe/create-checkout-session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        booking_id: normalizedBookingId,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Error desconocido' }))
      console.error('Error creando sesión de Stripe:', errorData)
      return {
        success: false,
        error: errorData.error || 'Error al crear la sesión de pago',
      }
    }

    const data = await response.json()

    if (!data.url) {
      return {
        success: false,
        error: 'No se pudo obtener la URL de pago',
      }
    }

    return {
      success: true,
      checkoutUrl: data.url,
    }
  } catch (error: any) {
    console.error('Error inesperado en initiateDepositPayment:', error)
    return {
      success: false,
      error: 'Error inesperado. Por favor intenta nuevamente.',
    }
  }
}


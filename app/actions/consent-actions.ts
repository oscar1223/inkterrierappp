'use server'

import { createClient } from '@/lib/supabase-server'

type ConsentResponse = {
  success: boolean
  error?: string
}

/**
 * Procesa la firma del consentimiento para una reserva
 */
export async function submitConsent(
  prevState: any,
  formData: FormData
): Promise<ConsentResponse> {
  try {
    const supabase = await createClient()

    // 1. Extraer datos del formulario
    const bookingId = formData.get('booking_id') as string

    if (!bookingId) {
      return {
        success: false,
        error: 'ID de reserva no proporcionado',
      }
    }

    // Normalizar UUID
    const normalizedBookingId = bookingId.toLowerCase().trim()

    // 2. Verificar que la reserva existe
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .select('id, consent_signed, client_name, client_email, client_phone, artist_id, tattoo_artists (name, email)')
      .eq('id', normalizedBookingId)
      .single()

    if (bookingError || !booking) {
      console.error('Error obteniendo reserva:', bookingError)
      return {
        success: false,
        error: 'Reserva no encontrada',
      }
    }

    // 3. Verificar que el consentimiento no haya sido firmado previamente
    if (booking.consent_signed) {
      return {
        success: false,
        error: 'El consentimiento ya fue firmado anteriormente',
      }
    }

    // 4. Actualizar la reserva marcando el consentimiento como firmado
    const { error: updateError } = await supabase
      .from('bookings')
      .update({
        consent_signed: true,
        updated_at: new Date().toISOString(),
      })
      .eq('id', normalizedBookingId)

    if (updateError) {
      console.error('Error actualizando consentimiento:', updateError)
      return {
        success: false,
        error: 'Error al guardar el consentimiento. Por favor intenta nuevamente.',
      }
    }

    // 5. Guardar el consentimiento en la tabla signed_consents
    const consentText = `
Términos y Condiciones - Consentimiento Informado para Tatuaje

Al firmar este consentimiento, acepto los siguientes términos y condiciones relacionados con mi sesión de tatuaje:

1. Naturaleza Permanente del Tatuaje
Entiendo y acepto que los tatuajes son permanentes y que su eliminación requiere procedimientos costosos y dolorosos que pueden dejar cicatrices.

2. Cuidado Post-Tatuaje
Me comprometo a seguir todas las instrucciones de cuidado post-tatuaje proporcionadas por el artista.

3. Riesgos y Complicaciones
Entiendo que los tatuajes pueden tener riesgos incluyendo pero no limitados a: infecciones, reacciones alérgicas, cicatrices, y cambios en la apariencia del tatuaje con el tiempo.

4. Cancelaciones y Reembolsos
Comprendo que la fianza es no reembolsable si cancelo con menos de 48 horas de anticipación.

5. Fotografías y Portafolio
Autorizo al artista a tomar fotografías de mi tatuaje para su portafolio profesional y uso promocional.

6. Capacidad Legal
Confirmo que soy mayor de edad (18 años o más) y tengo capacidad legal para realizar esta reserva.

7. Información Veraz
Declaro que toda la información proporcionada es veraz y completa.
    `.trim()

    const { error: consentInsertError } = await supabase
      .from('signed_consents')
      .insert({
        booking_id: normalizedBookingId,
        artist_id: booking.artist_id,
        client_name: booking.client_name,
        client_email: booking.client_email,
        client_phone: booking.client_phone || null,
        consent_text: consentText,
        signature_data: 'digital_signature', // Placeholder - podríamos agregar firma gráfica después
        signed_at: new Date().toISOString(),
      })

    if (consentInsertError) {
      console.error('Error guardando consentimiento firmado:', consentInsertError)
      // No retornamos error aquí porque el consentimiento ya se marcó como firmado en la reserva
      // Solo logueamos el error para debugging
    }

    console.log('✅ Consentimiento firmado exitosamente para reserva:', normalizedBookingId)

    // 6. Aquí podrías enviar un email de confirmación al cliente y artista
    // Por ahora solo retornamos éxito

    return {
      success: true,
    }
  } catch (error: any) {
    console.error('Error inesperado en submitConsent:', error)
    return {
      success: false,
      error: 'Error inesperado. Por favor intenta nuevamente.',
    }
  }
}


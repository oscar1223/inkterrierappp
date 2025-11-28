'use server'

import { createPublicClient } from '@/lib/supabase-server'

export type BookingFlowConfig = {
  appointmentType: string
  durationMinutes: number
  requiresConsent: boolean
  artistId: string
  flowId?: string
}

/**
 * Carga la configuración del flujo de reserva desde booking_flows o usa el flujo legacy
 * Esta función solo puede ser usada en Server Components
 */
export async function loadBookingFlow(
  flowId?: string,
  artistId?: string
): Promise<BookingFlowConfig | null> {
  const supabase = await createPublicClient()

  // Si hay flow_id, cargar el flujo personalizado
  if (flowId) {
    // Normalizar UUID a minúsculas para evitar problemas de case-sensitivity
    const normalizedFlowId = flowId.toLowerCase().trim()
    const normalizedArtistId = artistId?.toLowerCase().trim()
    
    // Primero intentar con el ID normalizado
    let { data: flow, error } = await supabase
      .from('booking_flows')
      .select('*')
      .eq('id', normalizedFlowId)
      .maybeSingle()
    
    // Si no se encuentra, intentar con el ID original (por si acaso)
    if (!flow && !error && flowId !== normalizedFlowId) {
      const result = await supabase
        .from('booking_flows')
        .select('*')
        .eq('id', flowId)
        .maybeSingle()
      flow = result.data
      error = result.error
    }

    if (error) {
      console.error('❌ loadBookingFlow: Error cargando flujo:', {
        code: error.code,
        message: error.message,
        normalizedFlowId
      })
      
      // Si es un error de permisos RLS, retornar null inmediatamente sin hacer más consultas
      if (error.code === '42501' || error.message?.includes('permission')) {
        console.error('⚠️ Error de permisos RLS. Verifica las políticas de booking_flows')
        return null
      }
      
      // Para otros errores, retornar null sin hacer consultas adicionales
      return null
    }

    if (!flow) {
      console.error('❌ loadBookingFlow: Flujo no encontrado:', {
        flowId,
        normalizedFlowId
      })
      return null
    }

    // Verificar que el artist_id coincide si se proporciona (comparación case-insensitive)
    const flowArtistIdNormalized = flow.artist_id?.toLowerCase().trim()
    if (normalizedArtistId && flowArtistIdNormalized !== normalizedArtistId) {
      console.error('❌ loadBookingFlow: El artist_id no coincide', {
        flow_artist_id: flow.artist_id,
        flow_artist_id_normalized: flowArtistIdNormalized,
        provided_artist_id: normalizedArtistId
      })
      return null
    }

    return {
      appointmentType: flow.appointment_type,
      durationMinutes: flow.duration_minutes,
      requiresConsent: flow.requires_consent,
      artistId: flow.artist_id,
      flowId: flow.id,
    }
  }

  // Flujo legacy (backward compatibility)
  if (artistId) {
    // Normalizar UUID a minúsculas
    const normalizedArtistId = artistId.toLowerCase().trim()
    return {
      appointmentType: 'Tatuaje',
      durationMinutes: 120,
      requiresConsent: true,
      artistId: normalizedArtistId,
    }
  }

  return null
}



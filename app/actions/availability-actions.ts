'use server'

import { createClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'

type ActionResponse = {
  success: boolean
  error?: string
  data?: any
}

export async function updateAvailability(prevState: any, formData: FormData): Promise<ActionResponse> {
  try {
    const supabase = await createClient()

    // Obtener usuario autenticado
    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError || !user) {
      return {
        success: false,
        error: 'Usuario no autenticado'
      }
    }

    // Obtener el perfil del artista
    const { data: artist, error: artistError } = await supabase
      .from('tattoo_artists')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (artistError || !artist) {
      return {
        success: false,
        error: 'No se encontró el perfil del artista'
      }
    }

    // Extraer datos del formulario
    const artistId = formData.get('artist_id') as string
    const dayOfWeek = parseInt(formData.get('day_of_week') as string)
    const startTime = formData.get('start_time') as string
    const endTime = formData.get('end_time') as string

    // Validaciones
    if (artistId !== artist.id) {
      return {
        success: false,
        error: 'No tienes permiso para modificar esta disponibilidad'
      }
    }

    if (isNaN(dayOfWeek) || dayOfWeek < 0 || dayOfWeek > 6) {
      return {
        success: false,
        error: 'Día de la semana inválido'
      }
    }

    if (!startTime || !endTime) {
      return {
        success: false,
        error: 'Hora de inicio y fin son requeridas'
      }
    }

    // Validar que la hora de fin sea mayor que la de inicio
    if (startTime >= endTime) {
      return {
        success: false,
        error: 'La hora de fin debe ser mayor que la hora de inicio'
      }
    }

    // Insertar el nuevo horario
    const { data, error } = await supabase
      .from('artist_availability')
      .insert({
        artist_id: artistId,
        day_of_week: dayOfWeek,
        start_time: startTime,
        end_time: endTime,
        is_active: true
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating availability:', error)
      return {
        success: false,
        error: `Error al crear el horario: ${error.message}`
      }
    }

    revalidatePath('/dashboard/profile')

    return {
      success: true,
      data
    }
  } catch (error) {
    console.error('Unexpected error in updateAvailability:', error)
    return {
      success: false,
      error: 'Error inesperado al procesar la solicitud'
    }
  }
}

export async function deleteAvailability(prevState: any, formData: FormData): Promise<ActionResponse> {
  try {
    const supabase = await createClient()

    // Obtener usuario autenticado
    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError || !user) {
      return {
        success: false,
        error: 'Usuario no autenticado'
      }
    }

    // Obtener el perfil del artista
    const { data: artist, error: artistError } = await supabase
      .from('tattoo_artists')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (artistError || !artist) {
      return {
        success: false,
        error: 'No se encontró el perfil del artista'
      }
    }

    const slotId = formData.get('slot_id') as string

    if (!slotId) {
      return {
        success: false,
        error: 'ID de horario requerido'
      }
    }

    // Verificar que el horario pertenece al artista
    const { data: slot, error: slotError } = await supabase
      .from('artist_availability')
      .select('artist_id')
      .eq('id', slotId)
      .single()

    if (slotError || !slot || slot.artist_id !== artist.id) {
      return {
        success: false,
        error: 'No tienes permiso para eliminar este horario'
      }
    }

    // Eliminar el horario
    const { error: deleteError } = await supabase
      .from('artist_availability')
      .delete()
      .eq('id', slotId)

    if (deleteError) {
      console.error('Error deleting availability:', deleteError)
      return {
        success: false,
        error: `Error al eliminar el horario: ${deleteError.message}`
      }
    }

    revalidatePath('/dashboard/profile')

    return {
      success: true
    }
  } catch (error) {
    console.error('Unexpected error in deleteAvailability:', error)
    return {
      success: false,
      error: 'Error inesperado al procesar la solicitud'
    }
  }
}

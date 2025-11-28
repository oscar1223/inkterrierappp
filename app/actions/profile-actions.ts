'use server'

import { createClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'

type ActionResponse = {
  success: boolean
  error?: string
  data?: any
}

export async function updateArtistProfile(prevState: any, formData: FormData): Promise<ActionResponse> {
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

    // Extraer y validar datos del formulario
    const name = formData.get('name') as string
    const commissionPercentage = formData.get('commission_percentage') as string

    // Validaciones
    if (!name || name.trim().length === 0) {
      return {
        success: false,
        error: 'El nombre es requerido'
      }
    }

    if (name.trim().length < 2) {
      return {
        success: false,
        error: 'El nombre debe tener al menos 2 caracteres'
      }
    }

    if (!commissionPercentage) {
      return {
        success: false,
        error: 'El porcentaje de comisión es requerido'
      }
    }

    const commission = parseFloat(commissionPercentage)

    if (isNaN(commission)) {
      return {
        success: false,
        error: 'El porcentaje de comisión debe ser un número válido'
      }
    }

    if (commission < 0 || commission > 100) {
      return {
        success: false,
        error: 'El porcentaje de comisión debe estar entre 0 y 100'
      }
    }

    // Verificar si el perfil existe
    const { data: existingProfile, error: fetchError } = await supabase
      .from('tattoo_artists')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (fetchError && fetchError.code !== 'PGRST116') {
      // PGRST116 = no rows returned
      console.error('Error fetching profile:', fetchError)
      return {
        success: false,
        error: 'Error al verificar el perfil existente'
      }
    }

    let result

    if (existingProfile) {
      // Actualizar perfil existente
      const { data, error } = await supabase
        .from('tattoo_artists')
        .update({
          name: name.trim(),
          commission_percentage: commission,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', user.id)
        .select()
        .single()

      if (error) {
        console.error('Error updating profile:', error)
        return {
          success: false,
          error: `Error al actualizar el perfil: ${error.message}`
        }
      }

      result = data
    } else {
      // Crear nuevo perfil (onboarding)
      const { data, error } = await supabase
        .from('tattoo_artists')
        .insert({
          user_id: user.id,
          name: name.trim(),
          commission_percentage: commission,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .select()
        .single()

      if (error) {
        console.error('Error creating profile:', error)
        return {
          success: false,
          error: `Error al crear el perfil: ${error.message}`
        }
      }

      result = data
    }

    // Revalidar la página para mostrar los datos actualizados
    revalidatePath('/dashboard/profile')

    return {
      success: true,
      data: result
    }
  } catch (error) {
    console.error('Unexpected error in updateArtistProfile:', error)
    return {
      success: false,
      error: 'Error inesperado al procesar la solicitud'
    }
  }
}

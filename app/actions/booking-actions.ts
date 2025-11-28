'use server'

import { createPublicClient, createClient } from '@/lib/supabase-server'

type BookingResponse = {
  success: boolean
  error?: string
  checkoutUrl?: string
}

/**
 * Inicia una reserva con flujo personalizado (nuevo sistema)
 */
export async function initiateBookingFlow(
  prevState: any,
  formData: FormData
): Promise<BookingResponse> {
  try {
    // Usar createPublicClient porque este flujo es público (no requiere autenticación)
    const supabase = await createPublicClient()

    // 1. Extraer datos del formulario
    const artistId = formData.get('artist_id') as string
    const clientName = formData.get('client_name') as string
    const clientEmail = formData.get('client_email') as string
    const clientPhone = formData.get('client_phone') as string
    const bookingDate = formData.get('booking_date') as string
    const bookingTime = formData.get('booking_time') as string
    const serviceType = formData.get('service_type') as string
    const durationMinutes = parseInt(formData.get('duration_minutes') as string) || 120
    const flowId = formData.get('flow_id') as string
    const requiresConsent = formData.get('requires_consent') === 'true'
    const consented = formData.get('consented') === 'true'
    const fianzaMonto = 0 // Los pagos se manejan después mediante enlace independiente

    // 2. Validaciones
    if (!artistId || !clientName || !clientEmail || !bookingDate || !bookingTime) {
      return {
        success: false,
        error: 'Todos los campos son requeridos',
      }
    }

    if (!clientEmail.includes('@')) {
      return {
        success: false,
        error: 'Email inválido',
      }
    }

    if (requiresConsent && !consented) {
      return {
        success: false,
        error: 'Debes aceptar los términos y condiciones para continuar',
      }
    }

    // 3. Verificar que el artista existe
    const { data: artist, error: artistError } = await supabase
      .from('tattoo_artists')
      .select('id, name, email')
      .eq('id', artistId)
      .single()

    if (artistError) {
      console.error('Error obteniendo artista:', {
        code: artistError.code,
        message: artistError.message,
        details: artistError.details,
        hint: artistError.hint
      })
      
      // Si es un error de RLS, dar un mensaje más específico
      if (artistError.code === '42501' || artistError.message?.includes('permission') || artistError.message?.includes('policy')) {
        return {
          success: false,
          error: 'Error de permisos al acceder al perfil del artista. Verifica las políticas RLS de tattoo_artists.',
        }
      }
      
      return {
        success: false,
        error: 'Tatuador no encontrado',
      }
    }
    
    if (!artist) {
      return {
        success: false,
        error: 'Tatuador no encontrado',
      }
    }

    // 4. Combinar fecha y hora usando componentes explícitos para evitar problemas de zona horaria
    // bookingDate viene en formato "YYYY-MM-DD" y bookingTime en formato "HH:MM"
    const [year, month, day] = bookingDate.split('-').map(Number)
    const [hours, minutes] = bookingTime.split(':').map(Number)
    
    // Crear fecha en hora local (no UTC) usando los componentes
    const bookingDateTime = new Date(year, month - 1, day, hours, minutes, 0, 0)

    // Validar que la fecha es futura
    if (bookingDateTime <= new Date()) {
      return {
        success: false,
        error: 'La fecha de reserva debe ser futura',
      }
    }

    // 5. Verificar disponibilidad (que no haya conflicto)
    // Convertir a ISO string manteniendo la hora local correcta
    const startTime = bookingDateTime.toISOString()
    const endTime = new Date(bookingDateTime.getTime() + durationMinutes * 60 * 1000).toISOString()

    const { data: conflicts, error: conflictError } = await supabase
      .from('bookings')
      .select('id')
      .eq('artist_id', artistId)
      .gte('booking_date', startTime)
      .lte('booking_date', endTime)
      .neq('payment_status', 'cancelled')

    if (conflictError) {
      console.error('Error verificando disponibilidad:', conflictError)
      return {
        success: false,
        error: 'Error verificando disponibilidad',
      }
    }

    if (conflicts && conflicts.length > 0) {
      return {
        success: false,
        error: 'Este horario ya no está disponible. Por favor selecciona otro.',
      }
    }

    // 7. Buscar o crear el cliente
    let clientId: string

    // Buscar cliente existente (usar maybeSingle() para evitar error si no existe)
    const { data: existingClient, error: clientFetchError } = await supabase
      .from('clients')
      .select('id')
      .eq('email', clientEmail)
      .maybeSingle()

    if (clientFetchError) {
      console.error('Error buscando cliente:', clientFetchError)
      return {
        success: false,
        error: `Error buscando cliente: ${clientFetchError.message}`,
      }
    }

    if (existingClient) {
      clientId = existingClient.id

      // Actualizar información del cliente si cambió
      const { error: updateError } = await supabase
        .from('clients')
        .update({
          name: clientName,
          phone: clientPhone || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', clientId)

      if (updateError) {
        console.error('Error actualizando cliente:', updateError)
        // No fallar si solo falla la actualización, continuar con el ID existente
      }
    } else {
      // Crear nuevo cliente
      const { data: newClient, error: clientCreateError } = await supabase
        .from('clients')
        .insert({
          name: clientName,
          email: clientEmail,
          phone: clientPhone || null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .select()
        .single()

      if (clientCreateError) {
        console.error('Error creando cliente:', clientCreateError)
        console.error('Detalles del error:', {
          code: clientCreateError.code,
          message: clientCreateError.message,
          details: clientCreateError.details,
          hint: clientCreateError.hint,
        })
        return {
          success: false,
          error: `Error creando el cliente: ${clientCreateError.message || 'Error desconocido'}. Código: ${clientCreateError.code || 'N/A'}`,
        }
      }

      if (!newClient) {
        console.error('No se pudo crear el cliente: respuesta vacía')
        return {
          success: false,
          error: 'No se pudo crear el cliente. Por favor intenta nuevamente.',
        }
      }

      clientId = newClient.id
    }

    // 8. Crear la reserva
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .insert({
        artist_id: artistId,
        client_id: clientId,
        client_name: clientName,
        client_email: clientEmail,
        client_phone: clientPhone,
        booking_date: startTime,
        service_type: serviceType || 'Tatuaje',
        duration_minutes: durationMinutes, // Guardar en minutos como está en la BD
        fianza_monto: 0, // Los pagos se manejan después mediante enlace independiente
        fianza_pagada: false, // Se actualizará cuando se procese el pago
        payment_status: 'pending', // Se actualizará cuando se procese el pago
        booking_flow_id: flowId || null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (bookingError || !booking) {
      console.error('Error creando reserva:', bookingError)
      return {
        success: false,
        error: 'Error creando la reserva',
      }
    }

    console.log('✅ Reserva creada:', booking.id)

    // 9. Redirigir a página de éxito (los pagos se manejan después mediante enlace independiente)
    // Usar URL relativa para evitar problemas con puertos
    const bookingId = booking.id
    return {
      success: true,
      checkoutUrl: `/pago-exitoso?booking_id=${bookingId}&no_payment=true`,
    }
  } catch (error: any) {
    console.error('Error inesperado en initiateBookingFlow:', error)
    return {
      success: false,
      error: 'Error inesperado. Por favor intenta nuevamente.',
    }
  }
}

export async function initiateBooking(
  prevState: any,
  formData: FormData
): Promise<BookingResponse> {
  try {
    const supabase = await createClient()

    // 1. Extraer datos del formulario
    const artistId = formData.get('artist_id') as string
    const clientName = formData.get('client_name') as string
    const clientEmail = formData.get('client_email') as string
    const clientPhone = formData.get('client_phone') as string
    const bookingDate = formData.get('booking_date') as string
    const bookingTime = formData.get('booking_time') as string
    const serviceType = formData.get('service_type') as string
    const fianzaMonto = parseFloat(formData.get('fianza_monto') as string)

    // 2. Validaciones
    if (!artistId || !clientName || !clientEmail || !bookingDate || !bookingTime) {
      return {
        success: false,
        error: 'Todos los campos son requeridos',
      }
    }

    if (!clientEmail.includes('@')) {
      return {
        success: false,
        error: 'Email inválido',
      }
    }

    if (isNaN(fianzaMonto) || fianzaMonto <= 0) {
      return {
        success: false,
        error: 'El monto de la fianza debe ser mayor a 0',
      }
    }

    // 3. Verificar que el artista existe
    const { data: artist, error: artistError } = await supabase
      .from('tattoo_artists')
      .select('id, name, email')
      .eq('id', artistId)
      .single()

    if (artistError || !artist) {
      return {
        success: false,
        error: 'Tatuador no encontrado',
      }
    }

    // 4. Combinar fecha y hora
    const bookingDateTime = new Date(`${bookingDate}T${bookingTime}:00`)

    // Validar que la fecha es futura
    if (bookingDateTime <= new Date()) {
      return {
        success: false,
        error: 'La fecha de reserva debe ser futura',
      }
    }

    // 5. Verificar disponibilidad (que no haya conflicto)
    const startTime = bookingDateTime.toISOString()
    const endTime = new Date(bookingDateTime.getTime() + 2 * 60 * 60 * 1000).toISOString() // +2 horas

    const { data: conflicts, error: conflictError } = await supabase
      .from('bookings')
      .select('id')
      .eq('artist_id', artistId)
      .gte('booking_date', startTime)
      .lte('booking_date', endTime)
      .neq('payment_status', 'cancelled')

    if (conflictError) {
      console.error('Error verificando disponibilidad:', conflictError)
      return {
        success: false,
        error: 'Error verificando disponibilidad',
      }
    }

    if (conflicts && conflicts.length > 0) {
      return {
        success: false,
        error: 'Este horario ya no está disponible. Por favor selecciona otro.',
      }
    }

    // 6. Buscar o crear el cliente
    let clientId: string

    const { data: existingClient, error: clientFetchError } = await supabase
      .from('clients')
      .select('id')
      .eq('email', clientEmail)
      .single()

    if (existingClient) {
      clientId = existingClient.id

      // Actualizar información del cliente si cambió
      await supabase
        .from('clients')
        .update({
          name: clientName,
          phone: clientPhone,
          updated_at: new Date().toISOString(),
        })
        .eq('id', clientId)
    } else {
      // Crear nuevo cliente
      const { data: newClient, error: clientCreateError } = await supabase
        .from('clients')
        .insert({
          name: clientName,
          email: clientEmail,
          phone: clientPhone,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .select()
        .single()

      if (clientCreateError || !newClient) {
        console.error('Error creando cliente:', clientCreateError)
        return {
          success: false,
          error: 'Error creando el cliente',
        }
      }

      clientId = newClient.id
    }

    // 7. Crear la reserva (flujo legacy - duración por defecto 120 minutos = 2 horas)
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .insert({
        artist_id: artistId,
        client_id: clientId,
        client_name: clientName,
        client_email: clientEmail,
        client_phone: clientPhone,
        booking_date: startTime,
        service_type: serviceType || 'Tatuaje',
        duration_minutes: 120, // Duración por defecto para flujo legacy
        fianza_monto: fianzaMonto,
        fianza_pagada: false,
        payment_status: 'pending',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (bookingError || !booking) {
      console.error('Error creando reserva:', bookingError)
      return {
        success: false,
        error: 'Error creando la reserva',
      }
    }

    console.log('✅ Reserva creada:', booking.id)

    // 8. Crear sesión de Stripe Checkout
    const checkoutResponse = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/api/stripe/create-checkout-session`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          booking_id: booking.id,
        }),
      }
    )

    if (!checkoutResponse.ok) {
      const errorData = await checkoutResponse.json()
      console.error('Error creando sesión de Stripe:', errorData)

      // Eliminar la reserva si falla el checkout
      await supabase.from('bookings').delete().eq('id', booking.id)

      return {
        success: false,
        error: errorData.error || 'Error iniciando el proceso de pago',
      }
    }

    const { url: checkoutUrl } = await checkoutResponse.json()

    if (!checkoutUrl) {
      return {
        success: false,
        error: 'No se pudo obtener la URL de pago',
      }
    }

    // 9. Devolver la URL para que el cliente haga la redirección
    return {
      success: true,
      checkoutUrl: checkoutUrl,
    }
  } catch (error: any) {
    console.error('Error inesperado en initiateBooking:', error)
    return {
      success: false,
      error: 'Error inesperado. Por favor intenta nuevamente.',
    }
  }
}

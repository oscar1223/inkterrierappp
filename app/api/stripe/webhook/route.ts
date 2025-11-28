import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { createClient } from '@/lib/supabase-server'
import { sendPaymentNotifications } from '@/lib/email-service'
import { formatCurrency } from '@/lib/email'
import Stripe from 'stripe'

// Configuración para Next.js 14 App Router
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  // 1. Leer el body como texto sin parsear
  const body = await request.text()

  // 2. Obtener la firma del header
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    console.error('❌ No se encontró la firma de Stripe en los headers')
    return NextResponse.json(
      { error: 'Firma de webhook no encontrada' },
      { status: 400 }
    )
  }

  // 3. Verificar que existe la webhook secret
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  if (!webhookSecret) {
    console.error('❌ STRIPE_WEBHOOK_SECRET no está configurada')
    return NextResponse.json(
      { error: 'Configuración del webhook incorrecta' },
      { status: 500 }
    )
  }

  let event: Stripe.Event

  try {
    // 4. Verificar la firma y construir el evento de forma segura
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    console.log('✅ Firma del webhook verificada correctamente')
  } catch (err: any) {
    console.error('❌ Error verificando la firma del webhook:', err.message)
    return NextResponse.json(
      { error: `Error en la verificación de firma: ${err.message}` },
      { status: 400 }
    )
  }

  // 5. Procesar solo el evento checkout.session.completed
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session

    console.log('🎉 Evento checkout.session.completed recibido')
    console.log('📋 Session ID:', session.id)
    console.log('💰 Monto:', session.amount_total)
    console.log('📦 Metadatos:', session.metadata)

    try {
      // 6. Extraer el booking_id de los metadatos
      const bookingId = session.metadata?.booking_id

      if (!bookingId) {
        console.error('❌ No se encontró booking_id en los metadatos de la sesión')
        return NextResponse.json(
          { error: 'booking_id no encontrado en metadatos' },
          { status: 400 }
        )
      }

      // 7. Inicializar el cliente de Supabase
      const supabase = await createClient()

      // 8. Obtener el booking completo con información del artista y cliente
      const { data: booking, error: fetchError } = await supabase
        .from('bookings')
        .select(`
          *,
          tattoo_artists (
            id,
            name,
            email,
            commission_percentage
          )
        `)
        .eq('id', bookingId)
        .single()

      if (fetchError || !booking) {
        console.error('❌ Error obteniendo el booking:', fetchError)
        return NextResponse.json(
          { error: 'Booking no encontrado' },
          { status: 404 }
        )
      }

      // 9. Actualizar el booking en la base de datos
      const { data: updatedBooking, error: updateError } = await supabase
        .from('bookings')
        .update({
          fianza_pagada: true,
          payment_status: 'paid',
          stripe_payment_intent_id: session.payment_intent as string,
          paid_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', bookingId)
        .select()
        .single()

      if (updateError) {
        console.error('❌ Error actualizando el booking:', updateError)
        return NextResponse.json(
          { error: `Error actualizando booking: ${updateError.message}` },
          { status: 500 }
        )
      }

      console.log('✅ Booking actualizado exitosamente:', updatedBooking.id)

      // 10. Registrar el evento del webhook en una tabla de logs
      const { error: logError } = await supabase.from('payment_logs').insert({
        booking_id: bookingId,
        event_type: event.type,
        stripe_session_id: session.id,
        stripe_payment_intent_id: session.payment_intent as string,
        amount_total: session.amount_total,
        currency: session.currency,
        payment_status: session.payment_status,
        metadata: session.metadata,
        created_at: new Date().toISOString(),
      })

      if (logError) {
        console.warn('⚠️ Error registrando log de pago (no crítico):', logError.message)
        // No fallar si el log no se puede guardar
      }

      // 11. Enviar notificaciones por email
      if (booking.client_email && booking.tattoo_artists?.email) {
        console.log('📧 Enviando notificaciones por email...')

        const depositAmount = (session.amount_total || 0) / 100 // Convertir de centavos a pesos
        const artistCommission = booking.tattoo_artists.commission_percentage || 90
        const artistEarnings = depositAmount * (artistCommission / 100)

        const emailResults = await sendPaymentNotifications(
          {
            clientName: booking.client_name || 'Cliente',
            clientEmail: booking.client_email,
            bookingId: booking.id,
            artistName: booking.tattoo_artists.name,
            serviceType: booking.service_type || 'Servicio de Tatuaje',
            depositAmount,
            bookingDate: booking.booking_date,
          },
          {
            artistName: booking.tattoo_artists.name,
            artistEmail: booking.tattoo_artists.email,
            bookingId: booking.id,
            clientName: booking.client_name || 'Cliente',
            serviceType: booking.service_type || 'Servicio de Tatuaje',
            depositAmount,
            artistEarnings,
            bookingDate: booking.booking_date,
          }
        )

        if (emailResults.clientEmailSent) {
          console.log('✅ Email de confirmación enviado al cliente')
        }

        if (emailResults.artistEmailSent) {
          console.log('✅ Notificación enviada al artista')
        }

        if (emailResults.errors.length > 0) {
          console.error('⚠️ Errores al enviar emails:', emailResults.errors)
          // No fallar el webhook si los emails fallan
        }
      } else {
        console.warn('⚠️ No se pudieron enviar emails: faltan direcciones de email')
      }

      return NextResponse.json(
        { received: true, booking_id: bookingId },
        { status: 200 }
      )
    } catch (error: any) {
      console.error('❌ Error procesando el webhook:', error)
      return NextResponse.json(
        { error: 'Error procesando el webhook' },
        { status: 500 }
      )
    }
  }

  // 11. Otros eventos de Stripe (opcional: manejar más eventos)
  switch (event.type) {
    case 'payment_intent.succeeded':
      console.log('💳 PaymentIntent succeeded:', event.data.object.id)
      break

    case 'payment_intent.payment_failed':
      console.log('❌ PaymentIntent failed:', event.data.object.id)
      // Aquí podrías marcar el booking como "payment_failed"
      break

    case 'charge.refunded':
      console.log('💸 Charge refunded:', event.data.object.id)
      // Aquí podrías manejar reembolsos
      break

    default:
      console.log(`ℹ️ Evento no manejado: ${event.type}`)
  }

  // 12. Responder con 200 para confirmar recepción
  return NextResponse.json(
    { received: true },
    { status: 200 }
  )
}

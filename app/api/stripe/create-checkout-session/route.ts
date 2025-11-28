import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import { stripe, calculatePlatformFee, toStripeAmount } from '@/lib/stripe'

export async function POST(request: NextRequest) {
  try {
    // 1. Obtener el booking_id del body
    const body = await request.json()
    const { booking_id } = body

    if (!booking_id) {
      return NextResponse.json(
        { error: 'booking_id es requerido' },
        { status: 400 }
      )
    }

    // 2. Inicializar Supabase (SIN verificar autenticación - página pública)
    const supabase = await createClient()

    // 3. Consultar la tabla bookings para obtener el monto de fianza, artist_id y email del cliente
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .select('id, fianza_monto, artist_id, client_name, client_email, service_type')
      .eq('id', booking_id)
      .single()

    if (bookingError || !booking) {
      console.error('Error fetching booking:', bookingError)
      return NextResponse.json(
        { error: 'Reserva no encontrada' },
        { status: 404 }
      )
    }

    // Si el monto es 0, usar monto por defecto (permite pagos posteriores)
    const defaultFianza = 500 // $500 MXN
    let depositAmount = parseFloat(booking.fianza_monto?.toString() || '0')
    
    if (depositAmount <= 0) {
      depositAmount = defaultFianza
      // Actualizar el booking con el monto por defecto
      await supabase
        .from('bookings')
        .update({
          fianza_monto: depositAmount,
          updated_at: new Date().toISOString(),
        })
        .eq('id', booking_id)
    }

    // 4. Consultar la tabla tattoo_artists para obtener nombre del artista
    const { data: artist, error: artistError } = await supabase
      .from('tattoo_artists')
      .select('id, name')
      .eq('id', booking.artist_id)
      .single()

    if (artistError || !artist) {
      console.error('Error fetching artist:', artistError)
      return NextResponse.json(
        { error: 'Tatuador no encontrado' },
        { status: 404 }
      )
    }

    // 5. Calcular monto (convertir a centavos para Stripe)
    const stripeAmount = toStripeAmount(depositAmount)

    // 6. Crear la sesión de Checkout de Stripe (modo simple - sin Connect)
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'mxn',
            product_data: {
              name: `Fianza - ${booking.service_type || 'Servicio de Tatuaje'}`,
              description: `Reserva para: ${booking.client_name || 'Cliente'} | Tatuador: ${artist.name}`,
            },
            unit_amount: stripeAmount,
          },
          quantity: 1,
        },
      ],
      // Metadatos para el webhook
      payment_intent_data: {
        metadata: {
          booking_id: booking.id,
          artist_id: artist.id,
          client_name: booking.client_name,
          client_email: booking.client_email,
        },
      },
      metadata: {
        booking_id: booking.id,
        artist_id: artist.id,
        deposit_amount: depositAmount.toString(),
      },
      // URLs de redirección
      success_url: `${request.nextUrl.origin}/pago-exitoso?booking_id=${booking_id}`,
      cancel_url: `${request.nextUrl.origin}/pago-cancelado?booking_id=${booking_id}`,
      // Configuración adicional
      billing_address_collection: 'required',
      customer_email: booking.client_email || undefined,
      locale: 'es',
      expires_at: Math.floor(Date.now() / 1000) + (30 * 60), // Expira en 30 minutos
    })

    // 7. Opcional: Actualizar el booking con el session_id
    await supabase
      .from('bookings')
      .update({
        stripe_checkout_session_id: session.id,
        payment_status: 'pending',
        updated_at: new Date().toISOString(),
      })
      .eq('id', booking_id)

    // 8. Responder con la URL de la sesión
    return NextResponse.json({
      url: session.url,
      session_id: session.id,
    })

  } catch (error: any) {
    console.error('Error creating checkout session:', error)

    // Manejo específico de errores de Stripe
    if (error.type === 'StripeInvalidRequestError') {
      return NextResponse.json(
        { error: `Error de Stripe: ${error.message}` },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Error al crear la sesión de pago' },
      { status: 500 }
    )
  }
}

import {
  resend,
  FROM_EMAIL,
  formatCurrency,
  formatDate,
  type PaymentConfirmationData,
  type ArtistNotificationData,
} from './email'
import PaymentConfirmationEmail from '@/emails/PaymentConfirmation'
import ArtistNotificationEmail from '@/emails/ArtistNotification'

/**
 * Envía email de confirmación de pago al cliente
 */
export async function sendPaymentConfirmationEmail(
  data: PaymentConfirmationData
): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: data.clientEmail,
      subject: '✓ Confirmación de Pago - InkTerrier',
      react: PaymentConfirmationEmail({
        clientName: data.clientName,
        bookingId: data.bookingId,
        artistName: data.artistName,
        serviceType: data.serviceType,
        depositAmount: formatCurrency(data.depositAmount),
        bookingDate: data.bookingDate ? formatDate(data.bookingDate) : 'Fecha pendiente',
      }),
    })

    if (error) {
      console.error('Error enviando email de confirmación al cliente:', error)
      return { success: false, error: error.message }
    }

    console.log(`✅ Email de confirmación enviado a: ${data.clientEmail}`)
    return { success: true }
  } catch (error: any) {
    console.error('Error inesperado enviando email al cliente:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Envía notificación de nueva reserva al tatuador
 */
export async function sendArtistNotificationEmail(
  data: ArtistNotificationData
): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: data.artistEmail,
      subject: '🎨 Nueva Reserva con Fianza Pagada - InkTerrier',
      react: ArtistNotificationEmail({
        artistName: data.artistName,
        bookingId: data.bookingId,
        clientName: data.clientName,
        serviceType: data.serviceType,
        depositAmount: formatCurrency(data.depositAmount),
        artistEarnings: formatCurrency(data.artistEarnings),
        bookingDate: data.bookingDate ? formatDate(data.bookingDate) : 'Fecha pendiente',
      }),
    })

    if (error) {
      console.error('Error enviando notificación al artista:', error)
      return { success: false, error: error.message }
    }

    console.log(`✅ Notificación enviada al artista: ${data.artistEmail}`)
    return { success: true }
  } catch (error: any) {
    console.error('Error inesperado enviando email al artista:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Envía ambos emails (cliente y artista) en paralelo
 */
export async function sendPaymentNotifications(
  clientData: PaymentConfirmationData,
  artistData: ArtistNotificationData
): Promise<{
  clientEmailSent: boolean
  artistEmailSent: boolean
  errors: string[]
}> {
  const [clientResult, artistResult] = await Promise.allSettled([
    sendPaymentConfirmationEmail(clientData),
    sendArtistNotificationEmail(artistData),
  ])

  const errors: string[] = []

  const clientEmailSent =
    clientResult.status === 'fulfilled' && clientResult.value.success

  const artistEmailSent =
    artistResult.status === 'fulfilled' && artistResult.value.success

  if (!clientEmailSent) {
    const error =
      clientResult.status === 'fulfilled'
        ? clientResult.value.error
        : clientResult.reason
    errors.push(`Error enviando email al cliente: ${error}`)
  }

  if (!artistEmailSent) {
    const error =
      artistResult.status === 'fulfilled'
        ? artistResult.value.error
        : artistResult.reason
    errors.push(`Error enviando email al artista: ${error}`)
  }

  return {
    clientEmailSent,
    artistEmailSent,
    errors,
  }
}

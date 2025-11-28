import { Resend } from 'resend'

// Lazy initialization para evitar errores en build time
let resendInstance: Resend | null = null

function getResendApiKey(): string {
  const key = process.env.RESEND_API_KEY
  if (!key) {
    throw new Error('RESEND_API_KEY no está configurada en las variables de entorno')
  }
  return key
}

function getResendInstance(): Resend {
  if (!resendInstance) {
    resendInstance = new Resend(getResendApiKey())
  }
  return resendInstance
}

// Export para compatibilidad con código existente
export const resend = new Proxy({} as Resend, {
  get(_target, prop) {
    return (getResendInstance() as any)[prop]
  },
})

// Email de origen configurado
export const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'InkTerrier <noreply@inkterrier.com>'

// Tipos para los datos de email
export type PaymentConfirmationData = {
  clientName: string
  clientEmail: string
  bookingId: string
  artistName: string
  serviceType: string
  depositAmount: number
  bookingDate?: string
}

export type ArtistNotificationData = {
  artistName: string
  artistEmail: string
  bookingId: string
  clientName: string
  serviceType: string
  depositAmount: number
  bookingDate?: string
  artistEarnings: number // Monto después de la comisión
}

// Función helper para formatear moneda
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(amount)
}

// Función helper para formatear fecha
export const formatDate = (dateString: string): string => {
  return new Intl.DateTimeFormat('es-MX', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date(dateString))
}

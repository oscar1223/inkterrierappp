import Stripe from 'stripe'

// Lazy initialization para evitar errores en build time
// La validación se hará cuando realmente se use Stripe
let stripeInstance: Stripe | null = null

function getStripeSecretKey(): string {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) {
    throw new Error('STRIPE_SECRET_KEY no está configurada en las variables de entorno')
  }
  return key
}

function getStripeInstance(): Stripe {
  if (!stripeInstance) {
    stripeInstance = new Stripe(getStripeSecretKey(), {
      apiVersion: '2023-10-16',
      typescript: true,
      // Útil para debugging en desarrollo
      appInfo: {
        name: 'InkTerrier CRM',
        version: '1.0.0',
      },
    })
  }
  return stripeInstance
}

// Export para compatibilidad con código existente
// La validación se hará cuando se acceda a cualquier propiedad
export const stripe = new Proxy({} as Stripe, {
  get(_target, prop) {
    return (getStripeInstance() as any)[prop]
  },
})

// Constantes útiles para la aplicación
export const PLATFORM_FEE_PERCENTAGE = 10 // 10% de comisión de la plataforma
export const calculatePlatformFee = (amount: number): number => {
  return Math.round(amount * (PLATFORM_FEE_PERCENTAGE / 100))
}

// Helper para formatear montos de Stripe (centavos) a pesos
export const formatStripeCurrency = (amountInCents: number): string => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(amountInCents / 100)
}

// Helper para convertir pesos a centavos (formato de Stripe)
export const toStripeAmount = (amountInPesos: number): number => {
  return Math.round(amountInPesos * 100)
}

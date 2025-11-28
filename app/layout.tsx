import type { Metadata } from 'next'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://inkterrier.com'

export const metadata: Metadata = {
  title: {
    default: 'InkTerrier - CRM para Estudios de Tatuajes',
    template: '%s | InkTerrier',
  },
  description: 'Plataforma CRM profesional para gestión de estudios de tatuajes y tatuadores. Reservas, pagos, consentimientos y más.',
  keywords: ['tatuajes', 'CRM', 'estudio de tatuajes', 'reservas', 'tatuadores', 'gestión de citas'],
  authors: [{ name: 'InkTerrier' }],
  creator: 'InkTerrier',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: siteUrl,
    siteName: 'InkTerrier',
    title: 'InkTerrier - CRM para Estudios de Tatuajes',
    description: 'Plataforma CRM profesional para gestión de estudios de tatuajes y tatuadores',
    images: [
      {
        url: `${siteUrl}/logo.svg`,
        width: 1200,
        height: 630,
        alt: 'InkTerrier Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InkTerrier - CRM para Estudios de Tatuajes',
    description: 'Plataforma CRM profesional para gestión de estudios de tatuajes',
    images: [`${siteUrl}/logo.svg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}


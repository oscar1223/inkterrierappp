import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Hr,
  Row,
  Column,
} from '@react-email/components'
import * as React from 'react'

interface ArtistNotificationEmailProps {
  artistName: string
  bookingId: string
  clientName: string
  serviceType: string
  depositAmount: string
  artistEarnings: string
  bookingDate?: string
}

export const ArtistNotificationEmail = ({
  artistName = 'Tatuador',
  bookingId = 'XXX-XXX',
  clientName = 'Cliente',
  serviceType = 'Tatuaje',
  depositAmount = '$500',
  artistEarnings = '$450',
  bookingDate = 'Fecha pendiente',
}: ArtistNotificationEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Nueva reserva confirmada - InkTerrier</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Heading style={h1}>InkTerrier</Heading>
            <Text style={tagline}>Panel de Artista</Text>
          </Section>

          {/* Notification Badge */}
          <Section style={notificationBadge}>
            <Text style={notificationIcon}>🎨</Text>
            <Heading as="h2" style={h2}>
              Nueva Reserva Confirmada
            </Heading>
          </Section>

          {/* Main Content */}
          <Section style={content}>
            <Text style={text}>
              Hola <strong>{artistName}</strong>,
            </Text>
            <Text style={text}>
              Has recibido una nueva reserva con fianza pagada. El cliente está esperando tu
              confirmación.
            </Text>

            {/* Booking Details */}
            <Section style={detailsBox}>
              <Heading as="h3" style={h3}>
                Detalles de la Reserva
              </Heading>

              <Hr style={hr} />

              <Row style={detailRow}>
                <Column style={detailLabel}>ID de Reserva:</Column>
                <Column style={detailValue}>{bookingId}</Column>
              </Row>

              <Row style={detailRow}>
                <Column style={detailLabel}>Cliente:</Column>
                <Column style={detailValue}>{clientName}</Column>
              </Row>

              <Row style={detailRow}>
                <Column style={detailLabel}>Servicio:</Column>
                <Column style={detailValue}>{serviceType}</Column>
              </Row>

              {bookingDate !== 'Fecha pendiente' && (
                <Row style={detailRow}>
                  <Column style={detailLabel}>Fecha de Cita:</Column>
                  <Column style={detailValue}>{bookingDate}</Column>
                </Row>
              )}

              <Hr style={hr} />

              <Row style={detailRow}>
                <Column style={detailLabel}>Fianza Total:</Column>
                <Column style={detailValue}>{depositAmount}</Column>
              </Row>

              <Row style={detailRow}>
                <Column style={detailLabel}>Tus Ganancias:</Column>
                <Column style={earningsHighlight}>{artistEarnings}</Column>
              </Row>

              <Text style={commissionNote}>
                * Después de la comisión de plataforma del 10%
              </Text>
            </Section>

            {/* Action Items */}
            <Section style={actionBox}>
              <Heading as="h3" style={h3}>
                Próximas Acciones
              </Heading>
              <Text style={text}>
                ✓ Contacta al cliente para confirmar los detalles finales
              </Text>
              <Text style={text}>
                ✓ Revisa tu agenda y confirma la fecha de la cita
              </Text>
              <Text style={text}>
                ✓ Prepara los diseños y materiales necesarios
              </Text>
            </Section>

            {/* Payment Info */}
            <Section style={infoBox}>
              <Heading as="h3" style={h3}>
                Información de Pago
              </Heading>
              <Text style={text}>
                La fianza se transferirá automáticamente a tu cuenta de Stripe Connect
                vinculada. El pago estará disponible según los términos de tu configuración de
                Stripe.
              </Text>
            </Section>

            <Text style={signature}>
              ¡Éxito con tu próximo trabajo!
              <br />
              <strong>El equipo de InkTerrier</strong>
            </Text>
          </Section>

          {/* Footer */}
          <Section style={footer}>
            <Hr style={hr} />
            <Text style={footerText}>
              Este email fue enviado desde InkTerrier - Plataforma CRM para Estudios de Tatuajes
            </Text>
            <Text style={footerText}>
              Gestiona tus reservas desde tu dashboard: dashboard.inkterrier.com
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default ArtistNotificationEmail

// Estilos
const main = {
  backgroundColor: '#f6f9fc',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
}

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
  maxWidth: '600px',
}

const header = {
  padding: '32px 20px',
  textAlign: 'center' as const,
  backgroundColor: '#0ea5e9',
}

const h1 = {
  color: '#ffffff',
  fontSize: '32px',
  fontWeight: 'bold',
  margin: '0 0 8px',
}

const tagline = {
  color: '#bae6fd',
  fontSize: '14px',
  margin: '0',
}

const notificationBadge = {
  textAlign: 'center' as const,
  padding: '32px 20px 24px',
}

const notificationIcon = {
  fontSize: '64px',
  margin: '0',
}

const h2 = {
  color: '#1e293b',
  fontSize: '24px',
  fontWeight: 'bold',
  margin: '16px 0 0',
}

const h3 = {
  color: '#1e293b',
  fontSize: '18px',
  fontWeight: 'bold',
  margin: '0 0 16px',
}

const content = {
  padding: '0 40px',
}

const text = {
  color: '#475569',
  fontSize: '16px',
  lineHeight: '24px',
  margin: '0 0 16px',
}

const detailsBox = {
  backgroundColor: '#f8fafc',
  borderRadius: '8px',
  padding: '24px',
  margin: '24px 0',
}

const detailRow = {
  marginBottom: '12px',
}

const detailLabel = {
  color: '#64748b',
  fontSize: '14px',
  width: '45%',
}

const detailValue = {
  color: '#1e293b',
  fontSize: '14px',
  fontWeight: '500' as const,
}

const earningsHighlight = {
  color: '#10b981',
  fontSize: '18px',
  fontWeight: 'bold' as const,
}

const commissionNote = {
  color: '#94a3b8',
  fontSize: '12px',
  fontStyle: 'italic' as const,
  margin: '12px 0 0',
}

const actionBox = {
  backgroundColor: '#fff7ed',
  borderLeft: '4px solid #f59e0b',
  borderRadius: '4px',
  padding: '20px',
  margin: '24px 0',
}

const infoBox = {
  backgroundColor: '#f0fdf4',
  borderLeft: '4px solid #10b981',
  borderRadius: '4px',
  padding: '20px',
  margin: '24px 0',
}

const signature = {
  color: '#475569',
  fontSize: '16px',
  lineHeight: '24px',
  margin: '32px 0 0',
}

const hr = {
  borderColor: '#e2e8f0',
  margin: '20px 0',
}

const footer = {
  padding: '0 40px',
  marginTop: '32px',
}

const footerText = {
  color: '#94a3b8',
  fontSize: '12px',
  lineHeight: '18px',
  margin: '8px 0',
  textAlign: 'center' as const,
}

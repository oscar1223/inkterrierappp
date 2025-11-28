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

interface PaymentConfirmationEmailProps {
  clientName: string
  bookingId: string
  artistName: string
  serviceType: string
  depositAmount: string
  bookingDate?: string
}

export const PaymentConfirmationEmail = ({
  clientName = 'Cliente',
  bookingId = 'XXX-XXX',
  artistName = 'Tatuador',
  serviceType = 'Tatuaje',
  depositAmount = '$500',
  bookingDate = 'Fecha pendiente',
}: PaymentConfirmationEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Confirmación de pago de fianza - InkTerrier</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Heading style={h1}>InkTerrier</Heading>
            <Text style={tagline}>Tu plataforma de tatuajes</Text>
          </Section>

          {/* Success Badge */}
          <Section style={successBadge}>
            <Text style={successIcon}>✓</Text>
            <Heading as="h2" style={h2}>
              ¡Pago Confirmado!
            </Heading>
          </Section>

          {/* Main Content */}
          <Section style={content}>
            <Text style={text}>
              Hola <strong>{clientName}</strong>,
            </Text>
            <Text style={text}>
              Tu pago de fianza ha sido procesado exitosamente. Ya tienes tu cita confirmada.
            </Text>

            {/* Payment Details */}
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
                <Column style={detailLabel}>Tatuador:</Column>
                <Column style={detailValue}>{artistName}</Column>
              </Row>

              <Row style={detailRow}>
                <Column style={detailLabel}>Servicio:</Column>
                <Column style={detailValue}>{serviceType}</Column>
              </Row>

              <Row style={detailRow}>
                <Column style={detailLabel}>Fianza Pagada:</Column>
                <Column style={detailValueHighlight}>{depositAmount}</Column>
              </Row>

              {bookingDate !== 'Fecha pendiente' && (
                <Row style={detailRow}>
                  <Column style={detailLabel}>Fecha de Cita:</Column>
                  <Column style={detailValue}>{bookingDate}</Column>
                </Row>
              )}
            </Section>

            {/* Next Steps */}
            <Section style={infoBox}>
              <Heading as="h3" style={h3}>
                Próximos Pasos
              </Heading>
              <Text style={text}>
                • El tatuador se pondrá en contacto contigo para confirmar los detalles finales
              </Text>
              <Text style={text}>
                • Tu fianza será descontada del precio total del servicio
              </Text>
              <Text style={text}>
                • Recuerda llegar 10 minutos antes de tu cita
              </Text>
            </Section>

            <Text style={text}>
              Si tienes alguna pregunta, no dudes en contactarnos.
            </Text>

            <Text style={signature}>
              Saludos,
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
              Si no realizaste este pago, por favor contáctanos inmediatamente.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

export default PaymentConfirmationEmail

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
  backgroundColor: '#7c3aed',
}

const h1 = {
  color: '#ffffff',
  fontSize: '32px',
  fontWeight: 'bold',
  margin: '0 0 8px',
}

const tagline = {
  color: '#e9d5ff',
  fontSize: '14px',
  margin: '0',
}

const successBadge = {
  textAlign: 'center' as const,
  padding: '32px 20px 24px',
}

const successIcon = {
  fontSize: '64px',
  margin: '0',
  color: '#10b981',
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
  width: '40%',
}

const detailValue = {
  color: '#1e293b',
  fontSize: '14px',
  fontWeight: '500' as const,
}

const detailValueHighlight = {
  color: '#7c3aed',
  fontSize: '16px',
  fontWeight: 'bold' as const,
}

const infoBox = {
  backgroundColor: '#eff6ff',
  borderLeft: '4px solid #3b82f6',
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

/**
 * Utilidades de validación y sanitización
 */

/**
 * Valida formato de email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email.trim())
}

/**
 * Valida formato de UUID
 */
export function isValidUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  return uuidRegex.test(uuid.trim())
}

/**
 * Valida formato de fecha (YYYY-MM-DD)
 */
export function isValidDate(dateString: string): boolean {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/
  if (!dateRegex.test(dateString)) return false

  const date = new Date(dateString)
  return date instanceof Date && !isNaN(date.getTime())
}

/**
 * Valida formato de hora (HH:MM)
 */
export function isValidTime(timeString: string): boolean {
  const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/
  return timeRegex.test(timeString)
}

/**
 * Valida formato de teléfono
 */
export function isValidPhone(phone: string): boolean {
  // Permite números, espacios, guiones, paréntesis y signo +
  const phoneRegex = /^[\d\s\-\+\(\)]+$/
  return phoneRegex.test(phone.trim()) && phone.trim().length >= 10
}

/**
 * Sanitiza string removiendo caracteres peligrosos
 */
export function sanitizeString(input: string, maxLength?: number): string {
  let sanitized = input.trim().replace(/[<>]/g, '')
  
  if (maxLength && sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength)
  }
  
  return sanitized
}

/**
 * Sanitiza email
 */
export function sanitizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

/**
 * Valida longitud de string
 */
export function validateLength(
  value: string,
  min: number,
  max: number,
  fieldName: string
): { valid: boolean; error?: string } {
  if (value.length < min) {
    return {
      valid: false,
      error: `${fieldName} debe tener al menos ${min} caracteres`,
    }
  }

  if (value.length > max) {
    return {
      valid: false,
      error: `${fieldName} no puede tener más de ${max} caracteres`,
    }
  }

  return { valid: true }
}

/**
 * Valida que una fecha sea futura
 */
export function isFutureDate(date: Date): boolean {
  return date > new Date()
}

/**
 * Valida que una fecha no sea muy lejana (máximo 1 año)
 */
export function isWithinYear(date: Date): boolean {
  const maxDate = new Date()
  maxDate.setFullYear(maxDate.getFullYear() + 1)
  return date <= maxDate
}


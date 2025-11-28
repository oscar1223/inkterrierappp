/**
 * Sistema de logging estructurado
 * En desarrollo: console.log
 * En producción: enviar a servicio de logging (Sentry, etc.)
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug'

interface LogEntry {
  timestamp: string
  level: LogLevel
  message: string
  data?: any
  error?: {
    message?: string
    stack?: string
    code?: string
  }
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === 'development'

  private formatLog(level: LogLevel, message: string, data?: any): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...(data && { data }),
    }
  }

  private formatError(error: Error | any): LogEntry['error'] {
    return {
      message: error?.message,
      stack: error?.stack,
      code: error?.code,
    }
  }

  private output(entry: LogEntry) {
    if (this.isDevelopment) {
      // En desarrollo, usar console con colores
      const emoji = {
        info: 'ℹ️',
        warn: '⚠️',
        error: '❌',
        debug: '🔍',
      }[entry.level]

      console[entry.level === 'debug' ? 'log' : entry.level](
        `${emoji} [${entry.level.toUpperCase()}] ${entry.message}`,
        entry.data || entry.error || ''
      )
    } else {
      // En producción, enviar a servicio de logging
      // TODO: Integrar con Sentry o servicio de logging
      if (entry.level === 'error') {
        // Enviar errores críticos a servicio de monitoreo
        // Sentry.captureException(new Error(entry.message), { extra: entry.data })
      }
    }
  }

  info(message: string, data?: any) {
    this.output(this.formatLog('info', message, data))
  }

  warn(message: string, data?: any) {
    this.output(this.formatLog('warn', message, data))
  }

  error(message: string, error?: Error | any, data?: any) {
    const entry = this.formatLog('error', message, data)
    if (error) {
      entry.error = this.formatError(error)
    }
    this.output(entry)
  }

  debug(message: string, data?: any) {
    if (this.isDevelopment) {
      this.output(this.formatLog('debug', message, data))
    }
  }
}

export const logger = new Logger()


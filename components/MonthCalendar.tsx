'use client'

import { useState } from 'react'
import { DayAvailability, getDayName } from '@/lib/availability'

type MonthCalendarProps = {
  availability: DayAvailability[]
  onSelectDate: (date: string) => void
  selectedDate?: string
}

export default function MonthCalendar({
  availability,
  onSelectDate,
  selectedDate,
}: MonthCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  // Obtener el primer día del mes y el último día
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1)
  const lastDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0)
  
  // Obtener el primer día de la semana del mes (0 = Domingo, 1 = Lunes, etc.)
  const firstDayOfWeek = firstDayOfMonth.getDay()
  
  // Ajustar para que la semana empiece en lunes (1)
  const adjustedFirstDay = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1
  
  // Crear un mapa de fechas disponibles
  const availableDatesMap = new Map(
    availability.map(day => [day.date, day.slots.filter(slot => slot.available).length > 0])
  )

  // Generar todos los días del mes
  const daysInMonth: Array<{ date: Date; isCurrentMonth: boolean; hasAvailability: boolean }> = []
  
  // Días del mes anterior (para completar la primera semana)
  for (let i = adjustedFirstDay - 1; i >= 0; i--) {
    const date = new Date(firstDayOfMonth)
    date.setDate(date.getDate() - i - 1)
    daysInMonth.push({
      date,
      isCurrentMonth: false,
      hasAvailability: false,
    })
  }
  
  // Días del mes actual
  for (let day = 1; day <= lastDayOfMonth.getDate(); day++) {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    // Crear string de fecha usando componentes locales para evitar problemas de zona horaria
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const dayStr = String(date.getDate()).padStart(2, '0')
    const dateString = `${year}-${month}-${dayStr}`
    daysInMonth.push({
      date,
      isCurrentMonth: true,
      hasAvailability: availableDatesMap.get(dateString) || false,
    })
  }
  
  // Días del mes siguiente (para completar la última semana)
  const remainingDays = 42 - daysInMonth.length // 6 semanas * 7 días = 42
  for (let day = 1; day <= remainingDays; day++) {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, day)
    daysInMonth.push({
      date,
      isCurrentMonth: false,
      hasAvailability: false,
    })
  }

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  const today = new Date()
  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString()
  }

  const isSelected = (date: Date) => {
    if (!selectedDate) return false
    // Crear string de fecha usando componentes locales para comparar correctamente
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const dateString = `${year}-${month}-${day}`
    return dateString === selectedDate
  }

  const handleDateClick = (date: Date, hasAvailability: boolean) => {
    if (!hasAvailability || !date) return
    // Crear string de fecha usando componentes locales para evitar problemas de zona horaria
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const dateString = `${year}-${month}-${day}`
    onSelectDate(dateString)
  }

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ]

  const weekDays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

  return (
    <div className="w-full">
      {/* Header del calendario */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={goToPreviousMonth}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Mes anterior"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <h2 className="text-lg font-semibold text-gray-900">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h2>

        <button
          onClick={goToNextMonth}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Mes siguiente"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Días de la semana */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Grid de días */}
      <div className="grid grid-cols-7 gap-1">
        {daysInMonth.map((dayInfo, index) => {
          const { date, isCurrentMonth, hasAvailability } = dayInfo
          // Crear string de fecha usando componentes locales para evitar problemas de zona horaria
          const year = date.getFullYear()
          const month = String(date.getMonth() + 1).padStart(2, '0')
          const dayStr = String(date.getDate()).padStart(2, '0')
          const dateString = `${year}-${month}-${dayStr}`
          const dayIsToday = isToday(date)
          const dayIsSelected = isSelected(date)

          return (
            <button
              key={`${dateString}-${index}`}
              onClick={() => handleDateClick(date, hasAvailability)}
              disabled={!hasAvailability || !isCurrentMonth}
              className={`aspect-square p-2 rounded-lg text-sm font-medium transition-all ${
                !isCurrentMonth 
                  ? 'text-gray-300 cursor-not-allowed' 
                  : !hasAvailability
                  ? 'text-gray-400 bg-gray-50 cursor-not-allowed'
                  : dayIsSelected
                  ? 'bg-blue-600 text-white shadow-md'
                  : dayIsToday
                  ? 'bg-blue-50 text-blue-600 border-2 border-blue-200 hover:bg-blue-100'
                  : 'text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-300 border border-transparent'
              }`}
            >
              <div className="flex flex-col items-center justify-center h-full">
                <span>{date.getDate()}</span>
                {dayIsToday && !dayIsSelected && (
                  <span className="text-[10px] mt-0.5">Hoy</span>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Leyenda */}
      <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-blue-600"></div>
          <span>Seleccionado</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-blue-50 border-2 border-blue-200"></div>
          <span>Hoy</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-gray-50"></div>
          <span>No disponible</span>
        </div>
      </div>
    </div>
  )
}


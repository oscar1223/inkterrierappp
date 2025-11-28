'use client'

import { useState } from 'react'
import { DayAvailability, formatDateSpanish, getDayName } from '@/lib/availability'

type AvailabilityCalendarProps = {
  availability: DayAvailability[]
  onSelectSlot: (date: string, time: string) => void
  selectedDate?: string
  selectedTime?: string
}

export default function AvailabilityCalendar({
  availability,
  onSelectSlot,
  selectedDate,
  selectedTime,
}: AvailabilityCalendarProps) {
  const [currentWeekStart, setCurrentWeekStart] = useState(0)
  const daysPerPage = 7

  // Obtener días de la semana actual
  const currentDays = availability.slice(currentWeekStart, currentWeekStart + daysPerPage)

  const goToNextWeek = () => {
    if (currentWeekStart + daysPerPage < availability.length) {
      setCurrentWeekStart(currentWeekStart + daysPerPage)
    }
  }

  const goToPreviousWeek = () => {
    if (currentWeekStart > 0) {
      setCurrentWeekStart(Math.max(0, currentWeekStart - daysPerPage))
    }
  }

  // Encontrar el día seleccionado para mostrar sus slots
  const selectedDay = selectedDate 
    ? availability.find(day => day.date === selectedDate)
    : null

  return (
    <div className="w-full">
      {/* Navegación minimalista */}
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <button
          onClick={goToPreviousWeek}
          disabled={currentWeekStart === 0}
          className="p-2 -ml-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Semana anterior"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="text-sm font-medium text-gray-900">
          {currentDays.length > 0 && (
            <>
              {new Date(currentDays[0].date).toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })}
            </>
          )}
        </div>

        <button
          onClick={goToNextWeek}
          disabled={currentWeekStart + daysPerPage >= availability.length}
          className="p-2 -mr-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Semana siguiente"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Grid de días - estilo Calendly */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6">
        {currentDays.map((day) => {
          const date = new Date(day.date)
          const availableSlots = day.slots.filter((slot) => slot.available)
          const hasAvailability = availableSlots.length > 0
          const isSelected = selectedDate === day.date
          const isToday = date.toDateString() === new Date().toDateString()

          return (
            <div
              key={day.date}
              className={`border rounded-lg p-4 sm:p-5 transition-all ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : hasAvailability
                  ? 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                  : 'border-gray-100 bg-gray-50 opacity-50'
              }`}
            >
              {/* Encabezado del día */}
              <div className="mb-4">
                <div className="text-xs text-gray-500 uppercase font-medium mb-1">
                  {getDayName(date)}
                </div>
                <div className={`text-lg font-semibold ${
                  isToday ? 'text-blue-600' : 'text-gray-900'
                }`}>
                  {date.getDate()}
                </div>
                {isToday && (
                  <div className="text-xs text-blue-600 font-medium mt-1">Hoy</div>
                )}
              </div>

              {/* Slots de tiempo - solo mostrar si hay disponibilidad */}
              {hasAvailability && (
                <div className="space-y-2">
                  {availableSlots.slice(0, 3).map((slot) => {
                    const isSlotSelected = isSelected && selectedTime === slot.time

                    return (
                      <button
                        key={slot.time}
                        onClick={() => onSelectSlot(day.date, slot.time)}
                        className={`w-full px-4 py-2.5 text-sm font-medium rounded-md transition-all ${
                          isSlotSelected
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50'
                        }`}
                      >
                        {slot.time}
                      </button>
                    )
                  })}
                  {availableSlots.length > 3 && (
                    <button
                      onClick={() => onSelectSlot(day.date, availableSlots[0].time)}
                      className="w-full px-4 py-2 text-xs text-gray-500 hover:text-blue-600"
                    >
                      +{availableSlots.length - 3} más
                    </button>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Mostrar todos los slots del día seleccionado */}
      {selectedDate && selectedDay && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-900 mb-1">
              Horarios disponibles el {new Date(selectedDate).toLocaleDateString('es-MX', { 
                weekday: 'long', 
                day: 'numeric', 
                month: 'long' 
              })}
            </h3>
            <p className="text-xs text-gray-500">Selecciona un horario</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
            {selectedDay.slots
              .filter(slot => slot.available)
              .map((slot) => {
                const isSlotSelected = selectedTime === slot.time

                return (
                  <button
                    key={slot.time}
                    onClick={() => onSelectSlot(selectedDate, slot.time)}
                    className={`px-4 py-3 text-sm font-medium rounded-lg transition-all active:scale-95 ${
                      isSlotSelected
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 active:bg-blue-100'
                    }`}
                  >
                    {slot.time}
                  </button>
                )
              })}
          </div>
        </div>
      )}
    </div>
  )
}

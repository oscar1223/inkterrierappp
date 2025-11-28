'use client'

type TimeSelectorProps = {
  availableSlots: Array<{ time: string; available: boolean }>
  selectedTime?: string
  onSelectTime: (time: string) => void
  selectedDate: string
}

export default function TimeSelector({
  availableSlots,
  selectedTime,
  onSelectTime,
  selectedDate,
}: TimeSelectorProps) {
  const availableTimes = availableSlots
    .filter(slot => slot.available)
    .map(slot => slot.time)
    .sort()

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    })
  }

  if (availableTimes.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
        <p className="text-yellow-800 text-sm">
          No hay horarios disponibles para esta fecha. Por favor selecciona otro día.
        </p>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-gray-900 mb-1">
          Selecciona una hora
        </h3>
        <p className="text-sm text-gray-500">
          {formatDate(selectedDate)}
        </p>
      </div>

      <div className="relative">
        <select
          value={selectedTime || ''}
          onChange={(e) => onSelectTime(e.target.value)}
          className="w-full px-4 py-3.5 text-base border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all appearance-none cursor-pointer"
        >
          <option value="">Selecciona una hora</option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        
        {/* Icono de flecha personalizado */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

      {selectedTime && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <span className="font-medium">Hora seleccionada:</span> {selectedTime}
          </p>
        </div>
      )}
    </div>
  )
}


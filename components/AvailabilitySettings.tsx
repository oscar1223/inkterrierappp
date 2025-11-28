'use client'

import { useState } from 'react'
import { updateAvailability, deleteAvailability } from '@/app/actions/availability-actions'

type AvailabilitySlot = {
  id: string
  day_of_week: number
  start_time: string
  end_time: string
  is_active: boolean
}

type AvailabilitySettingsProps = {
  availability: AvailabilitySlot[]
  artistId: string
}

const DAYS_OF_WEEK = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
]

export default function AvailabilitySettings({
  availability,
  artistId,
}: AvailabilitySettingsProps) {
  const [editingDay, setEditingDay] = useState<number | null>(null)
  const [startTime, setStartTime] = useState('09:00')
  const [endTime, setEndTime] = useState('17:00')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Agrupar disponibilidad por día de la semana
  const groupedAvailability = DAYS_OF_WEEK.map((dayName, dayIndex) => {
    const slots = availability.filter(
      (slot) => slot.day_of_week === dayIndex && slot.is_active
    )
    return {
      dayName,
      dayIndex,
      slots,
    }
  })

  const handleSave = async (dayOfWeek: number) => {
    setSaving(true)
    setMessage(null)

    const formData = new FormData()
    formData.append('artist_id', artistId)
    formData.append('day_of_week', dayOfWeek.toString())
    formData.append('start_time', startTime)
    formData.append('end_time', endTime)

    const result = await updateAvailability(null, formData)

    if (result.success) {
      setMessage({ type: 'success', text: '¡Horario guardado exitosamente!' })
      setEditingDay(null)
      // Recargar la página para mostrar los cambios
      window.location.reload()
    } else {
      setMessage({ type: 'error', text: result.error || 'Error al guardar' })
    }

    setSaving(false)
  }

  const handleDelete = async (slotId: string) => {
    if (!confirm('¿Estás seguro de eliminar este horario?')) {
      return
    }

    setSaving(true)
    setMessage(null)

    const formData = new FormData()
    formData.append('slot_id', slotId)

    const result = await deleteAvailability(null, formData)

    if (result.success) {
      setMessage({ type: 'success', text: '¡Horario eliminado exitosamente!' })
      // Recargar la página para mostrar los cambios
      window.location.reload()
    } else {
      setMessage({ type: 'error', text: result.error || 'Error al eliminar' })
    }

    setSaving(false)
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Configurar Disponibilidad
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Define tus horarios de trabajo para cada día de la semana
        </p>
      </div>

      {message && (
        <div
          className={`mx-6 mt-4 p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="p-6 space-y-4">
        {groupedAvailability.map(({ dayName, dayIndex, slots }) => (
          <div
            key={dayIndex}
            className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">{dayName}</h4>
              <button
                onClick={() => {
                  if (editingDay === dayIndex) {
                    setEditingDay(null)
                  } else {
                    setEditingDay(dayIndex)
                    setStartTime('09:00')
                    setEndTime('17:00')
                  }
                }}
                className="text-sm text-purple-600 hover:text-purple-800 font-medium"
              >
                {editingDay === dayIndex ? 'Cancelar' : '+ Agregar horario'}
              </button>
            </div>

            {/* Horarios existentes */}
            {slots.length > 0 ? (
              <div className="space-y-2 mb-3">
                {slots.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-2"
                  >
                    <span className="text-sm text-gray-700">
                      {slot.start_time} - {slot.end_time}
                    </span>
                    <button
                      onClick={() => handleDelete(slot.id)}
                      disabled={saving}
                      className="text-sm text-red-600 hover:text-red-800 disabled:opacity-50"
                    >
                      Eliminar
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 mb-3">
                No hay horarios configurados para este día
              </p>
            )}

            {/* Formulario para agregar nuevo horario */}
            {editingDay === dayIndex && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Hora de inicio
                    </label>
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Hora de fin
                    </label>
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
                <button
                  onClick={() => handleSave(dayIndex)}
                  disabled={saving}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg disabled:opacity-50 transition-colors"
                >
                  {saving ? 'Guardando...' : 'Guardar horario'}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 rounded-b-lg">
        <div className="flex items-start">
          <svg
            className="w-5 h-5 text-blue-500 mr-2 mt-0.5"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          <div className="text-sm text-gray-600">
            <p className="font-medium text-gray-900 mb-1">Nota importante:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Puedes configurar múltiples horarios por día (ej: mañana y tarde)</li>
              <li>Los clientes solo podrán reservar en los horarios que configures aquí</li>
              <li>Las reservas existentes no se verán afectadas por cambios en la disponibilidad</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

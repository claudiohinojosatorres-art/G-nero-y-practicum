import { useState } from 'react'
import { QUESTIONS } from '../data/survey'
import { downloadCSV, downloadJSON } from '../lib/export'
import { clearResponses, getResponses } from '../lib/storage'

interface AdminPanelProps {
  onClose: () => void
}

export function AdminPanel({ onClose }: AdminPanelProps) {
  const [responses, setResponses] = useState(() => getResponses())

  function refresh() {
    setResponses(getResponses())
  }

  function handleClear() {
    if (
      confirm(
        `¿Seguro que quieres borrar las ${responses.length} respuestas guardadas en este navegador? Esta acción no se puede deshacer.`,
      )
    ) {
      clearResponses()
      refresh()
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Panel de investigador/a</h1>
        <button type="button" onClick={onClose} className="text-sm text-gray-500 hover:underline">
          Volver a la encuesta
        </button>
      </div>

      <p className="mb-6 text-gray-600">
        Las respuestas se guardan únicamente en el almacenamiento local de este navegador/dispositivo.
        Exporta los datos regularmente para no perderlos.
      </p>

      <div className="mb-6 flex flex-wrap gap-3">
        <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-800">
          {responses.length} {responses.length === 1 ? 'respuesta guardada' : 'respuestas guardadas'}
        </span>
        <button
          type="button"
          onClick={() => downloadCSV(QUESTIONS, responses)}
          disabled={responses.length === 0}
          className="rounded-md bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Exportar CSV
        </button>
        <button
          type="button"
          onClick={() => downloadJSON(responses)}
          disabled={responses.length === 0}
          className="rounded-md bg-gray-700 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Exportar JSON
        </button>
        <button
          type="button"
          onClick={handleClear}
          disabled={responses.length === 0}
          className="rounded-md border border-rose-300 px-4 py-2 text-sm font-medium text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Borrar respuestas
        </button>
        <button
          type="button"
          onClick={refresh}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Actualizar
        </button>
      </div>

      <div className="overflow-x-auto rounded-md border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left font-medium text-gray-600">Fecha</th>
              {QUESTIONS.map((q) => (
                <th key={q.id} className="px-3 py-2 text-left font-medium text-gray-600">
                  {q.id}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {responses.map((r) => (
              <tr key={r.id}>
                <td className="whitespace-nowrap px-3 py-2 text-gray-500">
                  {new Date(r.submittedAt).toLocaleString()}
                </td>
                {QUESTIONS.map((q) => (
                  <td key={q.id} className="max-w-xs truncate px-3 py-2 text-gray-800">
                    {r.answers[q.id] ?? ''}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {responses.length === 0 && (
          <p className="px-3 py-6 text-center text-gray-400">Aún no hay respuestas registradas.</p>
        )}
      </div>
    </div>
  )
}

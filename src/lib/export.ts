import type { Question } from '../data/survey'
import type { SurveyResponse } from './storage'

function csvEscape(value: string): string {
  const needsQuotes = /[",\n]/.test(value)
  const escaped = value.replace(/"/g, '""')
  return needsQuotes ? `"${escaped}"` : escaped
}

export function responsesToCSV(questions: Question[], responses: SurveyResponse[]): string {
  const headers = ['id', 'submittedAt', ...questions.map((q) => q.id)]
  const lines = [headers.map(csvEscape).join(',')]

  for (const response of responses) {
    const row = [
      response.id,
      response.submittedAt,
      ...questions.map((q) => response.answers[q.id] ?? ''),
    ]
    lines.push(row.map(csvEscape).join(','))
  }

  return lines.join('\n')
}

function download(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function downloadCSV(questions: Question[], responses: SurveyResponse[]): void {
  const csv = responsesToCSV(questions, responses)
  const date = new Date().toISOString().slice(0, 10)
  download(`genero-practicum-respuestas-${date}.csv`, csv, 'text/csv;charset=utf-8;')
}

export function downloadJSON(responses: SurveyResponse[]): void {
  const date = new Date().toISOString().slice(0, 10)
  download(
    `genero-practicum-respuestas-${date}.json`,
    JSON.stringify(responses, null, 2),
    'application/json',
  )
}

export interface SurveyResponse {
  id: string
  submittedAt: string
  answers: Record<string, string>
}

const STORAGE_KEY = 'genero-practicum:responses'

export function getResponses(): SurveyResponse[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function addResponse(answers: Record<string, string>): SurveyResponse {
  const response: SurveyResponse = {
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
    answers,
  }
  const all = getResponses()
  all.push(response)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
  return response
}

export function clearResponses(): void {
  localStorage.removeItem(STORAGE_KEY)
}

import { useMemo, useState } from 'react'
import { QUESTIONS, SECTION_INTROS, SECTIONS } from '../data/survey'
import { addResponse } from '../lib/storage'
import { QuestionField } from './QuestionField'

interface SurveyFormProps {
  onSubmitted: () => void
}

export function SurveyForm({ onSubmitted }: SurveyFormProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  const visibleQuestions = useMemo(
    () =>
      QUESTIONS.filter((q) => {
        if (!q.showWhen) return true
        return answers[q.showWhen.questionId] === q.showWhen.equals
      }),
    [answers],
  )

  const questionsBySection = useMemo(() => {
    const map = new Map<string, typeof visibleQuestions>()
    for (const section of SECTIONS) map.set(section, [])
    for (const q of visibleQuestions) {
      map.get(q.section)?.push(q)
    }
    return map
  }, [visibleQuestions])

  function setAnswer(id: string, value: string) {
    setAnswers((prev) => ({ ...prev, [id]: value }))
    setErrors((prev) => ({ ...prev, [id]: '' }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const newErrors: Record<string, string> = {}
    for (const q of visibleQuestions) {
      if (q.required && !answers[q.id]?.trim()) {
        newErrors[q.id] = 'Esta pregunta es obligatoria.'
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      const firstErrorId = Object.keys(newErrors)[0]
      document.getElementById(`q-${firstErrorId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    addResponse(answers)
    onSubmitted()
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-semibold text-gray-900">
        Perspectiva de Género en el Practicum de la Formación Docente
      </h1>
      <p className="mb-8 text-gray-600">
        Esta encuesta es parte de un proyecto de investigación. Tus respuestas son
        confidenciales y se usarán únicamente con fines académicos. Gracias por tu tiempo.
      </p>

      {SECTIONS.map((section) => {
        const sectionQuestions = questionsBySection.get(section) ?? []
        if (sectionQuestions.length === 0) return null
        return (
          <section key={section} className="mb-10">
            <h2 className="mb-4 border-b border-gray-200 pb-2 text-lg font-semibold text-gray-800">
              {section}
            </h2>
            {SECTION_INTROS[section] && (
              <p className="mb-6 text-sm text-gray-600">{SECTION_INTROS[section]}</p>
            )}
            {sectionQuestions.map((q) => (
              <div key={q.id} id={`q-${q.id}`}>
                <QuestionField
                  question={q}
                  value={answers[q.id] ?? ''}
                  onChange={(value) => setAnswer(q.id, value)}
                  error={errors[q.id]}
                />
              </div>
            ))}
          </section>
        )
      })}

      <button
        type="submit"
        className="w-full rounded-md bg-purple-600 px-4 py-3 font-medium text-white hover:bg-purple-700"
      >
        Enviar respuestas
      </button>
    </form>
  )
}

import type { Question } from '../data/survey'

interface QuestionFieldProps {
  question: Question
  value: string
  onChange: (value: string) => void
  error?: string
}

export function QuestionField({ question, value, onChange, error }: QuestionFieldProps) {
  return (
    <div className="mb-8">
      <label className="mb-2 block font-medium text-gray-900">
        {question.label}
        {question.required && <span className="ml-1 text-rose-600">*</span>}
      </label>
      {question.helperText && (
        <p className="mb-2 text-sm text-gray-500">{question.helperText}</p>
      )}

      {question.type === 'text' && (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-purple-500 focus:outline-none"
        />
      )}

      {question.type === 'email' && (
        <input
          type="email"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-purple-500 focus:outline-none"
        />
      )}

      {question.type === 'number' && (
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-purple-500 focus:outline-none"
        />
      )}

      {question.type === 'textarea' && (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-purple-500 focus:outline-none"
        />
      )}

      {(question.type === 'single' || question.type === 'yesno') && (
        <div className="flex flex-col gap-2">
          {question.options?.map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-gray-200 px-3 py-2 hover:bg-gray-50"
            >
              <input
                type="radio"
                name={question.id}
                value={opt.value}
                checked={value === opt.value}
                onChange={(e) => onChange(e.target.value)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      )}

      {question.type === 'likert' && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
          {question.options?.map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer flex-col items-center gap-1 rounded-md border border-gray-200 px-2 py-3 text-center text-sm hover:bg-gray-50"
            >
              <input
                type="radio"
                name={question.id}
                value={opt.value}
                checked={value === opt.value}
                onChange={(e) => onChange(e.target.value)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      )}

      {error && <p className="mt-1 text-sm text-rose-600">{error}</p>}
    </div>
  )
}

interface ThankYouProps {
  onRestart: () => void
}

export function ThankYou({ onRestart }: ThankYouProps) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <h1 className="mb-2 text-2xl font-semibold text-gray-900">¡Gracias por tu respuesta!</h1>
      <p className="mb-8 text-gray-600">
        Tu participación aporta información valiosa para este proyecto de investigación.
      </p>
      <button
        type="button"
        onClick={onRestart}
        className="rounded-md bg-purple-600 px-4 py-2 font-medium text-white hover:bg-purple-700"
      >
        Responder otra encuesta
      </button>
    </div>
  )
}

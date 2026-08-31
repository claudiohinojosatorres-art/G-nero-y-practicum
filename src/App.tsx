import { useState } from 'react'
import { AdminPanel } from './components/AdminPanel'
import { SurveyForm } from './components/SurveyForm'
import { ThankYou } from './components/ThankYou'

type View = 'survey' | 'thanks' | 'admin'

function App() {
  const [view, setView] = useState<View>('survey')

  return (
    <div className="min-h-screen bg-gray-50">
      {view === 'survey' && <SurveyForm onSubmitted={() => setView('thanks')} />}
      {view === 'thanks' && <ThankYou onRestart={() => setView('survey')} />}
      {view === 'admin' && <AdminPanel onClose={() => setView('survey')} />}

      {view !== 'admin' && (
        <button
          type="button"
          onClick={() => setView('admin')}
          className="fixed bottom-3 right-3 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-500 shadow-sm hover:bg-gray-100"
        >
          Panel de investigador/a
        </button>
      )}
    </div>
  )
}

export default App

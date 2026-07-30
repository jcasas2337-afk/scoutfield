import { useState } from 'react'

// Two-stage dialog shown after finishing onboarding:
//   1. ask   → "¿Compartir tu perfil como publicación?"  (Sí / No)
//   2. compose → editable text box, then publish
// onSkip() finalizes without a post; onPublish(text) finalizes with a post.
export default function SharePostModal({ title, question, description, defaultText, onSkip, onPublish }) {
  const [stage, setStage] = useState('ask')
  const [text, setText] = useState(defaultText)

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-2xl">
        {stage === 'ask' ? (
          <div className="p-6 text-center">
            <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12v3a2 2 0 002 2h1l3 3v-4m-4-4V9a2 2 0 012-2h1l7-4v14l-7-4" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">{question}</h3>
            <p className="text-sm text-gray-500 mb-6">{description}</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={onSkip}
                className="flex-1 border border-gray-300 text-gray-600 hover:bg-gray-50 font-medium py-2.5 rounded text-sm transition-colors"
              >
                No, solo crear perfil
              </button>
              <button
                onClick={() => setStage('compose')}
                className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded text-sm transition-colors"
              >
                Sí, crear publicación
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-1">{title}</h3>
            <p className="text-sm text-gray-500 mb-3">Revisa y edita el texto antes de publicar:</p>
            <textarea
              autoFocus
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={5}
              className="w-full border border-gray-200 rounded px-3 py-2.5 text-sm text-gray-800 resize-none focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400"
            />
            <div className="flex items-center justify-between mt-4">
              <button onClick={() => setStage('ask')} className="text-sm font-medium text-gray-500 hover:text-gray-800">
                ← Atrás
              </button>
              <button
                onClick={() => onPublish(text.trim())}
                disabled={!text.trim()}
                className={`px-5 py-2 rounded text-sm font-semibold transition-colors ${
                  text.trim() ? 'bg-primary-600 hover:bg-primary-700 text-white' : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                }`}
              >
                Publicar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

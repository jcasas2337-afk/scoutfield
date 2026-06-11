import { useState } from 'react'

const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
)

const LockIcon = () => (
  <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
)

export default function ChatModal({ athlete, locked, onClose, onConnect, connectStatus }) {
  const [messages, setMessages] = useState(
    locked ? [] : [
      { from: 'them', text: `¡Hola! Vi tu perfil, ¿${athlete.name.split(' ')[0]} sigue disponible?`, time: 'Ayer' },
    ]
  )
  const [input, setInput] = useState('')

  const send = () => {
    if (!input.trim()) return
    setMessages([...messages, { from: 'me', text: input.trim(), time: 'Ahora' }])
    setInput('')
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center" onClick={onClose}>
      <div
        className="bg-white w-full sm:max-w-md sm:rounded-lg overflow-hidden flex flex-col h-[85vh] sm:h-[600px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold">
              {athlete.initials}
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">{athlete.name}</p>
              <p className="text-xs text-gray-400">{athlete.subtitle}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        {locked ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8 gap-3">
            <LockIcon />
            <p className="font-semibold text-gray-700 text-sm">Solicitud de mensaje enviada</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              {athlete.name} aprueba las solicitudes de conexión antes de recibir mensajes. Te avisaremos cuando acepte.
            </p>
            {onConnect && connectStatus === 'none' && (
              <button
                onClick={onConnect}
                className="text-sm font-semibold border border-primary-600 text-primary-600 hover:bg-primary-50 px-4 py-1.5 rounded transition-colors"
              >
                Enviar solicitud de conexión
              </button>
            )}
            {connectStatus === 'sent' && (
              <span className="text-xs text-gray-400">Solicitud de conexión enviada</span>
            )}
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.length === 0 && (
                <p className="text-center text-gray-400 text-sm mt-8">Inicia la conversación con {athlete.name}.</p>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] rounded-lg px-3 py-2 text-sm leading-relaxed ${
                    m.from === 'me' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 p-3 flex gap-2 flex-shrink-0">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Escribe un mensaje..."
                className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400"
              />
              <button
                onClick={send}
                className="bg-primary-600 hover:bg-primary-700 text-white px-4 rounded text-sm font-semibold transition-colors"
              >
                Enviar
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

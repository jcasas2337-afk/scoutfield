import { useState } from 'react'
import ChatThread from './ChatThread.jsx'

const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
)

export default function ChatModal({ athlete, locked, onClose, onConnect, connectStatus }) {
  const [messages, setMessages] = useState(
    locked ? [] : [
      { from: 'them', type: 'text', text: `¡Hola! Vi tu perfil, ¿${athlete.name.split(' ')[0]} sigue disponible?`, time: 'Ayer' },
    ]
  )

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

        <ChatThread
          messages={messages}
          onSend={(text) => setMessages((prev) => [...prev, { from: 'me', type: 'text', text, time: 'Ahora' }])}
          onAddImage={(img) => setMessages((prev) => [...prev, { from: 'me', type: 'image', ...img, time: 'Ahora' }])}
          onAddFile={(file) => setMessages((prev) => [...prev, { from: 'me', type: 'file', ...file, time: 'Ahora' }])}
          locked={locked}
          lockedView="sent"
          name={athlete.name}
          onConnect={onConnect}
          connectStatus={connectStatus}
        />
      </div>
    </div>
  )
}

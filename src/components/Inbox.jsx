import { useState } from 'react'
import ChatThread from './ChatThread.jsx'

const initialConversations = [
  {
    id: 1,
    name: 'FC Santa Fe',
    subtitle: 'Club · Bogotá, Colombia',
    initials: 'FS',
    time: '10:32',
    unread: true,
    status: 'accepted',
    messages: [
      { from: 'them', type: 'text', text: '¡Hola Carlos! Vimos tu perfil, ¿sigues disponible para julio?', time: '10:30' },
      { from: 'them', type: 'text', text: 'Nos gustaría invitarte a una prueba con el primer equipo.', time: '10:32' },
    ],
  },
  {
    id: 2,
    name: 'Rodrigo Vega',
    subtitle: 'Representante',
    initials: 'RV',
    time: 'Ayer',
    unread: false,
    status: 'accepted',
    messages: [
      { from: 'them', type: 'text', text: 'Hola Carlos, te puedo representar en negociaciones con clubes de la región.', time: 'Ayer' },
      { from: 'me', type: 'text', text: 'Hola Rodrigo, gracias por escribir. Cuéntame más.', time: 'Ayer' },
      { from: 'them', type: 'text', text: 'Te paso el video de mis atajadas más destacadas como referencia de mi trabajo con otros jugadores.', time: 'Ayer' },
    ],
  },
  {
    id: 3,
    name: 'Deportivo Cali',
    subtitle: 'Club · Cali, Colombia',
    initials: 'DC',
    time: 'Lun',
    unread: true,
    status: 'request',
    requestMessage: 'Hola, nos gustaría invitarte a una prueba con el primer equipo. ¿Estarías disponible este mes?',
  },
  {
    id: 4,
    name: 'Mateo Gutiérrez',
    subtitle: 'Atleta · Delantero',
    initials: 'MG',
    time: 'Vie',
    unread: false,
    status: 'request',
    requestMessage: 'Hola, vi tu convocatoria en el feed. ¿Siguen buscando porteros para la Sub-23?',
  },
]

export default function Inbox() {
  const [conversations, setConversations] = useState(initialConversations)
  const [activeTab, setActiveTab] = useState('messages')
  const [selectedId, setSelectedId] = useState(
    initialConversations.find((c) => c.status === 'accepted')?.id ?? null
  )

  const requests = conversations.filter((c) => c.status === 'request')
  const messages = conversations.filter((c) => c.status === 'accepted')
  const list = activeTab === 'requests' ? requests : messages
  const selected = conversations.find((c) => c.id === selectedId) ?? null

  const selectConversation = (id) => {
    setSelectedId(id)
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unread: false } : c)))
  }

  const handleAccept = (id) => {
    setConversations((prev) => prev.map((c) => (
      c.id === id
        ? { ...c, status: 'accepted', unread: false, messages: [{ from: 'them', type: 'text', text: c.requestMessage, time: c.time }] }
        : c
    )))
    setActiveTab('messages')
    setSelectedId(id)
  }

  const handleDecline = (id) => {
    setConversations((prev) => prev.filter((c) => c.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  const updateMessages = (id, updater) => {
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, messages: updater(c.messages) } : c)))
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="text-lg font-bold text-gray-900 mb-4">Mensajes</h1>

        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col sm:flex-row h-[75vh]">
          {/* Conversation list */}
          <div className="w-full sm:w-80 border-b sm:border-b-0 sm:border-r border-gray-200 flex flex-col flex-shrink-0">
            <div className="flex border-b border-gray-200 flex-shrink-0">
              {[
                { key: 'messages', label: 'Mensajes' },
                { key: 'requests', label: 'Solicitudes' },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`flex-1 text-sm font-semibold py-3 transition-colors relative ${
                    activeTab === key ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {label}
                  {key === 'requests' && requests.length > 0 && (
                    <span className="ml-1.5 inline-flex items-center justify-center text-xs bg-primary-600 text-white rounded-full w-4 h-4">
                      {requests.length}
                    </span>
                  )}
                  {activeTab === key && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto">
              {list.length === 0 && (
                <p className="text-center text-gray-400 text-sm mt-8 px-4">
                  {activeTab === 'requests' ? 'No tienes solicitudes pendientes.' : 'No tienes conversaciones todavía.'}
                </p>
              )}
              {list.map((c) => {
                const last = c.status === 'request' ? c.requestMessage : c.messages[c.messages.length - 1]?.text
                return (
                  <button
                    key={c.id}
                    onClick={() => selectConversation(c.id)}
                    className={`w-full text-left flex items-start gap-3 px-4 py-3 border-b border-gray-100 transition-colors ${
                      selectedId === c.id ? 'bg-primary-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      {c.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-sm truncate ${c.unread ? 'font-bold text-gray-900' : 'font-medium text-gray-800'}`}>{c.name}</p>
                        <span className="text-xs text-gray-400 flex-shrink-0">{c.time}</span>
                      </div>
                      <p className="text-xs text-gray-400 truncate">{c.subtitle}</p>
                      <p className={`text-sm truncate mt-0.5 ${c.unread ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>{last}</p>
                    </div>
                    {c.unread && <span className="w-2 h-2 rounded-full bg-primary-600 flex-shrink-0 mt-1.5" />}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Thread */}
          <div className="flex-1 flex flex-col min-w-0">
            {selected ? (
              <>
                <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3 flex-shrink-0">
                  <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold">
                    {selected.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{selected.name}</p>
                    <p className="text-xs text-gray-400">{selected.subtitle}</p>
                  </div>
                </div>
                {selected.status === 'request' ? (
                  <ChatThread
                    locked
                    lockedView="received"
                    name={selected.name}
                    requestMessage={selected.requestMessage}
                    onAccept={() => handleAccept(selected.id)}
                    onDecline={() => handleDecline(selected.id)}
                  />
                ) : (
                  <ChatThread
                    messages={selected.messages}
                    name={selected.name}
                    onSend={(text) => updateMessages(selected.id, (msgs) => [...msgs, { from: 'me', type: 'text', text, time: 'Ahora' }])}
                    onAddImage={(img) => updateMessages(selected.id, (msgs) => [...msgs, { from: 'me', type: 'image', ...img, time: 'Ahora' }])}
                    onAddFile={(file) => updateMessages(selected.id, (msgs) => [...msgs, { from: 'me', type: 'file', ...file, time: 'Ahora' }])}
                  />
                )}
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-gray-400 text-sm">Selecciona una conversación</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

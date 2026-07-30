import { useState, useRef } from 'react'

const LockIcon = () => (
  <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
)

const ImageIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z" />
    <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" stroke="none" />
  </svg>
)

const FileIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
  </svg>
)

const EmojiIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <circle cx="12" cy="12" r="9" strokeWidth={2} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 005 0" />
  </svg>
)

const FileBubbleIcon = () => (
  <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
)

export const EMOJIS = ['⚽', '🔥', '👍', '💪', '🙌', '😀', '😎', '🙏', '✅', '⭐']

export const formatBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function ChatThread({
  messages, onSend, onAddImage, onAddFile,
  locked, lockedView, name,
  onConnect, connectStatus,
  onAccept, onDecline, requestMessage,
}) {
  const [input, setInput] = useState('')
  const [showEmoji, setShowEmoji] = useState(false)
  const imageInputRef = useRef(null)
  const fileInputRef = useRef(null)

  const send = () => {
    if (!input.trim()) return
    onSend(input.trim())
    setInput('')
  }

  const addEmoji = (emoji) => {
    setInput((prev) => prev + emoji)
    setShowEmoji(false)
  }

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => onAddImage({ src: reader.result, name: file.name })
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    onAddFile({ name: file.name, size: file.size })
    e.target.value = ''
  }

  if (locked && lockedView === 'received') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center px-8 gap-3">
        <LockIcon />
        <p className="font-semibold text-gray-700 text-sm">{name} quiere conectar contigo</p>
        {requestMessage && (
          <p className="text-gray-500 text-sm leading-relaxed bg-gray-50 border border-gray-100 rounded-lg p-3 max-w-sm">
            "{requestMessage}"
          </p>
        )}
        <div className="flex gap-2">
          <button onClick={onAccept} className="text-sm font-semibold bg-primary-600 hover:bg-primary-700 text-white px-4 py-1.5 rounded transition-colors">
            Aceptar
          </button>
          <button onClick={onDecline} className="text-sm font-semibold border border-gray-300 text-gray-600 hover:bg-gray-50 px-4 py-1.5 rounded transition-colors">
            Rechazar
          </button>
        </div>
      </div>
    )
  }

  if (locked && lockedView === 'sent') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center px-8 gap-3">
        <LockIcon />
        <p className="font-semibold text-gray-700 text-sm">Solicitud de mensaje enviada</p>
        <p className="text-gray-400 text-sm leading-relaxed">
          {name} aprueba las solicitudes de conexión antes de recibir mensajes. Te avisaremos cuando acepte.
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
    )
  }

  return (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {messages.length === 0 && (
          <p className="text-center text-gray-400 text-sm mt-8">Inicia la conversación con {name}.</p>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            {m.type === 'image' && (
              <img src={m.src} alt={m.name} className="max-w-[70%] rounded-lg border border-gray-200" />
            )}
            {m.type === 'file' && (
              <div className={`max-w-[75%] rounded-lg px-3 py-2 flex items-center gap-2 border ${
                m.from === 'me' ? 'bg-primary-50 border-primary-100' : 'bg-gray-100 border-gray-100'
              }`}>
                <FileBubbleIcon />
                <div className="min-w-0">
                  <p className="text-sm text-gray-700 truncate">{m.name}</p>
                  <p className="text-xs text-gray-400">{formatBytes(m.size)}</p>
                </div>
              </div>
            )}
            {m.type === 'text' && (
              <div className={`max-w-[75%] rounded-lg px-3 py-2 text-sm leading-relaxed ${
                m.from === 'me' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}>
                {m.text}
              </div>
            )}
          </div>
        ))}
      </div>

      {showEmoji && (
        <div className="border-t border-gray-100 px-3 py-2 flex flex-wrap gap-1.5 flex-shrink-0">
          {EMOJIS.map((e) => (
            <button
              key={e}
              onClick={() => addEmoji(e)}
              className="text-lg hover:bg-gray-100 rounded p-1 transition-colors"
            >
              {e}
            </button>
          ))}
        </div>
      )}

      <div className="border-t border-gray-200 p-3 flex items-center gap-1 flex-shrink-0">
        <button
          onClick={() => setShowEmoji((v) => !v)}
          className={`p-2 rounded transition-colors ${showEmoji ? 'text-primary-600 bg-primary-50' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
          title="Emoji"
        >
          <EmojiIcon />
        </button>
        <button
          onClick={() => imageInputRef.current?.click()}
          className="p-2 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          title="Adjuntar foto"
        >
          <ImageIcon />
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="p-2 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          title="Adjuntar archivo"
        >
          <FileIcon />
        </button>
        <input ref={imageInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageSelect} />
        <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileSelect} />

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Escribe un mensaje..."
          className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400"
        />
        <button
          onClick={send}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded text-sm font-semibold transition-colors flex-shrink-0"
        >
          Enviar
        </button>
      </div>
    </>
  )
}

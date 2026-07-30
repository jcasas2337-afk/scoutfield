import { useState, useRef } from 'react'
import { getAutoApprove } from '../settings.js'
import { usePublications } from '../store.jsx'
import { useLang } from '../i18n.jsx'

const initials = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

const DotsIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="5" r="1.5" />
    <circle cx="12" cy="12" r="1.5" />
    <circle cx="12" cy="19" r="1.5" />
  </svg>
)

const avatarColors = {
  club: 'bg-[#1D9E75]',
  athlete: 'bg-[#2C2C2C]',
  rep: 'bg-[#185FA5]',
  scoutfield: 'bg-gradient-to-br from-[#1D9E75] to-[#0F2E1A]',
}

const feedItems = [
  {
    kind: 'club',
    name: 'FC Santa Fe',
    role: 'Club · Bogotá, Colombia',
    time: 'Hace 2 horas',
    content: 'FC Santa Fe está buscando un mediocampista para su equipo Sub-23. Convocatoria abierta hasta el 20 de junio.',
    type: 'convocatoria',
    convocatoria: { position: 'Mediocampista', club: 'FC Santa Fe', city: 'Bogotá', date: '20 jun', cost: 'Sin costo' },
    likes: 24,
    comments: 5,
  },
  {
    kind: 'athlete',
    name: 'Hernán Benites',
    role: 'Delantero · Lima, Perú',
    time: 'Hace 5 horas',
    content: 'Gran noticia para la comunidad ScoutField:',
    type: 'fichaje',
    fichaje: { player: 'Hernán Benites', club: 'San Marcos FC', city: 'Managua, Nicaragua', league: 'Liga Primera de Nicaragua' },
    likes: 156,
    comments: 32,
  },
  {
    kind: 'rep',
    name: 'Rodrigo Vega',
    role: 'Representante · Bogotá, Colombia',
    time: 'Ayer',
    content: 'Rodrigo Vega acaba de unirse a ScoutField con jugadores disponibles en su cartera.',
    type: 'rep-joined',
    rep: { name: 'Rodrigo Vega', players: 12 },
    likes: 41,
    comments: 8,
  },
  {
    kind: 'scoutfield',
    name: 'ScoutField',
    role: 'Plataforma',
    time: 'Hace 2 días',
    content: 'ScoutField ya tiene jugadores de 15 países.',
    type: 'platform',
    likes: 312,
    comments: 47,
  },
]

const sidebarConvocatorias = [
  { club: 'Millonarios FC', position: 'Lateral derecho', city: 'Bogotá', cost: 'Sin costo' },
  { club: 'Deportivo Cali',  position: 'Delantero',       city: 'Cali',   cost: 'Sin costo' },
]

const peopleYouMayKnow = [
  { name: 'Esteban Rojas', role: 'Portero',       city: 'Bogotá' },
  { name: 'Marcela Ríos',  role: 'Representante', city: 'Medellín' },
]

function PostHeader({ kind, name, role, time, onDelete }) {
  const { t } = useLang()
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center gap-3">
        <div className={`w-[46px] h-[46px] rounded-full flex items-center justify-center text-sm font-semibold text-white flex-shrink-0 ${avatarColors[kind]}`}>
          {initials(name)}
        </div>
        <div>
          <p className="text-[15px] font-semibold text-[#111] leading-tight">{name}</p>
          <p className="text-[13px] text-[#888] leading-tight">{role} · {time}</p>
        </div>
      </div>
      <div className="relative">
        <button onClick={() => onDelete && setMenuOpen((o) => !o)} className="text-gray-400 hover:text-gray-600 p-1 -mr-1 -mt-1">
          <DotsIcon className="w-5 h-5" />
        </button>
        {onDelete && menuOpen && (
          <div className="absolute right-0 mt-1 w-36 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-20" onMouseLeave={() => setMenuOpen(false)}>
            <button
              onClick={() => { setMenuOpen(false); if (window.confirm(t('g_delete_confirm'))) onDelete() }}
              className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-gray-50"
            >
              {t('g_delete')}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function ReactionRow({ likes, comments }) {
  const { t } = useLang()
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(likes)
  const [balls, setBalls] = useState([])
  const [openComments, setOpenComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [commentList, setCommentList] = useState([])
  const [shared, setShared] = useState(false)
  const [shareCount, setShareCount] = useState(0)
  const [shareOpen, setShareOpen] = useState(false)
  const [sentTo, setSentTo] = useState({})
  const [copied, setCopied] = useState(false)
  const [postId] = useState(() => Math.random().toString(36).slice(2, 9))
  const postLink = `https://scoutfield.app/p/${postId}`

  const commentCount = comments + commentList.length

  const react = () => {
    if (liked) {
      setLiked(false)
      setLikeCount((c) => Math.max(0, c - 1))
    } else {
      setLiked(true)
      setLikeCount((c) => c + 1)
      const id = Date.now() + Math.random()
      setBalls((b) => [...b, id])
      setTimeout(() => setBalls((b) => b.filter((x) => x !== id)), 900)
    }
  }

  const addComment = (e) => {
    e.preventDefault()
    if (!commentText.trim()) return
    setCommentList((l) => [...l, commentText.trim()])
    setCommentText('')
  }

  const sendToContact = (name) => {
    if (sentTo[name]) return
    setSentTo((s) => ({ ...s, [name]: true }))
    setShared(true)
    setShareCount((c) => c + 1)
  }

  const copyLink = () => {
    navigator.clipboard?.writeText(postLink).catch(() => {})
    setCopied(true)
    setShared(true)
    setShareCount((c) => c + 1)
    setTimeout(() => setCopied(false), 2000)
  }

  const btn = 'flex items-center gap-1.5 text-[13px] font-medium rounded px-2.5 py-1.5 transition-colors hover:bg-gray-50'

  return (
    <div className="pt-2 mt-3 border-t border-gray-100">
      <div className="flex items-center gap-1">
        {/* React */}
        <button onClick={react} className={`${btn} relative`} style={{ color: liked ? '#1D9E75' : '#888' }}>
          <span className={liked ? 'inline-block animate-ball-pop' : 'inline-block'}>⚽</span>
          <span>{likeCount}</span>
          {balls.map((id) => (
            <span key={id} className="absolute left-1/2 top-0 text-base pointer-events-none animate-ball-float">⚽</span>
          ))}
        </button>
        {/* Comment */}
        <button onClick={() => setOpenComments((o) => !o)} className={btn} style={{ color: openComments ? '#185FA5' : '#888' }}>
          💬 <span>{commentCount}</span>
        </button>
        {/* Share */}
        <button onClick={() => setShareOpen(true)} className={btn} style={{ color: shared ? '#1D9E75' : '#888' }}>
          ↗ <span>{shared ? `${t('g_shared')}${shareCount > 1 ? ` (${shareCount})` : ''}` : t('g_share')}</span>
        </button>
      </div>

      {/* Share modal */}
      {shareOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/40 px-4 py-6 sm:py-12 overflow-y-auto"
          onClick={() => setShareOpen(false)}
        >
          <div className="bg-white w-full max-w-md rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <p className="font-semibold text-gray-900">{t('g_share')}</p>
              <button onClick={() => setShareOpen(false)} aria-label="Cerrar" className="text-gray-400 hover:text-gray-600 p-1">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Send to connections */}
            <div className="px-5 py-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">{t('af_send_chat')}</p>
              <div className="space-y-1.5 max-h-56 overflow-y-auto">
                {shareConnections.map((c) => (
                  <div key={c.name} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                        {initials(c.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{c.name}</p>
                        <p className="text-xs text-gray-400">{c.role}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => sendToContact(c.name)}
                      disabled={sentTo[c.name]}
                      className={`text-xs font-semibold rounded-full px-3 py-1.5 transition-colors flex-shrink-0 ${
                        sentTo[c.name] ? 'bg-gray-100 text-gray-400 cursor-default' : 'bg-primary-600 hover:bg-primary-700 text-white'
                      }`}
                    >
                      {sentTo[c.name] ? `${t('g_sent')} ✓` : t('g_send')}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Copy link */}
            <div className="px-5 py-4 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">{t('af_link')}</p>
              <div className="flex items-center gap-2">
                <input
                  readOnly
                  value={postLink}
                  onFocus={(e) => e.target.select()}
                  className="flex-1 px-3 py-2 rounded border border-gray-300 text-sm text-gray-600 bg-gray-50 focus:outline-none truncate"
                />
                <button
                  onClick={copyLink}
                  className={`text-sm font-semibold px-4 py-2 rounded transition-colors flex-shrink-0 ${
                    copied ? 'bg-green-100 text-green-700' : 'bg-primary-600 hover:bg-primary-700 text-white'
                  }`}
                >
                  {copied ? `${t('g_copied')} ✓` : t('g_copy')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comments */}
      {openComments && (
        <div className="mt-2">
          <form onSubmit={addComment} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#2C2C2C] text-white flex items-center justify-center text-[11px] font-semibold flex-shrink-0">CM</div>
            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={t('af_comment_ph')}
              className="flex-1 px-3 py-2 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400"
            />
            <button
              type="submit"
              disabled={!commentText.trim()}
              className={`text-sm font-semibold px-3 py-1.5 rounded-full transition-colors flex-shrink-0 ${
                commentText.trim() ? 'text-primary-600 hover:bg-primary-50' : 'text-gray-300 cursor-not-allowed'
              }`}
            >
              {t('g_publish')}
            </button>
          </form>
          {commentList.length > 0 && (
            <div className="mt-3 space-y-2">
              {commentList.map((c, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#2C2C2C] text-white flex items-center justify-center text-[11px] font-semibold flex-shrink-0">CM</div>
                  <div className="bg-gray-100 rounded-2xl px-3 py-2 min-w-0">
                    <p className="text-xs font-semibold text-gray-900 leading-tight">Carlos Mendoza</p>
                    <p className="text-sm text-gray-700 break-words whitespace-pre-wrap">{c}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const shareConnections = [
  { name: 'Rodrigo Vega', role: 'Representante' },
  { name: 'FC Santa Fe', role: 'Club' },
  { name: 'Esteban Rojas', role: 'Portero' },
  { name: 'Marcela Ríos', role: 'Representante' },
  { name: 'Lucía Herrera', role: 'Delantera' },
]

const EMOJIS = ['⚽', '🔥', '💪', '🏆', '🎉', '👏', '🙌', '😄', '❤️', '👍', '⭐', '🥅', '🚀', '💯', '🙏', '😎']

const PhotoIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <rect x="3" y="5" width="18" height="14" rx="2" strokeWidth={1.5} />
    <circle cx="8.5" cy="10" r="1.5" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 17l4.5-4.5 3 3L15 11l5 5" />
  </svg>
)

const VideoIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <rect x="3" y="6" width="13" height="12" rx="2" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 10l5-3v10l-5-3z" />
  </svg>
)

const EmojiIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 10h.01M15 10h.01M8.5 14.5a4 4 0 007 0" />
  </svg>
)

const ArticleIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9h8M8 13h8M8 17h5" />
  </svg>
)

function PostComposer({ onPost }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [images, setImages] = useState([])
  const [showEmoji, setShowEmoji] = useState(false)
  const fileRef = useRef(null)

  const reset = () => {
    setText('')
    setImages([])
    setShowEmoji(false)
    setOpen(false)
  }

  const openComposer = (withPhoto = false) => {
    setOpen(true)
    if (withPhoto) setTimeout(() => fileRef.current?.click(), 100)
  }

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || [])
    const urls = files.map((f) => URL.createObjectURL(f))
    setImages((prev) => [...prev, ...urls])
    e.target.value = ''
  }

  const removeImage = (url) => setImages((prev) => prev.filter((u) => u !== url))

  const canPost = text.trim().length > 0 || images.length > 0

  const publish = () => {
    if (!canPost) return
    onPost({
      kind: 'athlete',
      name: 'Carlos Mendoza',
      role: 'Portero · Bogotá, Colombia',
      time: 'Ahora',
      content: text.trim(),
      type: 'user-post',
      images,
      likes: 0,
      comments: 0,
    })
    reset()
  }

  return (
    <>
      {/* Composer trigger box */}
      <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#2C2C2C] text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
            CM
          </div>
          <button
            onClick={() => openComposer()}
            className="flex-1 text-left px-4 py-3 rounded-full border border-gray-300 text-gray-500 text-sm hover:bg-gray-50 transition-colors"
          >
            {t('af_start')}
          </button>
        </div>
        <div className="flex items-center justify-around mt-3 pt-1">
          <button onClick={() => openComposer(true)} className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded px-3 py-1.5 transition-colors">
            <PhotoIcon className="w-5 h-5 text-[#1D9E75]" /> {t('af_photo')}
          </button>
          <button onClick={() => openComposer()} className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded px-3 py-1.5 transition-colors">
            <VideoIcon className="w-5 h-5 text-[#185FA5]" /> {t('af_video')}
          </button>
          <button onClick={() => openComposer()} className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded px-3 py-1.5 transition-colors">
            <ArticleIcon className="w-5 h-5 text-[#C77D30]" /> {t('af_article')}
          </button>
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/40 px-4 py-6 sm:py-12 overflow-y-auto"
          onClick={reset}
        >
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#2C2C2C] text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  CM
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm leading-tight">Carlos Mendoza</p>
                  <p className="text-xs text-gray-400 leading-tight">{t('af_audience')}</p>
                </div>
              </div>
              <button onClick={reset} aria-label="Cerrar" className="text-gray-400 hover:text-gray-600 p-1">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="px-5 py-4">
              <textarea
                autoFocus
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t('af_ph')}
                className="w-full h-32 resize-none focus:outline-none text-[15px] text-gray-800 placeholder-gray-400 leading-relaxed"
              />

              {/* Image previews */}
              {images.length > 0 && (
                <div className={`grid gap-2 mt-2 ${images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  {images.map((url) => (
                    <div key={url} className="relative rounded-lg overflow-hidden border border-gray-200">
                      <img src={url} alt="adjunto" className="w-full h-40 object-cover" />
                      <button
                        onClick={() => removeImage(url)}
                        aria-label="Quitar imagen"
                        className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Emoji picker */}
              {showEmoji && (
                <div className="mt-3 border border-gray-200 rounded-lg p-2 grid grid-cols-8 gap-1">
                  {EMOJIS.map((em) => (
                    <button
                      key={em}
                      onClick={() => setText((t) => t + em)}
                      className="text-xl rounded hover:bg-gray-100 py-1 transition-colors"
                    >
                      {em}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Toolbar + footer */}
            <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <button onClick={() => setShowEmoji((s) => !s)} aria-label="Emojis" className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
                  <EmojiIcon className="w-5 h-5" />
                </button>
                <button onClick={() => fileRef.current?.click()} aria-label="Agregar foto" className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
                  <PhotoIcon className="w-5 h-5" />
                </button>
                <button onClick={() => fileRef.current?.click()} aria-label="Agregar video" className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
                  <VideoIcon className="w-5 h-5" />
                </button>
                <input ref={fileRef} type="file" accept="image/*" multiple onChange={handleFiles} className="hidden" />
              </div>
              <button
                onClick={publish}
                disabled={!canPost}
                className={`font-semibold text-sm px-5 py-1.5 rounded-full transition-colors ${
                  canPost ? 'bg-primary-600 hover:bg-primary-700 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {t('g_publish')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default function AthleteFeed({ setPage }) {
  const { t } = useLang()
  const { posts: storePosts, addPost, removePost } = usePublications()
  const [connected, setConnected] = useState({})
  const handleConnect = (name) =>
    setConnected((c) => ({ ...c, [name]: getAutoApprove() ? 'connected' : 'pending' }))
  const handlePost = (post) => addPost(post)
  const posts = [...storePosts, ...feedItems]

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F4F2EE' }}>
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-5 lg:justify-center">

          {/* Feed */}
          <div className="w-full lg:w-[580px] space-y-3">
            <PostComposer onPost={handlePost} />
            {posts.map((item, i) => (
              <div key={i}>
                {(i + 1) % 3 === 0 && (
                  <p className="text-[11px] text-gray-400 mb-1.5 ml-1">{t('af_suggested')}</p>
                )}
                <div className="bg-white rounded-lg p-4" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
                  <PostHeader kind={item.kind} name={item.name} role={item.role} time={item.time} onDelete={item.type === 'user-post' && item.id ? () => removePost(item.id) : undefined} />

                  {item.type !== 'platform' && item.content && (
                    <p className="text-gray-700 text-sm leading-relaxed mb-3 whitespace-pre-wrap">{item.content}</p>
                  )}

                  {item.images && item.images.length > 0 && (
                    <div className={`grid gap-1.5 mb-3 ${item.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                      {item.images.map((url, idx) => (
                        <img key={idx} src={url} alt="publicación" className="w-full h-56 object-cover rounded-lg border border-gray-100" />
                      ))}
                    </div>
                  )}

                  {item.type === 'convocatoria' && (
                    <>
                      <div className="rounded-lg p-3 flex items-center justify-between gap-3" style={{ backgroundColor: '#F0FBF6' }}>
                        <span className="text-xs font-semibold text-white bg-[#1D9E75] rounded-full px-3 py-1 flex-shrink-0">
                          {item.convocatoria.position}
                        </span>
                        <div className="flex-1 min-w-0 text-center">
                          <p className="font-bold text-gray-900 text-sm truncate">{item.convocatoria.club}</p>
                          <p className="text-gray-500 text-xs">{item.convocatoria.city} · {item.convocatoria.date}</p>
                        </div>
                        <span className={`text-xs font-semibold rounded-full px-3 py-1 flex-shrink-0 ${
                          item.convocatoria.cost === 'Sin costo' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {item.convocatoria.cost}
                        </span>
                      </div>
                      <button className="w-full mt-3 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold py-2 rounded transition-colors">
                        {t('cv_apply')}
                      </button>
                    </>
                  )}

                  {item.type === 'fichaje' && (
                    <div className="rounded-lg p-4" style={{ backgroundColor: '#0F2E1A' }}>
                      <p className="text-[10px] font-bold text-white tracking-widest mb-3">
                        🏆 FICHAJE CONFIRMADO
                      </p>
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <span className="text-xl font-bold text-white">{item.fichaje.player}</span>
                        <span className="text-white text-lg">→</span>
                        <span className="text-xl font-bold text-white">{item.fichaje.club}</span>
                      </div>
                      <p className="text-white text-xs" style={{ opacity: 0.6 }}>
                        {item.fichaje.city} · {item.fichaje.league}
                      </p>
                    </div>
                  )}

                  {item.type === 'rep-joined' && (
                    <div className="rounded-lg p-3 flex items-center justify-between gap-3" style={{ backgroundColor: '#EFF6FF' }}>
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-[#185FA5] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                          {initials(item.rep.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900 text-sm truncate">{item.rep.name}</p>
                          <p className="text-gray-500 text-xs">{item.rep.players} jugadores disponibles</p>
                        </div>
                      </div>
                      <button className="text-xs font-semibold text-[#185FA5] bg-white border border-[#185FA5]/30 hover:bg-blue-50 rounded px-3 py-1.5 transition-colors flex-shrink-0">
                        Ver cartera
                      </button>
                    </div>
                  )}

                  {item.type === 'platform' && (
                    <>
                      <p className="text-gray-700 text-sm leading-relaxed mb-3">{item.content}</p>
                      <span className="inline-block text-xs font-medium text-primary-700 bg-primary-50 border border-primary-200 rounded-full px-2.5 py-0.5">
                        ScoutField
                      </span>
                    </>
                  )}

                  <ReactionRow likes={item.likes} comments={item.comments} />
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-[300px] space-y-3">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  CM
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Carlos Mendoza</p>
                  <p className="text-gray-400 text-xs">Portero · Bogotá, Colombia</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 font-medium mb-1.5">{t('af_profile_pct')}</p>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
                <div className="h-full bg-primary-600 rounded-full" style={{ width: '60%' }} />
              </div>
              <p className="text-gray-500 text-xs leading-relaxed mb-3">
                {t('af_profile_desc')}
              </p>
              <button
                onClick={() => setPage('onboarding-athlete')}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold py-2 rounded transition-colors"
              >
                {t('af_complete')}
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h2 className="font-semibold text-gray-900 text-sm mb-3">{t('af_conv_for_you')}</h2>
              <div className="space-y-2">
                {sidebarConvocatorias.map((c) => (
                  <div key={c.club} className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{c.club}</p>
                      <p className="text-xs text-gray-400">{c.position} · {c.city}</p>
                    </div>
                    <span className="text-xs font-semibold text-green-700 bg-green-50 border border-green-200 rounded-full px-2 py-0.5 flex-shrink-0">
                      {c.cost}
                    </span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setPage('convocatorias')}
                className="w-full mt-3 text-xs font-medium border border-gray-300 text-gray-600 hover:bg-gray-50 rounded py-1.5 transition-colors"
              >
                {t('g_see_all')}
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h2 className="font-semibold text-gray-900 text-sm mb-3">{t('af_people')}</h2>
              <div className="space-y-3">
                {peopleYouMayKnow.map((p) => (
                  <div key={p.name} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                        {initials(p.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.role} · {p.city}</p>
                      </div>
                    </div>
                    {connected[p.name] === 'connected' ? (
                      <span className="text-xs font-medium text-green-600 bg-green-50 border border-green-200 rounded px-2.5 py-1 flex-shrink-0">
                        {t('g_connected')} ✓
                      </span>
                    ) : connected[p.name] === 'pending' ? (
                      <span className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded px-2.5 py-1 flex-shrink-0">
                        {t('g_pending')}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleConnect(p.name)}
                        className="text-xs font-semibold bg-primary-600 hover:bg-primary-700 text-white rounded px-2.5 py-1 transition-colors flex-shrink-0"
                      >
                        {t('g_connect')}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

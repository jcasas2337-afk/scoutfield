import { useState } from 'react'
import ChatModal from './ChatModal.jsx'
import { usePublications } from '../store.jsx'
import { useLang } from '../i18n.jsx'

const experiences = [
  {
    club: 'Deportivo Fontibón FC',
    league: 'Liga Bogotá, División A',
    period: '2023 a Presente',
    duration: '2 años',
    desc: 'Titular indiscutido. 28 partidos, 14 porterías imbatidas. Campeón y ascenso a División A en 2024.',
  },
  {
    club: 'Atlético Bosa',
    league: 'Liga Bogotá, División B',
    period: '2021 a 2023',
    duration: '2 años',
    desc: '45 partidos como portero titular. Finalista Copa Bogotá 2022, atajé 2 penales en la tanda de semifinal.',
  },
  {
    club: 'Escuela Carlos Sánchez',
    league: 'Categoría Sub-20',
    period: '2019 a 2021',
    duration: '2 años',
    desc: 'Formación en categorías inferiores. Capitán del equipo Sub-20 en la temporada final.',
  },
]

export default function AthleteProfile({ setPage }) {
  const [lookingForClub, setLookingForClub] = useState(true)
  const [linkCopied, setLinkCopied] = useState(false)
  const [connectStatus, setConnectStatus] = useState('none') // 'none' | 'sent' | 'connected'
  const [msgPolicy, setMsgPolicy] = useState('open') // 'open' | 'approval'
  const [chatOpen, setChatOpen] = useState(false)
  const [tab, setTab] = useState('perfil')
  const { posts, removePost } = usePublications()
  const { t } = useLang()

  const handleConnect = () => {
    if (connectStatus !== 'none') return
    setConnectStatus('sent')
    setTimeout(() => setConnectStatus('connected'), 1500)
  }

  const handleCopy = () => {
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2500)
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Cover, thin, neutral */}
      <div className="h-28 bg-gray-200" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 pb-16 space-y-3">

        {/* Profile card */}
        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

            <div className="flex items-end gap-4">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full border-4 border-white bg-gray-200 text-gray-600 flex items-center justify-center text-xl font-bold shadow-sm flex-shrink-0 -mt-10">
                CM
              </div>
              <div className="pb-1">
                {/* Looking for club status */}
                {lookingForClub ? (
                  <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-2.5 py-1 rounded-full mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                    {t('ap_seeking')}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-500 border border-gray-200 text-xs font-medium px-2.5 py-1 rounded-full mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
                    {t('ap_not_seeking')}
                  </span>
                )}
                <h1 className="text-lg font-bold text-gray-900">Carlos Mendoza</h1>
                <p className="text-gray-500 text-sm">Portero · 21 años · Bogotá, Colombia</p>
                <p className="text-gray-400 text-xs mt-0.5">Deportivo Fontibón FC · Liga Bogotá División A</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:pt-8 flex-wrap">
              <button
                onClick={() => setPage('onboarding-athlete')}
                className="text-sm font-semibold px-4 py-1.5 rounded bg-primary-600 hover:bg-primary-700 text-white transition-colors"
              >
                {t('ap_edit')}
              </button>
              <button
                onClick={() => setLookingForClub(!lookingForClub)}
                className="text-xs font-medium border border-gray-300 text-gray-600 px-3 py-1.5 rounded hover:bg-gray-50 transition-colors"
              >
                {lookingForClub ? t('ap_stop_seeking') : t('ap_start_seeking')}
              </button>
              <button
                onClick={handleConnect}
                disabled={connectStatus !== 'none'}
                className={`text-sm font-semibold px-4 py-1.5 rounded border transition-colors ${
                  connectStatus === 'none'
                    ? 'border-primary-600 text-primary-600 hover:bg-primary-50'
                    : 'border-gray-200 text-gray-400 bg-gray-50'
                }`}
              >
                {connectStatus === 'none' && t('g_connect')}
                {connectStatus === 'sent' && t('g_request_sent')}
                {connectStatus === 'connected' && `${t('g_connected')} ✓`}
              </button>
              <button
                onClick={() => setChatOpen(true)}
                className="text-sm font-semibold px-4 py-1.5 rounded bg-primary-600 hover:bg-primary-700 text-white transition-colors"
              >
                {t('g_contact')}
              </button>
            </div>
          </div>

          {/* Info pills */}
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100 text-xs text-gray-500">
            {['Semiprofesional', 'Pie derecho', '1,86 m · 80 kg', 'Sin contrato', 'Pasaporte colombiano'].map((t) => (
              <span key={t} className="bg-gray-100 px-2.5 py-1 rounded-full">{t}</span>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border border-gray-200 rounded-lg p-1 flex gap-1">
          {[['perfil', t('g_tab_profile')], ['publicaciones', t('g_tab_posts')]].map(([v, l]) => (
            <button key={v} onClick={() => setTab(v)}
              className={`flex-1 text-sm font-medium py-2 rounded transition-colors ${tab === v ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}>
              {l}{v === 'publicaciones' && posts.length > 0 ? ` (${posts.length})` : ''}
            </button>
          ))}
        </div>

        {tab === 'publicaciones' && (
          <div className="space-y-3">
            {posts.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-lg p-8 text-center text-sm text-gray-500">
                {t('ap_no_posts')}
              </div>
            ) : posts.map((p) => (
              <div key={p.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#2C2C2C] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">CM</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 leading-tight">{p.name}</p>
                      <p className="text-xs text-gray-400 leading-tight">{p.time || 'Ahora'}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => { if (window.confirm(t('g_delete_confirm'))) removePost(p.id) }}
                    className="text-xs font-medium text-red-600 hover:bg-red-50 rounded px-2 py-1 flex-shrink-0 transition-colors"
                  >
                    {t('g_delete')}
                  </button>
                </div>
                {p.content && <p className="text-sm text-gray-700 whitespace-pre-wrap mb-2">{p.content}</p>}
                {p.images && p.images.length > 0 && (
                  <div className={`grid gap-1.5 ${p.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                    {p.images.map((url, i) => <img key={i} src={url} alt="" className="w-full h-56 object-cover rounded-lg border border-gray-100" />)}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === 'perfil' && (
        <div className="space-y-3">
        {/* Buscando club banner */}
        {lookingForClub && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
              <h2 className="font-semibold text-green-800 text-sm">{t('ap_banner_title')}</h2>
            </div>
            <p className="text-green-900 text-sm leading-relaxed mb-3">
              Estoy buscando equipo regional, Federal A o liga del ascenso, dentro o fuera de Colombia. Cuento con disponibilidad para viajar y reubicarme.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {['Regional', 'Federal A', 'Ascenso', 'Disponible para viajar'].map((t) => (
                <span key={t} className="text-xs font-medium text-green-700 bg-white border border-green-200 px-2.5 py-1 rounded-full">{t}</span>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-3">

            {/* Acerca de */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_about')}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Soy portero con 6 años de experiencia en ligas de Bogotá. Me caracterizo por mis reflejos rápidos, buena salida al balón y comunicación constante con la defensa. He sido titular en más de 100 partidos y fui parte del equipo que ascendió a División A en 2024.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mt-3">
                Busco dar el salto al fútbol profesional o semiprofesional fuera de Bogotá. Disponible para prueba o préstamo desde julio 2026. Sin inconveniente en relocalización.
              </p>
            </div>

            {/* Lo que busco */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_looking')}</h2>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {[
                  { label: t('ap_look_l1'), value: 'Préstamo o prueba' },
                  { label: t('ap_look_l2'), value: 'Rodaje y minutos de juego' },
                  { label: t('ap_look_l3'), value: 'Inmediata (julio 2026)' },
                  { label: t('ap_look_l4'), value: 'Sin cargo de transferencia' },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p className="text-xs text-gray-400 mb-0.5 uppercase tracking-wide font-medium">{label}</p>
                    <p className="text-gray-800 font-medium text-sm">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_stats')}</h2>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { value: '105', label: t('ap_st1') },
                  { value: '14',  label: t('ap_st2') },
                  { value: '6',   label: t('ap_st3') },
                ].map(({ value, label }) => (
                  <div key={label} className="border border-gray-100 rounded-lg p-4">
                    <div className="text-xl font-bold text-gray-900">{value}</div>
                    <div className="text-xs text-gray-400 mt-1">{label}</div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3">Referencia: Liga Bogotá 2025</p>
            </div>

            {/* Experience */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-4">{t('ap_career')}</h2>
              <div className="space-y-5">
                {experiences.map(({ club, league, period, duration, desc }, i) => (
                  <div key={club} className="flex gap-3">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="w-9 h-9 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 text-xs font-semibold">
                        {club.slice(0, 2).toUpperCase()}
                      </div>
                      {i < experiences.length - 1 && (
                        <div className="w-px flex-1 bg-gray-200 mt-2 min-h-4" />
                      )}
                    </div>
                    <div className="pb-5 flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{club}</p>
                      <p className="text-gray-500 text-xs">{league}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{period} · {duration}</p>
                      <p className="text-gray-600 text-sm mt-2 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Photos */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_photos')}</h2>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { bg: 'bg-gray-200', label: 'Partido vs. Atlético Bosa' },
                  { bg: 'bg-gray-300', label: 'Entrenamiento' },
                  { bg: 'bg-gray-200', label: 'Copa Bogotá 2022' },
                  { bg: 'bg-gray-300', label: 'Semifinal Copa' },
                  { bg: 'bg-gray-200', label: 'Calentamiento' },
                  { bg: 'bg-gray-300', label: 'Con el equipo' },
                ].map(({ bg, label }) => (
                  <div key={label} className={`aspect-square ${bg} rounded flex items-end overflow-hidden relative group cursor-pointer`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-black/50 px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white text-xs truncate">{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Video */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_video')}</h2>
              <div className="space-y-2">
                {[
                  { title: 'Highlights temporada 2025', url: 'youtube.com/watch?v=ejemplo123' },
                  { title: 'Mejores atajadas', url: 'youtube.com/watch?v=ejemplo456' },
                ].map(({ title, url }) => (
                  <a
                    key={title}
                    href="#"
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded hover:bg-gray-50 transition-colors group"
                  >
                    <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800 group-hover:text-primary-600">{title}</p>
                      <p className="text-xs text-gray-400">{url}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-3">

            {/* Logros */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_achievements')}</h2>
              <ul className="space-y-2.5">
                {[
                  'Campeón y ascenso con Deportivo Fontibón FC (2024)',
                  '14 porterías imbatidas en Liga Bogotá 2025',
                  'Finalista Copa Bogotá 2022',
                  'Capitán Sub-20 · Escuela Carlos Sánchez',
                ].map((h) => (
                  <li key={h} className="text-sm text-gray-600 flex gap-2">
                    <span className="text-gray-300 flex-shrink-0">•</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Formación */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_education')}</h2>
              <p className="text-sm text-gray-700 font-medium">Escuela Carlos Sánchez</p>
              <p className="text-xs text-gray-400 mt-0.5">Categorías inferiores · 2017 a 2019</p>
            </div>

            {/* Compartir */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_share')}</h2>
              <div className="bg-gray-50 border border-gray-200 rounded px-3 py-2 text-xs text-gray-500 font-mono mb-3 truncate">
                scoutfield.com/atleta/carlos-mendoza
              </div>
              <button
                onClick={handleCopy}
                className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm font-medium py-2 rounded transition-colors"
              >
                {linkCopied ? t('g_copied') : t('g_copy_link')}
              </button>
            </div>

            {/* Configuración de mensajes */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_msg_config')}</h2>
              <div className="space-y-2.5">
                {[
                  { value: 'open', label: t('ap_msg_open'), desc: t('ap_msg_open_d') },
                  { value: 'approval', label: t('ap_msg_approval'), desc: t('ap_msg_approval_d') },
                ].map(({ value, label, desc }) => (
                  <label key={value} className="flex items-start gap-2.5 cursor-pointer select-none">
                    <div className={`w-4 h-4 mt-0.5 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${
                      msgPolicy === value ? 'border-primary-600' : 'border-gray-300'
                    }`}>
                      {msgPolicy === value && <div className="w-2 h-2 rounded-full bg-primary-600" />}
                    </div>
                    <div onClick={() => setMsgPolicy(value)}>
                      <p className="text-sm text-gray-800 font-medium">{label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
        </div>
        )}
      </div>

      {chatOpen && (
        <ChatModal
          athlete={{ name: 'Carlos Mendoza', initials: 'CM', subtitle: 'Portero · Bogotá, Colombia' }}
          locked={msgPolicy === 'approval' && connectStatus !== 'connected'}
          connectStatus={connectStatus}
          onConnect={handleConnect}
          onClose={() => setChatOpen(false)}
        />
      )}
    </div>
  )
}

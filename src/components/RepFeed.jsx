import { useLang } from '../i18n.jsx'
import { usePublications } from '../store.jsx'
import PostCard from './PostCard.jsx'

const initials = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

const roster = [
  { name: 'Carlos Mendoza',  available: true },
  { name: 'Lucía Herrera',   available: true },
  { name: 'Esteban Rojas',   available: false },
]

const activeClubs = [
  { name: 'Club América',  position: 'Mediocampista ofensivo' },
  { name: 'Deportivo Cali', position: 'Delantero' },
]

const Card = ({ children, className = '', style }) => (
  <div className={`rounded-lg p-4 ${className}`} style={style}>
    {children}
  </div>
)

export default function RepFeed({ setPage }) {
  const { t } = useLang()
  const { posts } = usePublications()
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F4F2EE' }}>
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-5 lg:justify-center">

          {/* Feed */}
          <div className="w-full lg:w-[580px] space-y-3">
            <div className="mb-1">
              <h1 className="text-xl font-bold text-gray-900">{t('rf_title')}</h1>
              <p className="text-gray-500 text-sm mt-0.5">{t('rf_sub')}</p>
            </div>

            {posts.map((p) => <PostCard key={p.id} post={p} />)}

            {/* CARD 1 — Club posted open position */}
            <Card className="border-l-[3px] border-[#185FA5]" style={{ backgroundColor: '#EFF6FF' }}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#1D9E75] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                  CA
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">Club América</span> {t('rf_posted_position')}
                  </p>
                  <p className="text-[13px] text-[#888]">Hace 1 hora</p>
                </div>
              </div>
              <div className="bg-white border border-blue-100 rounded-lg p-3 mb-3">
                <p className="font-semibold text-gray-900 text-sm">{t('rf_looking')} Mediocampista ofensivo</p>
                <p className="text-gray-500 text-xs mt-0.5">Ciudad de México · Profesional · Urgente</p>
              </div>
              <button className="w-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold py-2 rounded transition-colors">
                {t('rf_have_players')}
              </button>
            </Card>

            {/* CARD 2 — New unrepresented athlete */}
            <Card className="bg-white" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
              <h2 className="font-semibold text-gray-900 text-sm mb-3">{t('rf_new_unrep')}</h2>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  FC
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 text-sm">Fabián Castro</p>
                  <p className="text-gray-400 text-xs">Portero · Amateur · Soacha</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">9 partidos · 6 atajadas/partido</p>
                </div>
              </div>
              <span className="inline-block text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-0.5 mb-3">
                {t('rf_seeking_rep')}
              </span>
              <button className="w-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold py-2 rounded transition-colors block">
                {t('rf_contact_player')}
              </button>
            </Card>

            {/* CARD 3 — Signing confirmed (market intel) */}
            <Card style={{ backgroundColor: '#F0FBF6' }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm">🏆</span>
                <h2 className="font-semibold text-gray-900 text-sm">{t('rf_signing')}</h2>
              </div>
              <p className="text-gray-800 text-sm font-medium mb-1">Hernán Benites firmó con San Marcos FC</p>
              <p className="text-gray-500 text-xs mb-2">Representado por: Agencia ABC</p>
              <p className="text-gray-400 text-xs">Este jugador ya no está disponible</p>
            </Card>

            {/* CARD 4 — Your roster activity */}
            <Card style={{ backgroundColor: '#F8F8F8' }}>
              <h2 className="font-semibold text-gray-900 text-sm mb-3">{t('rf_week_roster')}</h2>
              <ul className="text-sm text-gray-600 space-y-1.5 list-disc pl-5 mb-3">
                <li>3 clubes vieron tus jugadores</li>
                <li>Rodrigo Torres recibió 2 mensajes</li>
                <li>Tu catálogo fue visto 8 veces</li>
              </ul>
              <button disabled className="w-full flex items-center justify-center gap-2 bg-gray-200 text-gray-400 text-sm font-semibold py-2 rounded cursor-not-allowed">
                🔒 {t('rf_full_analytics')}
              </button>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-[300px] space-y-3">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h2 className="font-semibold text-gray-900 text-sm mb-3">{t('rf_your_roster')}</h2>
              <div className="space-y-2 mb-3">
                {roster.map((p) => (
                  <div key={p.name} className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full inline-block flex-shrink-0 ${p.available ? 'bg-[#1D9E75]' : 'bg-gray-300'}`} />
                    <span className="text-sm text-gray-700 truncate">{p.name}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => setPage('scout-profile')} className="w-full text-xs font-medium border border-gray-300 text-gray-600 hover:bg-gray-50 rounded py-1.5 transition-colors">
                {t('rf_view_roster')}
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h2 className="font-semibold text-gray-900 text-sm mb-3">{t('rf_active_clubs')}</h2>
              <div className="space-y-2.5">
                {activeClubs.map((c) => (
                  <div key={c.name}>
                    <p className="text-sm text-gray-700">{c.name}</p>
                    <p className="text-xs text-gray-400 mb-0.5">{c.position}</p>
                    <button onClick={() => setPage('club-profile')} className="text-xs font-medium text-primary-600 hover:text-primary-700">
                      {t('rf_view_position')}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h2 className="font-semibold text-gray-900 text-sm mb-3">{t('rf_your_catalog')}</h2>
              <p className="text-sm text-gray-700 mb-1">Compartido 3 veces esta semana</p>
              <p className="text-sm text-gray-700 mb-3">Visto por 5 clubes</p>
              <button onClick={() => setPage('scout-profile')} className="w-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold py-2 rounded transition-colors">
                {t('rf_share_catalog')}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

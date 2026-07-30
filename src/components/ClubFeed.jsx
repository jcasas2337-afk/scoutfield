import { useLang } from '../i18n.jsx'
import { usePublications } from '../store.jsx'
import PostCard from './PostCard.jsx'

const initials = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

const newAthletes = [
  { name: 'Esteban Rojas', position: 'Portero',          city: 'Bogotá' },
  { name: 'Fabián Castro', position: 'Portero · Amateur', city: 'Soacha' },
  { name: 'Julián Torres', position: 'Portero · Sub-23',  city: 'Bogotá' },
]

const activeConvocatorias = [
  { position: 'Lateral derecho', applicants: 12 },
  { position: 'Portero',         applicants: 3 },
]

const savedSearches = [
  { label: 'Portero · Bogotá', status: 'Disponible (8 nuevos)', hasNew: true },
  { label: 'Mediocampista · Colombia', status: '3 nuevos', hasNew: true },
]

const Card = ({ children, className = '', style }) => (
  <div className={`rounded-lg p-4 ${className}`} style={style}>
    {children}
  </div>
)

export default function ClubFeed({ setPage }) {
  const { t } = useLang()
  const { posts } = usePublications()
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F4F2EE' }}>
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-5 lg:justify-center">

          {/* Feed */}
          <div className="w-full lg:w-[580px] space-y-3">
            <div className="mb-1">
              <h1 className="text-xl font-bold text-gray-900">{t('cf_title')}</h1>
              <p className="text-gray-500 text-sm mt-0.5">{t('cf_sub')}</p>
            </div>

            {posts.map((p) => <PostCard key={p.id} post={p} />)}

            {/* CARD 1 — New matching athletes */}
            <Card className="border-l-[3px] border-[#1D9E75]" style={{ backgroundColor: '#F0FBF6' }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#1D9E75] inline-block" />
                <h2 className="font-semibold text-gray-900 text-sm">{t('cf_new_athletes')}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
                {newAthletes.map((a) => (
                  <div key={a.name} className="bg-white border border-gray-200 rounded-lg p-2.5 flex flex-col items-center text-center">
                    <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold mb-1.5">
                      {initials(a.name)}
                    </div>
                    <p className="font-medium text-gray-900 text-xs truncate w-full">{a.name}</p>
                    <p className="text-gray-400 text-xs truncate w-full">{a.position} · {a.city}</p>
                    <span className="inline-block text-[10px] font-medium text-green-700 bg-green-50 border border-green-200 rounded-full px-2 leading-4 mt-1">
                      {t('cf_available')}
                    </span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setPage('search')}
                className="border border-primary-600 text-primary-600 hover:bg-primary-50 text-sm font-semibold rounded px-4 py-1.5 transition-colors"
              >
                {t('cf_view_all')} (8)
              </button>
            </Card>

            {/* CARD 2 — Trial application received */}
            <Card className="bg-white" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
              <div className="flex items-start gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                  CM
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">Carlos Mendoza</span> {t('cf_applied_tryout')}
                  </p>
                  <p className="text-[13px] text-[#888]">Hace 3 horas</p>
                </div>
              </div>
              <p className="text-gray-500 text-xs mb-3">Portero · Bogotá · Semiprofesional</p>
              <div className="flex items-center gap-2">
                <button onClick={() => setPage('athlete')} className="flex-1 text-sm font-medium border border-gray-300 text-gray-600 hover:bg-gray-50 rounded px-3 py-1.5 transition-colors">
                  {t('g_view_profile')}
                </button>
                <button className="flex-1 text-sm font-semibold bg-primary-600 hover:bg-primary-700 text-white rounded px-3 py-1.5 transition-colors">
                  {t('g_contact')}
                </button>
              </div>
            </Card>

            {/* CARD 3 — Rep shared catalogue */}
            <Card className="bg-white" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
              <div className="flex items-start gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-[#185FA5] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                  RV
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">Rodrigo Vega</span> {t('cf_shared_catalog')}
                  </p>
                  <p className="text-[13px] text-[#888]">Ayer</p>
                </div>
              </div>
              <p className="text-gray-500 text-xs mb-3">12 jugadores disponibles, incluye 2 porteros</p>
              <button onClick={() => setPage('scout-profile')} className="w-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold py-2 rounded transition-colors">
                {t('cf_view_catalog')}
              </button>
            </Card>

            {/* CARD 4 — Market activity */}
            <Card style={{ backgroundColor: '#F8F8F8' }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded bg-primary-600 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                  SF
                </div>
                <h2 className="font-semibold text-gray-900 text-sm">{t('cf_week_region')}</h2>
              </div>
              <ul className="text-sm text-gray-600 space-y-1.5 list-disc pl-5">
                <li>24 jugadores nuevos en Bogotá</li>
                <li>3 representantes activos en Colombia</li>
                <li>8 convocatorias publicadas esta semana</li>
              </ul>
            </Card>

            {/* CARD 5 — Suggested athlete */}
            <Card className="bg-white" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
              <p className="text-xs font-medium text-gray-400 mb-2">{t('cf_featured')}</p>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  JT
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 text-sm">Julián Torres</p>
                  <p className="text-gray-400 text-xs">Portero · Sub-23 · Bogotá</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[11px] text-gray-500">12 partidos · 8 atajadas/partido</span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-primary-700 bg-primary-50 border border-primary-200 rounded-full px-2 leading-4">
                      ▶ Video
                    </span>
                  </div>
                </div>
              </div>
              <button onClick={() => setPage('athlete')} className="w-full border border-gray-300 text-gray-600 hover:bg-gray-50 text-sm font-medium py-2 rounded transition-colors">
                {t('cf_view_full')}
              </button>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-[300px] space-y-3">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h2 className="font-semibold text-gray-900 text-sm mb-3">{t('cf_active_conv')}</h2>
              <div className="space-y-2 mb-3">
                {activeConvocatorias.map((c) => (
                  <div key={c.position} className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">{c.position}</span>
                    <span className="text-gray-400 text-xs">{c.applicants} {t('cf_applicants')}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => setPage('convocatorias')} className="w-full text-xs font-medium border border-gray-300 text-gray-600 hover:bg-gray-50 rounded py-1.5 transition-colors">
                {t('cf_manage_conv')}
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h2 className="font-semibold text-gray-900 text-sm mb-3">{t('cf_saved')}</h2>
              <div className="space-y-2.5">
                {savedSearches.map((s) => (
                  <div key={s.label} className="flex items-start gap-2">
                    {s.hasNew && <span className="w-2 h-2 rounded-full bg-[#1D9E75] inline-block mt-1.5 flex-shrink-0" />}
                    <div className="min-w-0">
                      <p className="text-sm text-gray-700 truncate">{s.label}</p>
                      <p className="text-xs text-gray-400">{s.status}</p>
                    </div>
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

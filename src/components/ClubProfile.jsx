import { useState } from 'react'
import { getClubProfile } from '../settings.js'
import { usePublications } from '../store.jsx'
import { useLang } from '../i18n.jsx'

const squad = [
  { name: 'Carlos Mendoza',   position: 'Portero',           age: 21, flag: '🇨🇴' },
  { name: 'Sebastián López',  position: 'Delantero',         age: 25, flag: '🇨🇴' },
  { name: 'Andrés Peña',      position: 'Defensa central',   age: 28, flag: '🇨🇴' },
  { name: 'Mateo Gutiérrez',  position: 'Mediocampista',     age: 23, flag: '🇦🇷' },
  { name: 'Julián Torres',    position: 'Portero',           age: 19, flag: '🇨🇴' },
  { name: 'Fabián Castro',    position: 'Lateral derecho',   age: 22, flag: '🇨🇴' },
  { name: 'Esteban Rojas',    position: 'Defensa',           age: 20, flag: '🇨🇴' },
]

const seededPositions = [
  { position: 'Lateral derecho',          level: 'División A',       urgency: 'Urgente' },
  { position: 'Delantero centro Sub-23',  level: 'Cualquier nivel',  urgency: 'Próxima temporada' },
  { position: 'Mediocampista defensivo',  level: 'Profesional',      urgency: 'Inmediata' },
]

const facilities = [
  { bg: 'bg-gray-200', label: 'Estadio Municipal' },
  { bg: 'bg-gray-300', label: 'Cancha de entrenamiento' },
  { bg: 'bg-gray-200', label: 'Camerinos' },
  { bg: 'bg-gray-300', label: 'Gimnasio' },
  { bg: 'bg-gray-200', label: 'Sede administrativa' },
  { bg: 'bg-gray-300', label: 'Cantera Sub-20' },
]

const initials = (name) => (name || '?').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

// Seeded fallback so the demo profile isn't empty before any real registration.
const seededClub = {
  entityType: 'Club profesional',
  clubName: 'Club Atlético Peñarol',
  city: 'Bogotá',
  country: '🇨🇴 Colombia',
  league: 'Liga Bogotá, División A',
  division: '',
  founded: '1998',
  contactName: 'Jorge Martínez',
  contactRole: 'Director técnico',
  email: 'contacto@penarolfc.com',
  positionsNeeded: '',
  levelSeeking: '',
  availabilityPreference: '',
}

const slugify = (s = '') =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const parsePositions = (text, level, urgency) => {
  const items = (text || '').split(/[\n,]+/).map((s) => s.trim()).filter(Boolean)
  if (!items.length) return null
  return items.map((p) => ({ position: p, level: level || 'Cualquier nivel', urgency: urgency || 'Inmediata' }))
}

const locationLine = (city, country) => [city, country].filter(Boolean).join(', ')

function PubTabs({ tab, setTab, count }) {
  const { t } = useLang()
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-1 flex gap-1">
      {[['perfil', t('g_tab_profile')], ['convocatorias', t('cv_title')]].map(([v, l]) => (
        <button key={v} onClick={() => setTab(v)}
          className={`flex-1 text-sm font-medium py-2 rounded transition-colors ${tab === v ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}>
          {l}{v === 'convocatorias' && count > 0 ? ` (${count})` : ''}
        </button>
      ))}
    </div>
  )
}

function ConvocatoriasList({ items }) {
  const { t } = useLang()
  const { removeConvocatoria } = usePublications()
  if (!items.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center text-sm text-gray-500">
        {t('cp_no_conv')}
      </div>
    )
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map((c) => (
        <div key={c.id || c.title} className="bg-white border border-gray-200 rounded-lg p-4">
          {c.flyer && <img src={c.flyer} alt="flyer" className="w-full h-32 object-cover rounded mb-3 border border-gray-100" />}
          <p className="font-semibold text-gray-900 text-sm mb-1">{c.title}</p>
          <p className="text-gray-400 text-xs mb-2">{[c.city, c.date].filter(Boolean).join(' · ')}</p>
          <div className="flex flex-wrap gap-2">
            {c.birthYears && <span className="text-xs font-medium border rounded-full px-2.5 py-0.5 bg-gray-100 text-gray-600 border-gray-200">{c.birthYears}</span>}
            <span className={`text-xs font-medium border rounded-full px-2.5 py-0.5 ${c.cost === 'Sin costo' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>{c.cost}</span>
          </div>
          {c.own && (
            <button
              onClick={() => { if (window.confirm(t('g_delete_confirm'))) removeConvocatoria(c.id) }}
              className="mt-3 text-xs font-medium text-red-600 hover:bg-red-50 rounded px-2 py-1 transition-colors"
            >
              {t('g_delete')}
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

/* ---------------- Institution (club / academia) ---------------- */

function InstitutionProfile({ setPage, data, own }) {
  const { t } = useLang()
  const [linkCopied, setLinkCopied] = useState(false)
  const [showAllSquad, setShowAllSquad] = useState(false)
  const [tab, setTab] = useState('perfil')
  const { convocatorias } = usePublications()
  const myConvocatorias = convocatorias.filter((c) => c.club === data.clubName)
  const handleCopy = () => {
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2500)
  }

  const isAcademia = data.entityType === 'Academia / club formativo'
  const label = isAcademia ? t('cp_type_academia') : t('cp_type_club')
  const positions = parsePositions(data.positionsNeeded, data.levelSeeking, data.availabilityPreference) || seededPositions
  const subtitle = [[data.league, data.division].filter(Boolean).join(', '), locationLine(data.city, data.country)]
    .filter(Boolean)
    .join(' · ')

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="h-32 bg-primary-700" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 pb-16 space-y-3">

        {/* Profile card */}
        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

            <div className="flex items-end gap-4">
              <div className="w-20 h-20 rounded-xl border-4 border-white bg-primary-600 text-white flex items-center justify-center text-xl font-bold shadow-sm flex-shrink-0 -mt-10">
                {initials(data.clubName)}
              </div>
              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                    {t('cp_seeking')}
                  </span>
                  <span className="inline-flex items-center bg-primary-50 text-primary-700 border border-primary-200 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {label}
                  </span>
                </div>
                <h1 className="text-lg font-bold text-gray-900">{data.clubName}</h1>
                {subtitle && <p className="text-gray-500 text-sm">{subtitle}</p>}
                {data.founded && (
                  <p className="text-gray-400 text-xs mt-0.5">Fundado en {data.founded} · Club afiliado a la federación</p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:pt-8 flex-wrap">
              {own ? (
                <>
                  <button
                    onClick={() => setPage('onboarding-club')}
                    className="text-sm font-medium border border-gray-300 text-gray-600 px-3 py-1.5 rounded hover:bg-gray-50 transition-colors"
                  >
                    Editar perfil
                  </button>
                  <button
                    onClick={() => setPage('search')}
                    className="text-sm font-semibold px-4 py-1.5 rounded bg-primary-600 hover:bg-primary-700 text-white transition-colors"
                  >
                    Buscar talento
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setPage('network')}
                    className="text-sm font-medium border border-gray-300 text-gray-600 px-3 py-1.5 rounded hover:bg-gray-50 transition-colors"
                  >
                    {t('cp_back_network')}
                  </button>
                  <button
                    onClick={() => setPage('inbox')}
                    className="text-sm font-semibold px-4 py-1.5 rounded bg-primary-600 hover:bg-primary-700 text-white transition-colors"
                  >
                    {t('g_contact')}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Info pills */}
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100 text-xs text-gray-500">
            {[label, t('cp_pill1'), t('cp_pill2'), t('cp_pill3')].map((pill) => (
              <span key={pill} className="bg-gray-100 px-2.5 py-1 rounded-full">{pill}</span>
            ))}
          </div>
        </div>

        <PubTabs tab={tab} setTab={setTab} count={myConvocatorias.length} />
        {tab === 'convocatorias' && <ConvocatoriasList items={myConvocatorias} />}
        {tab === 'perfil' && (
        <div className="space-y-3">
        {/* Open positions banner */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            <h2 className="font-semibold text-green-800 text-sm">{t('cp_open_positions')}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {positions.map(({ position, level, urgency }) => (
              <div key={position} className="bg-white border border-green-200 rounded-lg p-3">
                <p className="font-semibold text-gray-900 text-sm">{position}</p>
                <p className="text-gray-400 text-xs mt-0.5">{level}</p>
                <p className="text-green-700 text-xs font-medium mt-1">{urgency}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-3">

            {/* Sobre el club */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{isAcademia ? t('cp_about_academia') : t('cp_about_club')}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {data.clubName} {data.league ? `compite en ${data.league}` : 'está registrado en ScoutField'}
                {data.city ? `, con sede en ${data.city}` : ''}. Buscamos jugadores comprometidos que quieran crecer dentro de un proyecto deportivo serio, con seguimiento físico y técnico permanente.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mt-3">
                Ofrecemos pruebas periódicas para jugadores libres y representantes que quieran presentar talento. Las convocatorias activas se publican primero en ScoutField.
              </p>
            </div>

            {/* Jugadores vinculados */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-gray-900">{t('cp_squad')}</h2>
                {squad.length > 4 && (
                  <button
                    onClick={() => setShowAllSquad((v) => !v)}
                    className="text-xs font-medium text-primary-600 hover:text-primary-700"
                  >
                    {showAllSquad ? t('g_see_less') : `${t('g_see_more')} (${squad.length})`}
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(showAllSquad ? squad : squad.slice(0, 4)).map((p) => (
                  <button
                    key={p.name}
                    onClick={() => setPage('athlete')}
                    className="flex items-center gap-3 border border-gray-100 rounded-lg p-3 text-left w-full hover:border-gray-200 hover:bg-gray-50 transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      {initials(p.name)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm group-hover:text-primary-600 transition-colors">{p.name} <span className="text-xs">{p.flag}</span></p>
                      <p className="text-gray-400 text-xs">{p.position} · {p.age} años</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Instalaciones */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('cp_facilities')}</h2>
              <div className="grid grid-cols-3 gap-2">
                {facilities.map(({ bg, label: fLabel }) => (
                  <div key={fLabel} className={`aspect-square ${bg} rounded flex items-end overflow-hidden relative group cursor-pointer`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-black/50 px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-white text-xs truncate">{fLabel}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-3">

            {/* Datos de contacto */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('cp_contact_data')}</h2>
              {own && data.contactName ? (
                <div className="space-y-2.5 text-sm">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-0.5">{t('cp_responsible')}</p>
                    <p className="text-gray-800 font-medium">
                      {data.contactName}{data.contactRole ? ` · ${data.contactRole}` : ''}
                    </p>
                  </div>
                  {data.email && (
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-0.5">{t('cp_email')}</p>
                      <p className="text-gray-800 font-medium break-all">{data.email}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-500">{t('cp_connect_to_see')}</p>
              )}
            </div>

            {/* Estadísticas del club */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_stats')}</h2>
              <div className="space-y-2.5">
                {[
                  { label: t('cp_st1'), value: '512' },
                  { label: t('cp_st2'), value: '18' },
                  { label: t('cp_st3'), value: `${positions.length}` },
                ].map(({ label: sLabel, value }) => (
                  <div key={sLabel} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0 text-sm">
                    <span className="text-gray-500">{sLabel}</span>
                    <span className="font-medium text-gray-800">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Compartir perfil */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_share')}</h2>
              <div className="bg-gray-50 border border-gray-200 rounded px-3 py-2 text-xs text-gray-500 font-mono mb-3 truncate">
                scoutfield.com/club/{slugify(data.clubName)}
              </div>
              <button
                onClick={handleCopy}
                className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm font-medium py-2 rounded transition-colors"
              >
                {linkCopied ? t('g_copied') : t('g_copy_link')}
              </button>
            </div>
          </div>
        </div>
        </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- Coach (individual person) ---------------- */

const coachCareer = [
  { role: 'Director técnico',            team: 'Club Atlético Peñarol', years: '2021 — Presente' },
  { role: 'Asistente técnico',           team: 'Deportivo Fontibón',    years: '2017 — 2021' },
  { role: 'Entrenador formativo Sub-17', team: 'Academia Bogotá FC',    years: '2013 — 2017' },
]

const coachPills = ['10 años dirigiendo', 'Licencia CONMEBOL Pro', 'Categorías Sub-17 a Primera']

function CoachProfile({ setPage, data }) {
  const { t } = useLang()
  const [linkCopied, setLinkCopied] = useState(false)
  const [tab, setTab] = useState('perfil')
  const { convocatorias } = usePublications()
  const handleCopy = () => {
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2500)
  }

  const coachName = data.contactName || 'Jorge Martínez'
  const role = data.contactRole || 'Director técnico'
  const team = data.clubName || 'Club Atlético Peñarol'
  const myConvocatorias = convocatorias.filter((c) => c.club === team)
  const positions = parsePositions(data.positionsNeeded, data.levelSeeking, data.availabilityPreference) || seededPositions

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="h-32 bg-primary-700" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 pb-16 space-y-3">

        {/* Profile card */}
        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

            <div className="flex items-end gap-4">
              {/* Round avatar — a person, not an institution */}
              <div className="w-20 h-20 rounded-full border-4 border-white bg-gray-800 text-white flex items-center justify-center text-xl font-bold shadow-sm flex-shrink-0 -mt-10">
                {initials(coachName)}
              </div>
              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                    {t('cp_seeking')}
                  </span>
                  <span className="inline-flex items-center bg-primary-50 text-primary-700 border border-primary-200 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {t('cp_type_coach')}
                  </span>
                </div>
                <h1 className="text-lg font-bold text-gray-900">{coachName}</h1>
                <p className="text-gray-500 text-sm">{role} · {team}</p>
                {locationLine(data.city, data.country) && (
                  <p className="text-gray-400 text-xs mt-0.5">{locationLine(data.city, data.country)}</p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:pt-8 flex-wrap">
              <button
                onClick={() => setPage('onboarding-club')}
                className="text-sm font-medium border border-gray-300 text-gray-600 px-3 py-1.5 rounded hover:bg-gray-50 transition-colors"
              >
                {t('ap_edit')}
              </button>
              <button
                onClick={() => setPage('search')}
                className="text-sm font-semibold px-4 py-1.5 rounded bg-primary-600 hover:bg-primary-700 text-white transition-colors"
              >
                {t('cp_find_talent')}
              </button>
            </div>
          </div>

          {/* Info pills */}
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100 text-xs text-gray-500">
            {coachPills.map((t) => (
              <span key={t} className="bg-gray-100 px-2.5 py-1 rounded-full">{t}</span>
            ))}
          </div>
        </div>

        <PubTabs tab={tab} setTab={setTab} count={myConvocatorias.length} />
        {tab === 'convocatorias' && <ConvocatoriasList items={myConvocatorias} />}
        {tab === 'perfil' && (
        <div className="space-y-3">
        {/* Positions scouting */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            <h2 className="font-semibold text-green-800 text-sm">{t('cp_positions_seeking')}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {positions.map(({ position, level, urgency }) => (
              <div key={position} className="bg-white border border-green-200 rounded-lg p-3">
                <p className="font-semibold text-gray-900 text-sm">{position}</p>
                <p className="text-gray-400 text-xs mt-0.5">{level}</p>
                <p className="text-green-700 text-xs font-medium mt-1">{urgency}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-3">

            {/* Sobre el entrenador */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('cp_about_coach')}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Director técnico con más de 10 años formando y dirigiendo equipos en Colombia, desde categorías Sub-17 hasta el primer equipo. Metodología basada en el desarrollo técnico individual y la lectura táctica del juego.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mt-3">
                Busco jugadores comprometidos para reforzar el plantel actual y los procesos formativos del club. Reviso perfiles y videos directamente en ScoutField.
              </p>
            </div>

            {/* Trayectoria */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('cp_coach_career')}</h2>
              <div className="space-y-3">
                {coachCareer.map((c) => (
                  <div key={c.years} className="flex items-start gap-3 border border-gray-100 rounded-lg p-3">
                    <div className="w-9 h-9 rounded-lg bg-primary-600 text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      {initials(c.team)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 text-sm">{c.role}</p>
                      <p className="text-gray-500 text-xs">{c.team}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{c.years}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-3">

            {/* Contacto */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('cp_contact_data')}</h2>
              <div className="space-y-2.5 text-sm">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-0.5">{t('cp_coach_label')}</p>
                  <p className="text-gray-800 font-medium">{coachName} · {role}</p>
                </div>
                {data.email && (
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-0.5">{t('cp_email')}</p>
                    <p className="text-gray-800 font-medium break-all">{data.email}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Estadísticas */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_stats')}</h2>
              <div className="space-y-2.5">
                {[
                  { label: t('cp_st1'), value: '208' },
                  { label: t('cp_st_players'), value: '11' },
                  { label: t('cp_st_positions'), value: `${positions.length}` },
                ].map(({ label: sLabel, value }) => (
                  <div key={sLabel} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0 text-sm">
                    <span className="text-gray-500">{sLabel}</span>
                    <span className="font-medium text-gray-800">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Compartir perfil */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('ap_share')}</h2>
              <div className="bg-gray-50 border border-gray-200 rounded px-3 py-2 text-xs text-gray-500 font-mono mb-3 truncate">
                scoutfield.com/entrenador/{slugify(coachName)}
              </div>
              <button
                onClick={handleCopy}
                className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm font-medium py-2 rounded transition-colors"
              >
                {linkCopied ? t('g_copied') : t('g_copy_link')}
              </button>
            </div>
          </div>
        </div>
        </div>
        )}
      </div>
    </div>
  )
}

export default function ClubProfile({ setPage, viewedClub }) {
  // Viewing another club from the network: render that entity, never the logged-in user's stored profile.
  if (viewedClub) {
    const data = {
      entityType: viewedClub.subtype || 'Club profesional',
      clubName: viewedClub.name,
      city: viewedClub.city || '',
      country: '',
      league: viewedClub.league || '',
      division: '',
      founded: '',
      contactName: '',
      contactRole: '',
      email: '',
      positionsNeeded: '',
      levelSeeking: '',
      availabilityPreference: '',
    }
    return <InstitutionProfile setPage={setPage} data={data} own={false} />
  }

  // Own profile: use the data captured at registration (or the seeded demo).
  const data = getClubProfile() || seededClub
  if (data.entityType === 'Entrenador / cuerpo técnico') {
    return <CoachProfile setPage={setPage} data={data} />
  }
  return <InstitutionProfile setPage={setPage} data={data} own />
}

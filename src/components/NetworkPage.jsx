import { useState } from 'react'
import { getAutoApprove } from '../settings.js'
import { useLang } from '../i18n.jsx'

const initials = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

const kindKey = { club: 'np_kl_club', rep: 'np_kl_rep', athlete: 'np_kl_athlete', coach: 'np_kl_coach' }

function ConnectControl({ status, onConnect, size = 'lg' }) {
  const { t } = useLang()
  const base = size === 'sm' ? 'text-xs px-2.5 py-1' : 'flex-1 text-xs px-3 py-1.5'
  if (status === 'connected') {
    return <span className={`${base} font-medium text-green-600 bg-green-50 border border-green-200 rounded text-center`}>{t('g_connected')} ✓</span>
  }
  if (status === 'pending') {
    return <span className={`${base} font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded text-center`}>{t('g_pending')}</span>
  }
  return (
    <button
      onClick={onConnect}
      className={`${base} font-semibold bg-primary-600 hover:bg-primary-700 text-white rounded transition-colors`}
    >
      {t('g_connect')}
    </button>
  )
}

const pendingByType = {
  athlete: [
    { name: 'Mateo Gutiérrez', role: 'Mediocampista', city: 'Medellín' },
    { name: 'FC Santa Fe',     role: 'Club',          city: 'Bogotá' },
  ],
  representante: [
    { name: 'Lucía Herrera',    role: 'Delantera',    city: 'Cali' },
    { name: 'Club América',     role: 'Club',         city: 'Ciudad de México' },
  ],
  club: [
    { name: 'Vega Sports Management', role: 'Representante', city: 'Bogotá' },
    { name: 'Deportivo Cali',          role: 'Club',           city: 'Cali' },
  ],
}

const recentByType = {
  representante: [
    { name: 'Carlos Mendoza', role: 'Portero',   city: 'Bogotá' },
    { name: 'River Plate Filial', role: 'Club',  city: 'Montevideo' },
  ],
  club: [
    { name: 'Rodrigo Vega', role: 'Representante', city: 'Bogotá' },
    { name: 'Sebastián López', role: 'Delantero',  city: 'Bogotá' },
  ],
}

const athletePosition = 'Portero'

const clubsRecruiting = [
  { name: 'FC Santa Fe',             city: 'Bogotá',      league: 'Liga Bogotá, División A' },
  { name: 'Millonarios FC',          city: 'Bogotá',      league: 'Liga Bogotá, División A' },
  { name: 'Independiente Medellín',  city: 'Medellín',    league: 'Liga Profesional' },
  { name: 'Atlético Bosa',           city: 'Bogotá',      league: 'Liga Bogotá, División B' },
  { name: 'Envigado FC',             city: 'Medellín',    league: 'Liga Profesional' },
  { name: 'Deportivo Pasto',         city: 'Pasto',       league: 'Liga Profesional' },
  { name: 'Once Caldas',             city: 'Manizales',   league: 'Liga Profesional' },
  { name: 'Junior FC',               city: 'Barranquilla', league: 'Liga Profesional' },
]

const repsInRegion = [
  { name: 'Rodrigo Vega',           city: 'Bogotá',   players: 4 },
  { name: 'Marcela Ríos',           city: 'Medellín', players: 2 },
  { name: 'Tomás Salas',            city: 'Cali',     players: 3 },
  { name: 'Vega Sports Management', city: 'Bogotá',   players: 6 },
]

const peersLikeYou = [
  { name: 'Julián Torres',  role: 'Portero · Sub-23',  city: 'Bogotá' },
  { name: 'Esteban Rojas',  role: 'Portero',           city: 'Bogotá' },
  { name: 'Fabián Castro',  role: 'Portero · Amateur', city: 'Soacha' },
]

// Directorio combinado para la búsqueda real (clubes, representantes, atletas y entrenadores)
const directory = [
  { kind: 'club',    name: 'FC Santa Fe',            city: 'Bogotá',           league: 'Liga Bogotá, División A', subtype: 'Club profesional' },
  { kind: 'club',    name: 'Millonarios FC',         city: 'Bogotá',           league: 'Liga Bogotá, División A', subtype: 'Club profesional' },
  { kind: 'club',    name: 'Independiente Medellín', city: 'Medellín',         league: 'Liga Profesional',       subtype: 'Club profesional' },
  { kind: 'club',    name: 'Club América',           city: 'Ciudad de México', league: 'Liga MX',                subtype: 'Club profesional' },
  { kind: 'club',    name: 'Deportivo Cali',         city: 'Cali',             league: 'Liga Profesional',       subtype: 'Club profesional' },
  { kind: 'club',    name: 'Academia Talento Bogotá', city: 'Bogotá',          league: 'Formativo Sub-15 a Sub-20', subtype: 'Academia' },
  { kind: 'club',    name: 'Academia Fair Play Cali', city: 'Cali',            league: 'Formativo Sub-13 a Sub-18', subtype: 'Academia' },
  { kind: 'rep',     name: 'Rodrigo Vega',           city: 'Bogotá',           players: 4 },
  { kind: 'rep',     name: 'Marcela Ríos',           city: 'Medellín',         players: 2 },
  { kind: 'rep',     name: 'Tomás Salas',            city: 'Cali',             players: 3 },
  { kind: 'rep',     name: 'Vega Sports Management', city: 'Bogotá',           players: 6 },
  { kind: 'athlete', name: 'Julián Torres',          role: 'Portero · Sub-23',   city: 'Bogotá' },
  { kind: 'athlete', name: 'Esteban Rojas',          role: 'Portero',            city: 'Bogotá' },
  { kind: 'athlete', name: 'Fabián Castro',          role: 'Portero · Amateur',  city: 'Soacha' },
  { kind: 'athlete', name: 'Lucía Herrera',          role: 'Delantera · Sub-23', city: 'Cali' },
  { kind: 'athlete', name: 'Mateo Gutiérrez',        role: 'Mediocampista',      city: 'Medellín' },
  { kind: 'athlete', name: 'Sebastián López',        role: 'Delantero',          city: 'Bogotá' },
  { kind: 'athlete', name: 'Carlos Mendoza',         role: 'Portero',            city: 'Bogotá' },
  { kind: 'coach',   name: 'Coach Mike Johnson',     role: 'NCAA D1 · Estados Unidos', city: 'Texas' },
  { kind: 'coach',   name: 'Coach Laura Smith',      role: 'NCAA D2 · Estados Unidos', city: 'Florida' },
]

const kindLabels = {
  club: 'Club',
  rep: 'Representante',
  athlete: 'Atleta',
  coach: 'Entrenador',
}

const kindFilters = [
  { value: 'all',      labelKey: 'np_f_all' },
  { value: 'club',     labelKey: 'np_f_club' },
  { value: 'academia', labelKey: 'np_f_academia' },
  { value: 'athlete',  labelKey: 'np_f_athletes' },
  { value: 'rep',      labelKey: 'np_f_reps' },
  { value: 'coach',    labelKey: 'np_f_coaches' },
]

const cityFilters = ['Todas', ...Array.from(new Set(directory.map((e) => e.city)))]

const sectionsByType = {
  representante: [
    {
      titleKey: 'np_s_other_reps',
      people: [
        { name: 'Marcela Ríos',  role: 'Representante', city: 'Medellín' },
        { name: 'Tomás Salas',   role: 'Representante', city: 'Cali' },
      ],
    },
    {
      titleKey: 'np_s_clubs_notconn',
      people: [
        { name: 'Club América',       role: 'Club', city: 'Ciudad de México' },
        { name: 'Millonarios FC',      role: 'Club', city: 'Bogotá' },
        { name: 'River Plate Filial',  role: 'Club', city: 'Montevideo' },
      ],
    },
    {
      titleKey: 'np_s_athletes_seeking',
      people: [
        { name: 'Lucía Herrera',    role: 'Delantera · Sub-23', city: 'Cali' },
        { name: 'Esteban Rojas',    role: 'Portero',            city: 'Bogotá' },
      ],
    },
  ],
  club: [
    {
      titleKey: 'np_s_other_clubs',
      people: [
        { name: 'Atlético Bosa',      role: 'Club · Liga Bogotá', city: 'Bogotá' },
        { name: 'Deportivo Cali',     role: 'Club',               city: 'Cali' },
        { name: 'River Plate Filial', role: 'Club',               city: 'Montevideo' },
      ],
    },
    {
      titleKey: 'np_s_active_reps',
      people: [
        { name: 'Rodrigo Vega', role: 'Representante · 4 jugadores', city: 'Bogotá' },
        { name: 'Marcela Ríos', role: 'Representante · 2 jugadores', city: 'Medellín' },
      ],
    },
    {
      titleKey: 'np_s_uni_coaches',
      people: [
        { name: 'Coach Mike Johnson', role: 'NCAA D1 · Estados Unidos', city: 'Texas' },
        { name: 'Coach Laura Smith',  role: 'NCAA D2 · Estados Unidos', city: 'Florida' },
      ],
    },
  ],
}

function PersonCard({ name, role, city, status, onConnect, setPage }) {
  const { t } = useLang()
  return (
    <div className="border border-gray-200 rounded-lg p-4 flex flex-col items-center text-center">
      <div className="w-12 h-12 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-sm font-semibold mb-2">
        {initials(name)}
      </div>
      <p className="font-medium text-gray-900 text-sm">{name}</p>
      <p className="text-gray-400 text-xs mb-3">{role} · {city}</p>
      <div className="flex items-center gap-2 w-full">
        <ConnectControl status={status} onConnect={onConnect} />
        <button
          onClick={() => setPage('athlete')}
          className="flex-1 text-xs font-medium border border-gray-300 text-gray-600 hover:bg-gray-50 rounded px-3 py-1.5 transition-colors"
        >
          {t('g_view_profile')}
        </button>
      </div>
    </div>
  )
}

function ClubCard({ name, city, league, status, onConnect, onView }) {
  const { t } = useLang()
  return (
    <div className="border border-gray-200 rounded-lg p-3 flex items-center gap-3 max-h-[70px]">
      <div className="w-10 h-10 rounded-lg bg-primary-600 text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
        {initials(name)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 text-sm truncate">{name}</p>
        <p className="text-gray-400 text-xs truncate">{city} · {league}</p>
        <span className="inline-block text-[10px] font-medium text-primary-700 bg-primary-50 border border-primary-200 rounded-full px-2 leading-4 mt-0.5">
          {t('np_seeking')} {athletePosition}
        </span>
      </div>
      <div className="flex flex-col gap-1 flex-shrink-0">
        <button
          onClick={onView}
          className="text-xs font-medium border border-gray-300 text-gray-600 hover:bg-gray-50 rounded px-2.5 py-1 transition-colors"
        >
          {t('g_view_club')}
        </button>
        <ConnectControl status={status} onConnect={onConnect} size="sm" />
      </div>
    </div>
  )
}

function RepCard({ name, city, players, status, onConnect, setPage }) {
  const { t } = useLang()
  return (
    <div className="border border-gray-200 rounded-lg p-4 flex flex-col items-center text-center">
      <div className="w-12 h-12 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-sm font-semibold mb-2">
        {initials(name)}
      </div>
      <p className="font-medium text-gray-900 text-sm">{name}</p>
      <p className="text-gray-400 text-xs mb-3">{city} · {players} {t('np_players_repped')}</p>
      <div className="flex items-center gap-2 w-full">
        <button
          onClick={() => setPage('scout-profile')}
          className="flex-1 text-xs font-medium border border-gray-300 text-gray-600 hover:bg-gray-50 rounded px-3 py-1.5 transition-colors"
        >
          {t('g_view_profile')}
        </button>
        <ConnectControl status={status} onConnect={onConnect} />
      </div>
    </div>
  )
}

function EntityCard({ entity, status, onConnect, onView, setPage }) {
  const { t } = useLang()
  const { kind, name, role, city, league, players, subtype } = entity
  const isClub = kind === 'club'
  const viewPage = isClub ? 'club-profile' : kind === 'rep' ? 'scout-profile' : 'athlete'
  const viewLabel = isClub ? t('g_view_club') : t('g_view_profile')
  const badgeText = isClub ? (subtype || t('np_kl_club')) : t(kindKey[kind])
  const subtitle = isClub
    ? `${city} · ${league}`
    : kind === 'rep'
      ? `${city} · ${players} ${t('np_players_repped')}`
      : `${role} · ${city}`

  return (
    <div className="border border-gray-200 rounded-lg p-4 flex flex-col items-center text-center">
      <div className={`w-12 h-12 flex items-center justify-center text-sm font-semibold mb-2 ${
        isClub ? 'rounded-lg bg-primary-600 text-white' : 'rounded-full bg-gray-200 text-gray-600'
      }`}>
        {initials(name)}
      </div>
      <p className="font-medium text-gray-900 text-sm">{name}</p>
      <span className="inline-block text-xs font-medium text-gray-500 bg-gray-100 rounded-full px-2.5 py-0.5 mt-1.5 mb-1">
        {badgeText}
      </span>
      <p className="text-gray-400 text-xs mb-3">{subtitle}</p>
      <div className="flex items-center gap-2 w-full">
        <button
          onClick={isClub ? onView : () => setPage(viewPage)}
          className="flex-1 text-xs font-medium border border-gray-300 text-gray-600 hover:bg-gray-50 rounded px-3 py-1.5 transition-colors"
        >
          {viewLabel}
        </button>
        <ConnectControl status={status} onConnect={onConnect} />
      </div>
    </div>
  )
}

const EyeIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.5 12S5.5 5 12 5s9.5 7 9.5 7-3 7-9.5 7-9.5-7-9.5-7z" />
    <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
  </svg>
)

const BookmarkIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 4h12a1 1 0 011 1v15l-7-4-7 4V5a1 1 0 011-1z" />
  </svg>
)

const SearchStatIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-4.35-4.35M19 11a8 8 0 11-16 0 8 8 0 0116 0z" />
  </svg>
)

const visibilityStats = [
  { Icon: EyeIcon,       value: '12', labelKey: 'np_vs1' },
  { Icon: BookmarkIcon,  value: '3',  labelKey: 'np_vs2' },
  { Icon: SearchStatIcon, value: '8', labelKey: 'np_vs3' },
]

const matchKind = (e, value) => {
  if (value === 'all') return true
  if (value === 'club') return e.kind === 'club' && e.subtype !== 'Academia'
  if (value === 'academia') return e.kind === 'club' && e.subtype === 'Academia'
  return e.kind === value
}

export default function NetworkPage({ setPage, onViewClub, userType }) {
  const { t } = useLang()
  const type = userType || 'athlete'
  const [pending, setPending] = useState(pendingByType[type])
  const [connected, setConnected] = useState({})
  const [query, setQuery] = useState('')
  const [kindFilter, setKindFilter] = useState('all')
  const [cityFilter, setCityFilter] = useState('Todas')
  const [cityInput, setCityInput] = useState('')
  const [showCityList, setShowCityList] = useState(false)

  const handleConnect = (name) =>
    setConnected((c) => ({ ...c, [name]: getAutoApprove() ? 'connected' : 'pending' }))
  const handleRespond = (name) => setPending((p) => p.filter((person) => person.name !== name))

  const q = query.trim().toLowerCase()
  const isSearching = !!q || kindFilter !== 'all' || cityFilter !== 'Todas'

  const byQueryAndCity = directory.filter((e) => {
    if (cityFilter !== 'Todas' && e.city !== cityFilter) return false
    if (q && !`${e.name} ${e.role || ''} ${e.city} ${e.league || ''} ${kindLabels[e.kind]}`.toLowerCase().includes(q)) return false
    return true
  })

  const results = byQueryAndCity.filter((e) => matchKind(e, kindFilter))

  const cityMatches = cityFilters.filter((c) => c !== 'Todas' && c.toLowerCase().includes(cityInput.toLowerCase()))
  const cityOptions = cityInput.trim() ? cityMatches : cityMatches.slice(0, 3)

  const selectCity = (c) => {
    setCityFilter(c)
    setCityInput(c === 'Todas' ? '' : c)
    setShowCityList(false)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className={`mx-auto px-4 sm:px-6 lg:px-8 py-6 ${type === 'athlete' ? 'max-w-6xl' : 'max-w-5xl'}`}>
      <div className={type === 'athlete' ? 'grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-6 items-start' : ''}>
      <div className="space-y-6">

        <div>
          <h1 className="text-xl font-bold text-gray-900">{t('np_title')}</h1>
          <p className="text-gray-500 text-sm mt-0.5">{t('np_sub')}</p>
        </div>

        {/* Search */}
        <div className="space-y-3">
          <div className="relative">
            <svg className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-4.35-4.35M19 11a8 8 0 11-16 0 8 8 0 0116 0z" />
            </svg>
            <input
              className="w-full border border-gray-200 rounded px-3 py-2 pl-9 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400 bg-white"
              placeholder={t('np_search')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              {kindFilters.map(({ value, labelKey }) => {
                const count = byQueryAndCity.filter((e) => matchKind(e, value)).length
                const active = kindFilter === value
                return (
                  <button
                    key={value}
                    onClick={() => setKindFilter(value)}
                    className={`text-xs font-medium rounded-full px-3 py-1.5 border transition-colors ${
                      active
                        ? 'bg-primary-600 border-primary-600 text-white'
                        : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {t(labelKey)} {count > 0 && <span className={active ? 'text-primary-100' : 'text-gray-400'}>({count})</span>}
                  </button>
                )
              })}
            </div>
            <div className="relative">
              <input
                className="text-xs font-medium border border-gray-200 rounded-full pl-3 pr-7 py-1.5 text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400 w-40"
                placeholder={t('np_all_cities')}
                value={cityInput}
                onChange={(e) => { setCityInput(e.target.value); setCityFilter('Todas'); setShowCityList(true) }}
                onFocus={() => setShowCityList(true)}
                onBlur={() => setTimeout(() => setShowCityList(false), 100)}
              />
              {cityFilter !== 'Todas' && (
                <button
                  onClick={() => selectCity('Todas')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Limpiar ciudad"
                >
                  ×
                </button>
              )}
              {showCityList && cityOptions.length > 0 && (
                <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-10 max-h-48 overflow-auto">
                  {!cityInput.trim() && <p className="px-3 py-1 text-[10px] text-gray-400 uppercase tracking-wide">{t('g_suggested')}</p>}
                  {cityOptions.map((c) => (
                    <button
                      key={c}
                      onClick={() => selectCity(c)}
                      className="w-full text-left px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {isSearching && (
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h2 className="font-semibold text-gray-900 mb-3">
              {t('np_results')} {results.length > 0 && `(${results.length})`}
            </h2>
            {results.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {results.map((e) => (
                  <EntityCard
                    key={`${e.kind}-${e.name}`}
                    entity={e}
                    status={connected[e.name]}
                    onConnect={() => handleConnect(e.name)}
                    onView={() => onViewClub(e)}
                    setPage={setPage}
                  />
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">{t('np_no_results')}</p>
            )}
          </div>
        )}

        {/* Pending requests */}
        {!isSearching && pending.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg p-3 max-h-[140px] overflow-y-auto">
            <h2 className="font-semibold text-gray-900 text-sm mb-2">{t('np_pending_title')}</h2>
            <div className="space-y-2">
              {pending.map((p) => (
                <div key={p.name} className="border border-gray-200 rounded-lg p-2 flex items-center gap-3 h-[60px]">
                  <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                    {initials(p.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">{p.name}</p>
                    <p className="text-gray-400 text-xs truncate">{p.role} · {p.city}</p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => handleRespond(p.name)}
                      className="text-xs font-semibold bg-primary-600 hover:bg-primary-700 text-white rounded px-2.5 py-1 transition-colors"
                    >
                      {t('np_accept')}
                    </button>
                    <button
                      onClick={() => handleRespond(p.name)}
                      className="text-xs font-medium border border-gray-300 text-gray-600 hover:bg-gray-50 rounded px-2.5 py-1 transition-colors"
                    >
                      {t('np_reject')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!isSearching && (type === 'athlete' ? (
          <>
            {/* Clubes buscando tu posición */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('np_clubs_seeking')} ({clubsRecruiting.length})</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {clubsRecruiting.map((c) => (
                  <ClubCard
                    key={c.name}
                    {...c}
                    status={connected[c.name]}
                    onConnect={() => handleConnect(c.name)}
                    onView={() => onViewClub({ ...c, subtype: 'Club profesional' })}
                  />
                ))}
              </div>
            </div>

            {/* Representantes activos en tu región */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('np_reps_region')} ({repsInRegion.length})</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {repsInRegion.map((r) => (
                  <RepCard
                    key={r.name}
                    {...r}
                    status={connected[r.name]}
                    onConnect={() => handleConnect(r.name)}
                    setPage={setPage}
                  />
                ))}
              </div>
            </div>

            {/* Jugadores como tú - secondary */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-medium text-gray-500 text-sm mb-3">{t('np_players_like')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {peersLikeYou.map((p) => (
                  <PersonCard
                    key={p.name}
                    {...p}
                    status={connected[p.name]}
                    onConnect={() => handleConnect(p.name)}
                    setPage={setPage}
                  />
                ))}
              </div>
              <p className="text-gray-400 text-xs mt-3">
                {t('np_players_like_desc')}
              </p>
            </div>
          </>
        ) : (
          <>
            {/* Role-specific suggestions */}
            {sectionsByType[type].map(({ titleKey, people }) => (
              <div key={titleKey} className="bg-white border border-gray-200 rounded-lg p-5">
                <h2 className="font-semibold text-gray-900 mb-3">{t(titleKey)}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {people.map((p) => (
                    <PersonCard
                      key={p.name}
                      {...p}
                      status={connected[p.name]}
                      onConnect={() => handleConnect(p.name)}
                      setPage={setPage}
                    />
                  ))}
                </div>
              </div>
            ))}

            {/* Recent connections */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">{t('np_recent')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {recentByType[type].map((p) => (
                  <PersonCard key={p.name} {...p} status="connected" setPage={setPage} />
                ))}
              </div>
            </div>
          </>
        ))}
      </div>

      {type === 'athlete' && (
        <div className="space-y-3 lg:sticky lg:top-20">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h2 className="font-semibold text-gray-900 text-sm mb-3">{t('np_visibility')}</h2>
            <div className="space-y-3">
              {visibilityStats.map(({ Icon, value, labelKey }) => (
                <div key={labelKey} className="flex items-start gap-2.5">
                  <Icon className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-gray-900">{value}</p>
                    <p className="text-gray-400 text-xs leading-snug">{t(labelKey)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 font-medium mb-2">{t('np_improve')}</p>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
              <div className="h-full bg-primary-600 rounded-full" style={{ width: '60%' }} />
            </div>
            <button
              onClick={() => setPage('onboarding-athlete')}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold py-2 rounded transition-colors"
            >
              {t('af_complete')}
            </button>
          </div>
        </div>
      )}
      </div>
      </div>
    </div>
  )
}

import { useState } from 'react'

const StatCard = ({ value, label, sub }) => (
  <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center shadow-sm hover:shadow-md transition-shadow">
    <div className="text-3xl font-black text-gray-900">{value}</div>
    <div className="text-sm font-semibold text-gray-700 mt-1">{label}</div>
    {sub && <div className="text-xs text-gray-400 mt-0.5">{sub}</div>}
  </div>
)

const defaultProfile = {
  name: 'Carlos Mendoza',
  avatar: 'CM',
  city: 'Bogotá, Colombia',
  country: '🇨🇴',
  age: 21,
  height: '1,86 m',
  weight: '80 kg',
  position: 'Portero',
  altPositions: '',
  level: 'Semiprofesional',
  contractStatus: 'Libre',
  currentClub: '',
  situation: 'Busco dar el salto al fútbol profesional',
  seekingType: 'Préstamo o prueba',
  seekingGoal: 'Rodaje y minutos de juego',
  feeTerms: 'Sin cargo',
  foot: 'Derecho',
  passport: '🇨🇴 Colombiano',
  availability: 'Inmediata',
  bio: 'Portero con reflejos rápidos y sólido juego de pies. Formado en las escuelas de Bogotá.',
  youthAcademy: 'Escuela Carlos Sánchez — categorías inferiores',
  careerHighlights: [
    'Campeón y ascenso con Deportivo Fontibón FC (2024)',
    '14 porterías imbatidas en la temporada 2025',
    'Participación en torneos regionales de Bogotá',
  ],
  notablePerformances: [
    'Semifinal Copa Bogotá — atajé 2 penales en la tanda',
    'Partido destacado vs. equipo de primera categoría en amistoso',
  ],
  videoLinks: [
    { title: 'Highlights 2025', url: 'youtube.com/watch?v=ejemplo123' },
    { title: 'Atajadas temporada', url: 'youtube.com/watch?v=ejemplo456' },
  ],
}

const skills = [
  { name: 'Atajadas', value: 88 },
  { name: 'Juego de pies', value: 74 },
  { name: 'Salida aérea', value: 85 },
  { name: 'Comunicación', value: 80 },
  { name: 'Penales', value: 72 },
  { name: 'Distribución', value: 78 },
]

const experiences = [
  {
    club: 'Deportivo Fontibón FC',
    league: 'Liga Bogotá — División A',
    period: '2023 – Presente',
    games: 28,
    dot: 'bg-primary-500',
  },
  {
    club: 'Atlético Bosa',
    league: 'Liga Bogotá — División B',
    period: '2021 – 2023',
    games: 45,
    dot: 'bg-blue-400',
  },
  {
    club: 'Escuela Carlos Sánchez',
    league: 'Categoría Sub-20',
    period: '2019 – 2021',
    games: 32,
    dot: 'bg-gray-300',
  },
]

const contractOptions = ['Libre', 'Con contrato', 'En préstamo', 'Sin contrato']
const seekingOptions = ['Busco club', 'Préstamo o prueba', 'Transferencia', 'Solo rodaje']
const feeOptions = ['Sin cargo', 'A negociar', 'Con derecho de formación']

const Field = ({ label, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</label>
    {children}
  </div>
)

const inputClass =
  'w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 bg-white'

export default function AthleteProfile({ setPage }) {
  const [profile, setProfile] = useState(defaultProfile)
  const [available, setAvailable] = useState(true)
  const [msgSent, setMsgSent] = useState(false)
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleMsg = () => {
    setMsgSent(true)
    setTimeout(() => setMsgSent(false), 3000)
  }

  const handleSave = () => {
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const update = (key, value) => setProfile((p) => ({ ...p, [key]: value }))

  const updateHighlight = (index, value) => {
    const next = [...profile.careerHighlights]
    next[index] = value
    update('careerHighlights', next)
  }

  const addHighlight = () => update('careerHighlights', [...profile.careerHighlights, ''])

  const removeHighlight = (index) =>
    update('careerHighlights', profile.careerHighlights.filter((_, i) => i !== index))

  const updatePerformance = (index, value) => {
    const next = [...profile.notablePerformances]
    next[index] = value
    update('notablePerformances', next)
  }

  const addPerformance = () => update('notablePerformances', [...profile.notablePerformances, ''])

  const removePerformance = (index) =>
    update('notablePerformances', profile.notablePerformances.filter((_, i) => i !== index))

  const updateVideo = (index, key, value) => {
    const next = profile.videoLinks.map((v, i) => (i === index ? { ...v, [key]: value } : v))
    update('videoLinks', next)
  }

  const addVideo = () => update('videoLinks', [...profile.videoLinks, { title: '', url: '' }])

  const removeVideo = (index) =>
    update('videoLinks', profile.videoLinks.filter((_, i) => i !== index))

  const badges = [
    { label: profile.position, color: 'bg-blue-100 text-blue-700 border-blue-200' },
    { label: available ? 'Disponible' : 'No disponible', color: available ? 'bg-primary-100 text-primary-700 border-primary-200' : 'bg-gray-100 text-gray-500 border-gray-200' },
    { label: profile.contractStatus, color: 'bg-amber-100 text-amber-700 border-amber-200' },
    { label: profile.level, color: 'bg-purple-100 text-purple-700 border-purple-200' },
  ]

  if (editing) {
    return (
      <div className="min-h-screen bg-gray-50 pb-16">
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-black text-gray-900">Editar perfil</h1>
              <p className="text-gray-500 text-sm mt-1">
                Completa los datos que los clubs buscan — como en tus publicaciones de búsqueda
              </p>
            </div>
            <button
              onClick={() => setEditing(false)}
              className="text-sm text-gray-500 hover:text-gray-700 font-medium"
            >
              Cancelar
            </button>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8">
          {/* Identificación */}
          <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
            <h2 className="font-black text-gray-900">Datos personales</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Nombre completo">
                <input className={inputClass} value={profile.name} onChange={(e) => update('name', e.target.value)} />
              </Field>
              <Field label="Edad">
                <input className={inputClass} type="number" value={profile.age} onChange={(e) => update('age', e.target.value)} />
              </Field>
              <Field label="Ciudad">
                <input className={inputClass} value={profile.city} onChange={(e) => update('city', e.target.value)} />
              </Field>
              <Field label="Altura · Peso">
                <div className="flex gap-2">
                  <input className={inputClass} placeholder="1,86 m" value={profile.height} onChange={(e) => update('height', e.target.value)} />
                  <input className={inputClass} placeholder="80 kg" value={profile.weight} onChange={(e) => update('weight', e.target.value)} />
                </div>
              </Field>
            </div>
          </section>

          {/* Posición y situación */}
          <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
            <h2 className="font-black text-gray-900">Posición y situación actual</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Posición principal">
                <input className={inputClass} placeholder="Ej: Arquero, Lateral volante derecho" value={profile.position} onChange={(e) => update('position', e.target.value)} />
              </Field>
              <Field label="Posiciones alternativas">
                <input className={inputClass} placeholder="Ej: Puedo jugar por izquierda sin problemas" value={profile.altPositions} onChange={(e) => update('altPositions', e.target.value)} />
              </Field>
              <Field label="Nivel">
                <input className={inputClass} placeholder="Amateur, Semiprofesional, Profesional" value={profile.level} onChange={(e) => update('level', e.target.value)} />
              </Field>
              <Field label="Estado contractual">
                <select className={inputClass} value={profile.contractStatus} onChange={(e) => update('contractStatus', e.target.value)}>
                  {contractOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <Field label="Club actual (si aplica)">
                <input className={inputClass} placeholder="Ej: Almagro, Centro Español" value={profile.currentClub} onChange={(e) => update('currentClub', e.target.value)} />
              </Field>
              <Field label="Pie hábil">
                <input className={inputClass} value={profile.foot} onChange={(e) => update('foot', e.target.value)} />
              </Field>
            </div>
            <Field label="Situación actual">
              <textarea
                className={`${inputClass} resize-none`}
                rows={2}
                placeholder="Ej: Sin chances este año en mi club, busco oportunidades"
                value={profile.situation}
                onChange={(e) => update('situation', e.target.value)}
              />
            </Field>
          </section>

          {/* Qué busca */}
          <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
            <h2 className="font-black text-gray-900">Qué busco</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Tipo de movimiento">
                <select className={inputClass} value={profile.seekingType} onChange={(e) => update('seekingType', e.target.value)}>
                  {seekingOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <Field label="Condiciones económicas">
                <select className={inputClass} value={profile.feeTerms} onChange={(e) => update('feeTerms', e.target.value)}>
                  {feeOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <Field label="Disponibilidad">
                <input className={inputClass} placeholder="Inmediata, Julio 2026..." value={profile.availability} onChange={(e) => update('availability', e.target.value)} />
              </Field>
            </div>
            <Field label="Objetivo">
              <textarea
                className={`${inputClass} resize-none`}
                rows={2}
                placeholder="Ej: Busco rodaje para ganar minutos este año"
                value={profile.seekingGoal}
                onChange={(e) => update('seekingGoal', e.target.value)}
              />
            </Field>
            <Field label="Presentación breve">
              <textarea
                className={`${inputClass} resize-none`}
                rows={3}
                placeholder="Texto de presentación para scouts y clubs"
                value={profile.bio}
                onChange={(e) => update('bio', e.target.value)}
              />
            </Field>
          </section>

          {/* Trayectoria */}
          <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
            <h2 className="font-black text-gray-900">Trayectoria y logros</h2>
            <Field label="Formación en inferiores">
              <input
                className={inputClass}
                placeholder="Ej: Inferiores en Racing Club de Avellaneda"
                value={profile.youthAcademy}
                onChange={(e) => update('youthAcademy', e.target.value)}
              />
            </Field>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Historial y logros</label>
                <button onClick={addHighlight} className="text-xs font-semibold text-primary-600 hover:text-primary-700">
                  + Agregar
                </button>
              </div>
              <div className="space-y-2">
                {profile.careerHighlights.map((item, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      className={inputClass}
                      placeholder="Ej: Campeón y ascenso con Puerto Nuevo"
                      value={item}
                      onChange={(e) => updateHighlight(i, e.target.value)}
                    />
                    <button onClick={() => removeHighlight(i)} className="text-gray-400 hover:text-red-500 px-2 flex-shrink-0">✕</button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Actuaciones destacadas</label>
                <button onClick={addPerformance} className="text-xs font-semibold text-primary-600 hover:text-primary-700">
                  + Agregar
                </button>
              </div>
              <div className="space-y-2">
                {profile.notablePerformances.map((item, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      className={inputClass}
                      placeholder="Ej: Pase de ronda en Copa Argentina vs. equipo de primera"
                      value={item}
                      onChange={(e) => updatePerformance(i, e.target.value)}
                    />
                    <button onClick={() => removePerformance(i)} className="text-gray-400 hover:text-red-500 px-2 flex-shrink-0">✕</button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Videos */}
          <section className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-black text-gray-900">Videos (YouTube / Vimeo)</h2>
              <button onClick={addVideo} className="text-xs font-semibold text-primary-600 hover:text-primary-700">
                + Agregar video
              </button>
            </div>
            {profile.videoLinks.map((video, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <input
                  className={inputClass}
                  placeholder="Título del video"
                  value={video.title}
                  onChange={(e) => updateVideo(i, 'title', e.target.value)}
                />
                <input
                  className={inputClass}
                  placeholder="youtube.com/watch?v=..."
                  value={video.url}
                  onChange={(e) => updateVideo(i, 'url', e.target.value)}
                />
                <button onClick={() => removeVideo(i)} className="text-gray-400 hover:text-red-500 px-2 self-center">✕</button>
              </div>
            ))}
          </section>

          <button
            onClick={handleSave}
            className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-3.5 rounded-xl transition-colors shadow-sm"
          >
            Guardar perfil
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cover */}
      <div className="h-48 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 60%, #1D9E75 0%, transparent 55%)' }}
        />
        <div className="absolute bottom-4 left-6">
          <button
            onClick={() => setPage('landing')}
            className="flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors"
          >
            ← Volver al inicio
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {saved && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-primary-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg">
            ✓ Perfil guardado
          </div>
        )}

        {/* Profile header */}
        <div className="relative -mt-20 mb-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center text-white text-4xl font-black shadow-lg border-4 border-white">
                  {profile.avatar}
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-black text-gray-900">{profile.name}</h1>
                    <p className="text-gray-500 mt-1 flex items-center gap-2 flex-wrap text-sm">
                      <span>{profile.country} {profile.city}</span>
                      <span className="text-gray-300">·</span>
                      <span>{profile.age} años</span>
                      <span className="text-gray-300">·</span>
                      <span>{profile.height} · {profile.weight}</span>
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {badges.map(({ label, color }) => (
                        <span key={label} className={`text-xs font-semibold px-3 py-1 rounded-full border ${color}`}>
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:items-end">
                    <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2 border border-gray-200">
                      <span className="text-sm font-medium text-gray-600">Disponible</span>
                      <button
                        onClick={() => setAvailable(!available)}
                        className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                          available ? 'bg-primary-500' : 'bg-gray-300'
                        }`}
                      >
                        <div
                          className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                            available ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                      <span className={`text-xs font-semibold ${available ? 'text-primary-600' : 'text-gray-400'}`}>
                        {available ? 'Sí' : 'No'}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditing(true)}
                        className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        ✎ Editar perfil
                      </button>
                      <button
                        onClick={handleMsg}
                        className={`flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 shadow-sm ${
                          msgSent
                            ? 'bg-primary-100 text-primary-700 border border-primary-200'
                            : 'bg-primary-500 hover:bg-primary-600 text-white'
                        }`}
                      >
                        {msgSent ? '✓ Mensaje enviado' : '✉ Contactar'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Presentation block — Facebook-style pitch */}
                <div className="mt-5 bg-gray-50 rounded-xl border border-gray-100 p-4 space-y-2">
                  <p className="text-gray-800 text-sm leading-relaxed">
                    <span className="font-bold">{profile.position}, {profile.age} años.</span>
                    {profile.currentClub && (
                      <span> Actualmente en <span className="font-semibold">{profile.currentClub}</span>.</span>
                    )}
                    {' '}{profile.contractStatus === 'Libre' || profile.contractStatus === 'Sin contrato'
                      ? 'Jugador libre, busco club.'
                      : `${profile.contractStatus}.`}
                  </p>
                  {profile.situation && (
                    <p className="text-gray-600 text-sm">{profile.situation}</p>
                  )}
                  {profile.altPositions && (
                    <p className="text-gray-600 text-sm">
                      <span className="font-medium">Versatilidad:</span> {profile.altPositions}
                    </p>
                  )}
                  <p className="text-gray-600 text-sm">
                    <span className="font-medium">Busco:</span> {profile.seekingType}
                    {profile.feeTerms && ` (${profile.feeTerms.toLowerCase()})`}.
                    {' '}{profile.seekingGoal}
                  </p>
                  {profile.bio && (
                    <p className="text-gray-600 text-sm border-t border-gray-200 pt-2 mt-2">{profile.bio}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Career highlights */}
            {(profile.youthAcademy || profile.careerHighlights.some(Boolean)) && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h2 className="text-lg font-black text-gray-900 mb-4">Trayectoria</h2>
                <ul className="space-y-2.5">
                  {profile.youthAcademy && (
                    <li className="flex gap-3 text-sm text-gray-700">
                      <span className="text-primary-500 font-bold flex-shrink-0">•</span>
                      <span><span className="font-semibold">Inferiores:</span> {profile.youthAcademy}</span>
                    </li>
                  )}
                  {profile.careerHighlights.filter(Boolean).map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-700">
                      <span className="text-primary-500 font-bold flex-shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Notable performances */}
            {profile.notablePerformances.filter(Boolean).length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h2 className="text-lg font-black text-gray-900 mb-4">Actuaciones destacadas</h2>
                <ul className="space-y-2.5">
                  {profile.notablePerformances.filter(Boolean).map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-700">
                      <span className="text-amber-500 font-bold flex-shrink-0">★</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Stats */}
            <div>
              <h2 className="text-lg font-black text-gray-900 mb-4">Estadísticas de temporada</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <StatCard value="28" label="Partidos" sub="Temporada 2025" />
                <StatCard value="14" label="Porterías imbatidas" sub="50% del total" />
                <StatCard value="89%" label="Efectividad" sub="Atajadas / Tiros" />
                <StatCard value="2.4" label="Goles concedidos" sub="por partido" />
                <StatCard value="4" label="Penales atajados" sub="de 7 ejecutados" />
                <StatCard value="96" label="Minutos promedio" sub="por partido" />
              </div>
            </div>

            {/* Videos */}
            {profile.videoLinks.filter((v) => v.url).length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <h2 className="text-lg font-black text-gray-900 mb-4">Videos</h2>
                <div className="space-y-3">
                  {profile.videoLinks.filter((v) => v.url).map((video, i) => (
                    <div
                      key={i}
                      className="aspect-video bg-gray-900 rounded-xl flex flex-col items-center justify-center gap-3 relative overflow-hidden cursor-pointer group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/30 to-gray-900" />
                      <div className="relative z-10 w-14 h-14 bg-white/20 group-hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                        <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                      </div>
                      <div className="relative z-10 text-center px-4">
                        <p className="text-white font-semibold text-sm">{video.title || `Video ${i + 1}`}</p>
                        <p className="text-gray-300 text-xs mt-1 truncate max-w-xs">{video.url}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Experience timeline */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-black text-gray-900 mb-5">Experiencia</h2>
              <div className="space-y-5">
                {experiences.map(({ club, league, period, games, dot }) => (
                  <div key={club} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full ${dot} mt-1`} />
                      <div className="w-px flex-1 bg-gray-200 mt-2" />
                    </div>
                    <div className="pb-5">
                      <div className="font-bold text-gray-900 text-sm">{club}</div>
                      <div className="text-gray-500 text-xs mt-0.5">{league}</div>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-gray-400">{period}</span>
                        <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-0.5 rounded-full">
                          {games} partidos
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-black text-gray-900 mb-5">Atributos</h2>
              <div className="space-y-4">
                {skills.map(({ name, value }) => (
                  <div key={name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-gray-700 font-medium">{name}</span>
                      <span className="text-sm font-bold text-primary-600">{value}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full transition-all"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-black text-gray-900 mb-4">Información</h2>
              <div className="space-y-3">
                {[
                  { label: 'Posición', value: profile.position },
                  profile.altPositions && { label: 'Alternativas', value: profile.altPositions },
                  { label: 'Pie hábil', value: profile.foot },
                  { label: 'Nivel', value: profile.level },
                  profile.currentClub && { label: 'Club actual', value: profile.currentClub },
                  { label: 'Contrato', value: profile.contractStatus },
                  { label: 'Busca', value: profile.seekingType },
                  { label: 'Condiciones', value: profile.feeTerms },
                  { label: 'Disponibilidad', value: profile.availability },
                  { label: 'Pasaporte', value: profile.passport },
                ].filter(Boolean).map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-1.5 border-b border-gray-50 last:border-0">
                    <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">{label}</span>
                    <span className="text-sm font-semibold text-gray-800 text-right max-w-[55%]">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary-50 border border-primary-100 rounded-2xl p-5">
              <h3 className="font-bold text-primary-800 text-sm mb-2">Compartir perfil</h3>
              <div className="bg-white rounded-lg px-3 py-2 text-xs text-gray-500 font-mono break-all border border-primary-100 mb-3">
                scoutfield.com/atleta/carlos-mendoza
              </div>
              <button className="w-full bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold py-2 rounded-lg transition-colors">
                Copiar enlace
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

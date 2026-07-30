import { useState, useRef } from 'react'
import { usePublications } from '../store.jsx'
import SharePostModal from './SharePostModal.jsx'

const TOTAL_STEPS = 5

const countries = [
  { value: 'CO', label: '🇨🇴 Colombia' },
  { value: 'MX', label: '🇲🇽 México' },
  { value: 'AR', label: '🇦🇷 Argentina' },
  { value: 'PE', label: '🇵🇪 Perú' },
  { value: 'VE', label: '🇻🇪 Venezuela' },
  { value: 'CL', label: '🇨🇱 Chile' },
  { value: 'EC', label: '🇪🇨 Ecuador' },
  { value: 'BO', label: '🇧🇴 Bolivia' },
  { value: 'PY', label: '🇵🇾 Paraguay' },
  { value: 'UY', label: '🇺🇾 Uruguay' },
  { value: 'ES', label: '🇪🇸 España' },
  { value: 'OTHER', label: 'Otro' },
]

const positions = [
  'Portero', 'Defensa central', 'Lateral derecho', 'Lateral izquierdo',
  'Mediocampista defensivo', 'Mediocampista central', 'Mediocampista ofensivo',
  'Extremo derecho', 'Extremo izquierdo', 'Delantero centro', 'Segundo delantero',
]

const defaultProfile = {
  name: '', age: '', city: '', country: 'CO', height: '', weight: '', foot: 'Derecho',
  position: '', altPosition: '', level: '', contractStatus: 'Libre', currentClub: '',
  bio: '',
  experiences: [{ club: '', league: '', from: '', to: '', desc: '' }],
  seekingTypes: [],
  availableNow: true, availableDate: '',
  feeTerms: 'Sin cargo',
  relocate: true,
  videoLinks: [{ title: '', url: '' }],
  photos: [],
  sharePost: true, postText: '',
}

const flagOf = (code) => countries.find(c => c.value === code)?.label.split(' ')[0] || ''

function buildAthleteSummary(p) {
  const line1 = [p.position || 'Jugador', p.age ? `${p.age} años` : null, [p.city, flagOf(p.country)].filter(Boolean).join(' ')]
    .filter(Boolean).join(' · ')
  const parts = [line1]
  if (p.level) parts.push(`Nivel ${p.level.toLowerCase()}.`)
  if (p.availableNow) parts.push('¡Estoy buscando club! Disponible ahora. ⚽')
  else if (p.availableDate) parts.push(`Buscando club · disponible desde ${p.availableDate}.`)
  return parts.join(' ')
}

const inputCls = 'w-full border border-gray-200 rounded px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400 bg-white'
const labelCls = 'block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1'

const Field = ({ label, children, required }) => (
  <div>
    <label className={labelCls}>{label}{required && <span className="text-red-400 ml-0.5">*</span>}</label>
    {children}
  </div>
)

const Radio = ({ name, value, checked, onChange, label }) => (
  <label className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded border text-sm transition-colors ${
    checked ? 'border-primary-400 bg-primary-50 text-primary-700 font-medium' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
  }`}>
    <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="sr-only" />
    {label}
  </label>
)

const Checkbox = ({ checked, onChange, label }) => (
  <label className={`flex items-center gap-2.5 cursor-pointer px-3 py-2 rounded border text-sm transition-colors ${
    checked ? 'border-primary-400 bg-primary-50 text-primary-700 font-medium' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
  }`}>
    <div className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
      checked ? 'bg-primary-600 border-primary-600' : 'border-gray-300 bg-white'
    }`}>
      {checked && (
        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      )}
    </div>
    {label}
  </label>
)

// ── Step 1: Personal info ─────────────────────────────────────────────────────
function Step1({ profile, update }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Información personal</h2>
        <p className="text-sm text-gray-400">Los clubs ven estos datos primero. Sé preciso.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Nombre completo" required>
          <input className={inputCls} placeholder="Ej. Carlos Mendoza" value={profile.name}
            onChange={e => update('name', e.target.value)} />
        </Field>
        <Field label="Edad" required>
          <input className={inputCls} type="number" placeholder="21" min="14" max="50"
            value={profile.age} onChange={e => update('age', e.target.value)} />
        </Field>
        <Field label="Ciudad" required>
          <input className={inputCls} placeholder="Ej. Bogotá" value={profile.city}
            onChange={e => update('city', e.target.value)} />
        </Field>
        <Field label="País" required>
          <select className={inputCls} value={profile.country} onChange={e => update('country', e.target.value)}>
            {countries.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </Field>
        <Field label="Altura">
          <input className={inputCls} placeholder="Ej. 1,86 m" value={profile.height}
            onChange={e => update('height', e.target.value)} />
        </Field>
        <Field label="Peso">
          <input className={inputCls} placeholder="Ej. 80 kg" value={profile.weight}
            onChange={e => update('weight', e.target.value)} />
        </Field>
      </div>

      <Field label="Pie hábil">
        <div className="flex gap-2 flex-wrap">
          {['Derecho', 'Izquierdo', 'Ambos'].map(f => (
            <Radio key={f} name="foot" value={f} checked={profile.foot === f}
              onChange={v => update('foot', v)} label={f} />
          ))}
        </div>
      </Field>
    </div>
  )
}

// ── Step 2: Position & level ──────────────────────────────────────────────────
function Step2({ profile, update }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Tu posición y nivel</h2>
        <p className="text-sm text-gray-400">Esto define en qué búsquedas apareces.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Posición principal" required>
          <select className={inputCls} value={profile.position} onChange={e => update('position', e.target.value)}>
            <option value="">Selecciona una posición</option>
            {positions.map(p => <option key={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="Posición secundaria">
          <select className={inputCls} value={profile.altPosition} onChange={e => update('altPosition', e.target.value)}>
            <option value="">Ninguna</option>
            {positions.map(p => <option key={p}>{p}</option>)}
          </select>
        </Field>
      </div>

      <Field label="Nivel competitivo" required>
        <div className="flex gap-2 flex-wrap">
          {['Amateur', 'Semiprofesional', 'Profesional'].map(l => (
            <Radio key={l} name="level" value={l} checked={profile.level === l}
              onChange={v => update('level', v)} label={l} />
          ))}
        </div>
      </Field>

      <Field label="Estado contractual">
        <div className="flex gap-2 flex-wrap">
          {['Libre', 'Con contrato', 'En préstamo'].map(s => (
            <Radio key={s} name="contractStatus" value={s} checked={profile.contractStatus === s}
              onChange={v => update('contractStatus', v)} label={s} />
          ))}
        </div>
      </Field>

      <Field label="Club actual (si aplica)">
        <input className={inputCls} placeholder="Ej. Deportivo Fontibón FC"
          value={profile.currentClub} onChange={e => update('currentClub', e.target.value)} />
      </Field>
    </div>
  )
}

// ── Step 3: Bio + career history ──────────────────────────────────────────────
function Step3({ profile, update }) {
  const updateExp = (i, key, val) => {
    const next = profile.experiences.map((e, idx) => idx === i ? { ...e, [key]: val } : e)
    update('experiences', next)
  }
  const addExp = () => update('experiences', [...profile.experiences, { club: '', league: '', from: '', to: '', desc: '' }])
  const removeExp = (i) => update('experiences', profile.experiences.filter((_, idx) => idx !== i))

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Tu historia</h2>
        <p className="text-sm text-gray-400">Escribe en tus propias palabras. Los clubs leen esto antes de contactarte.</p>
      </div>

      <Field label="Acerca de mí" required>
        <textarea
          className={`${inputCls} resize-none`}
          rows={4}
          placeholder="Cuéntale a los clubs quién eres como jugador: tu estilo de juego, tus fortalezas, qué te motiva..."
          value={profile.bio}
          onChange={e => update('bio', e.target.value)}
        />
        <p className="text-xs text-gray-400 mt-1">{profile.bio.length} / 500 caracteres recomendados</p>
      </Field>

      <div>
        <label className={labelCls}>Trayectoria</label>
        <div className="space-y-4">
          {profile.experiences.map((exp, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-4 bg-gray-50 relative">
              {profile.experiences.length > 1 && (
                <button
                  onClick={() => removeExp(i)}
                  className="absolute top-3 right-3 text-gray-300 hover:text-gray-500 text-lg leading-none"
                >
                  ×
                </button>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="Club o equipo">
                  <input className={inputCls} placeholder="Ej. Deportivo Fontibón FC"
                    value={exp.club} onChange={e => updateExp(i, 'club', e.target.value)} />
                </Field>
                <Field label="Liga / Categoría">
                  <input className={inputCls} placeholder="Ej. Liga Bogotá División A"
                    value={exp.league} onChange={e => updateExp(i, 'league', e.target.value)} />
                </Field>
                <Field label="Año inicio">
                  <input className={inputCls} placeholder="2023" type="number" min="1990" max="2026"
                    value={exp.from} onChange={e => updateExp(i, 'from', e.target.value)} />
                </Field>
                <Field label="Año fin (o 'Presente')">
                  <input className={inputCls} placeholder="Presente"
                    value={exp.to} onChange={e => updateExp(i, 'to', e.target.value)} />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Descripción breve">
                    <input className={inputCls} placeholder="Ej. Titular en 28 partidos, 14 porterías imbatidas"
                      value={exp.desc} onChange={e => updateExp(i, 'desc', e.target.value)} />
                  </Field>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={addExp}
          className="mt-3 flex items-center gap-2 text-sm text-primary-600 font-medium hover:underline"
        >
          <span className="text-lg leading-none">+</span> Agregar otro club
        </button>
      </div>
    </div>
  )
}

// ── Step 4: What you're looking for ──────────────────────────────────────────
function Step4({ profile, update }) {
  const toggleSeek = (val) => {
    const has = profile.seekingTypes.includes(val)
    update('seekingTypes', has ? profile.seekingTypes.filter(v => v !== val) : [...profile.seekingTypes, val])
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">¿Qué estás buscando?</h2>
        <p className="text-sm text-gray-400">Esta información aparece en tu perfil y ayuda a los clubs a entender tus expectativas.</p>
      </div>

      <Field label="Tipo de vinculación (puedes elegir varios)">
        <div className="flex flex-wrap gap-2">
          {['Préstamo', 'Prueba', 'Transferencia', 'Solo rodaje'].map(t => (
            <Checkbox key={t} checked={profile.seekingTypes.includes(t)}
              onChange={() => toggleSeek(t)} label={t} />
          ))}
        </div>
      </Field>

      <Field label="Disponibilidad">
        <div className="flex gap-2 flex-wrap">
          <Radio name="avail" value="now" checked={profile.availableNow}
            onChange={() => update('availableNow', true)} label="Disponible ahora" />
          <Radio name="avail" value="date" checked={!profile.availableNow}
            onChange={() => update('availableNow', false)} label="A partir de una fecha" />
        </div>
        {!profile.availableNow && (
          <input type="date" className={`${inputCls} mt-2 max-w-xs`}
            value={profile.availableDate} onChange={e => update('availableDate', e.target.value)} />
        )}
      </Field>

      <Field label="Condiciones económicas">
        <div className="flex gap-2 flex-wrap">
          {['Sin cargo', 'A negociar', 'Con derecho de formación'].map(f => (
            <Radio key={f} name="fee" value={f} checked={profile.feeTerms === f}
              onChange={v => update('feeTerms', v)} label={f} />
          ))}
        </div>
      </Field>

      <Field label="Relocalización">
        <label className="flex items-center gap-3 cursor-pointer">
          <button
            type="button"
            onClick={() => update('relocate', !profile.relocate)}
            className={`relative w-10 h-5 rounded-full transition-colors duration-200 flex-shrink-0 ${
              profile.relocate ? 'bg-primary-600' : 'bg-gray-300'
            }`}
          >
            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
              profile.relocate ? 'translate-x-5' : 'translate-x-0.5'
            }`} />
          </button>
          <span className="text-sm text-gray-700">
            {profile.relocate ? 'Abierto a relocalización' : 'Solo en mi ciudad actual'}
          </span>
        </label>
      </Field>
    </div>
  )
}

// ── Step 5: Photos, video + preview ──────────────────────────────────────────
function Step5({ profile, update }) {
  const fileInputRef = useRef(null)

  const handlePhotoFiles = (files) => {
    Array.from(files).filter(f => f.type.startsWith('image/')).slice(0, 10).forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        update('photos', prev => prev.length >= 10 ? prev : [...prev, { url: e.target.result, name: file.name }])
      }
      reader.readAsDataURL(file)
    })
  }

  const addPhotos = (e) => {
    handlePhotoFiles(e.target.files)
    e.target.value = ''
  }

  const removePhoto = (i) =>
    update('photos', prev => prev.filter((_, idx) => idx !== i))

  const handleDrop = (e) => {
    e.preventDefault()
    handlePhotoFiles(e.dataTransfer.files)
  }

  const updateVideo = (i, key, val) => {
    const next = profile.videoLinks.map((v, idx) => idx === i ? { ...v, [key]: val } : v)
    update('videoLinks', next)
  }
  const addVideo = () => update('videoLinks', [...profile.videoLinks, { title: '', url: '' }])
  const removeVideo = (i) => update('videoLinks', profile.videoLinks.filter((_, idx) => idx !== i))

  const countryFlag = countries.find(c => c.value === profile.country)?.label.split(' ')[0] || ''
  const avatarInitials = profile.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  const firstPhoto = profile.photos[0]?.url || null

  return (
    <div className="space-y-7">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Fotos y video</h2>
        <p className="text-sm text-gray-400">
          Agrega fotos tuyas jugando, o un link de YouTube / Vimeo si tienes video. Ambos son opcionales, pero aumentan mucho tus chances de ser contactado.
        </p>
      </div>

      {/* Photo upload */}
      <div>
        <label className={labelCls}>
          Fotos{profile.photos.length > 0 && <span className="text-gray-400 font-normal normal-case tracking-normal ml-1">({profile.photos.length}/10)</span>}
        </label>

        {/* Thumbnails */}
        {profile.photos.length > 0 && (
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 mb-3">
            {profile.photos.map((photo, i) => (
              <div key={i} className="relative aspect-square group">
                <img
                  src={photo.url}
                  alt={photo.name}
                  className="w-full h-full object-cover rounded border border-gray-200"
                />
                <button
                  onClick={() => removePhoto(i)}
                  className="absolute top-1 right-1 w-5 h-5 bg-gray-900/70 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity leading-none"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Drop zone */}
        {profile.photos.length < 10 && (
          <div
            onDrop={handleDrop}
            onDragOver={e => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center cursor-pointer hover:border-primary-300 hover:bg-primary-50/30 transition-colors"
          >
            <svg className="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm text-gray-500 font-medium">
              {profile.photos.length === 0 ? 'Sube tus fotos aquí' : 'Agregar más fotos'}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Arrastra y suelta o haz clic · JPG, PNG · máx. 10 fotos
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={addPhotos}
            />
          </div>
        )}
        <p className="text-xs text-gray-400 mt-1.5">
          Fotos de partidos, entrenamientos o poses profesionales. No se requieren fotos de estudio.
        </p>
      </div>

      {/* Video links */}
      <div>
        <label className={labelCls}>Video (YouTube o Vimeo)</label>
        <div className="space-y-3">
          {profile.videoLinks.map((v, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input className={inputCls} placeholder="Título (Ej. Highlights 2025)"
                  value={v.title} onChange={e => updateVideo(i, 'title', e.target.value)} />
                <input className={inputCls} placeholder="https://youtube.com/watch?v=..."
                  value={v.url} onChange={e => updateVideo(i, 'url', e.target.value)} />
              </div>
              {profile.videoLinks.length > 1 && (
                <button onClick={() => removeVideo(i)}
                  className="text-gray-300 hover:text-gray-500 text-xl mt-2 leading-none flex-shrink-0">×</button>
              )}
            </div>
          ))}
          <button onClick={addVideo}
            className="flex items-center gap-2 text-sm text-primary-600 font-medium hover:underline">
            <span className="text-lg leading-none">+</span> Agregar otro video
          </button>
        </div>
      </div>

      {/* Preview card */}
      {profile.name && (
        <div>
          <p className={labelCls}>Vista previa de tu perfil</p>
          <div className="border border-gray-200 rounded-lg p-5 bg-white">
            <div className="flex items-start gap-4">
              {firstPhoto ? (
                <img src={firstPhoto} alt="foto de perfil"
                  className="w-14 h-14 rounded-full object-cover border border-gray-200 flex-shrink-0" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-semibold text-base flex-shrink-0">
                  {avatarInitials}
                </div>
              )}
              <div className="flex-1 min-w-0">
                {profile.availableNow && (
                  <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                    Disponible
                  </span>
                )}
                <h3 className="font-bold text-gray-900">{profile.name}</h3>
                <p className="text-gray-500 text-sm">
                  {profile.position || 'Sin posición'} · {profile.age || 'Sin edad'} años · {countryFlag} {profile.city || 'Sin ciudad'}
                </p>
                <p className="text-gray-400 text-xs mt-0.5">
                  {profile.currentClub || 'Sin club'} · {profile.level || 'Sin nivel'}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {[profile.contractStatus, profile.foot && `Pie ${profile.foot.toLowerCase()}`, profile.height, profile.weight]
                    .filter(Boolean)
                    .map(t => <span key={t} className="bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded-full">{t}</span>)}
                </div>
                {profile.bio && (
                  <p className="text-gray-600 text-sm mt-3 leading-relaxed line-clamp-2">{profile.bio}</p>
                )}
                {profile.photos.length > 1 && (
                  <div className="flex gap-1.5 mt-3">
                    {profile.photos.slice(0, 4).map((p, i) => (
                      <img key={i} src={p.url} alt=""
                        className="w-10 h-10 rounded object-cover border border-gray-100" />
                    ))}
                    {profile.photos.length > 4 && (
                      <div className="w-10 h-10 rounded bg-gray-100 border border-gray-200 flex items-center justify-center text-xs text-gray-400 font-medium">
                        +{profile.photos.length - 4}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Success screen ────────────────────────────────────────────────────────────
function SuccessScreen({ profile, setPage }) {
  const countryFlag = countries.find(c => c.value === profile.country)?.label.split(' ')[0] || ''
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">¡Tu perfil está listo!</h1>
        <p className="text-gray-500 text-sm mb-8">
          Ya eres parte de ScoutField. Los clubs y representantes en toda Latinoamérica pueden encontrarte.
        </p>

        {/* Mini profile card */}
        <div className="bg-white border border-gray-200 rounded-lg p-5 text-left mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-semibold">
              {profile.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-bold text-gray-900">{profile.name}</p>
                <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-2 py-0.5 rounded-full">
                  <span className="w-1 h-1 rounded-full bg-green-500 inline-block" />
                  Disponible
                </span>
              </div>
              <p className="text-gray-500 text-sm">{profile.position} · {profile.age} años · {countryFlag} {profile.city}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => setPage('athlete')}
            className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-2.5 rounded transition-colors text-sm"
          >
            Ver mi perfil
          </button>
          <button
            onClick={() => setPage('landing')}
            className="border border-gray-300 text-gray-600 hover:bg-gray-50 font-medium px-6 py-2.5 rounded transition-colors text-sm"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main shell ────────────────────────────────────────────────────────────────
export default function AthleteOnboarding({ setPage }) {
  const { addPost } = usePublications()
  const [step, setStep] = useState(1)
  const [done, setDone] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [profile, setProfile] = useState(defaultProfile)

  const update = (key, val) => setProfile(p => ({ ...p, [key]: typeof val === 'function' ? val(p[key]) : val }))

  const finalize = (postText) => {
    if (postText) {
      addPost({
        kind: 'athlete',
        name: profile.name,
        role: [profile.position, profile.city].filter(Boolean).join(' · '),
        time: 'Ahora',
        content: postText,
        type: 'user-post',
        images: profile.photos.slice(0, 4).map(p => p.url),
        likes: 0,
        comments: 0,
      })
    }
    setShareOpen(false)
    setDone(true)
  }

  const canNext = () => {
    if (step === 1) return profile.name.trim() && profile.age && profile.city
    if (step === 2) return profile.position && profile.level
    if (step === 3) return profile.bio.trim().length > 10
    return true
  }

  const stepTitles = ['Información personal', 'Posición y nivel', 'Tu historia', 'Lo que buscas', 'Fotos y video']

  if (done) return <SuccessScreen profile={profile} setPage={setPage} />

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() => setPage('landing')}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              ScoutField
            </button>
            <span className="text-xs text-gray-400 font-medium">Paso {step} de {TOTAL_STEPS}</span>
          </div>

          {/* Progress bar */}
          <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-600 rounded-full transition-all duration-300"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>

          {/* Step labels */}
          <div className="flex gap-1 mt-2">
            {stepTitles.map((t, i) => (
              <button
                key={t}
                onClick={() => i + 1 < step && setStep(i + 1)}
                className={`flex-1 text-center text-xs truncate transition-colors ${
                  i + 1 === step ? 'text-primary-600 font-semibold' :
                  i + 1 < step  ? 'text-gray-400 hover:text-gray-600 cursor-pointer' :
                  'text-gray-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
          {step === 1 && <Step1 profile={profile} update={update} />}
          {step === 2 && <Step2 profile={profile} update={update} />}
          {step === 3 && <Step3 profile={profile} update={update} />}
          {step === 4 && <Step4 profile={profile} update={update} />}
          {step === 5 && <Step5 profile={profile} update={update} />}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={() => step > 1 ? setStep(s => s - 1) : setPage('landing')}
              className="text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors"
            >
              {step === 1 ? 'Cancelar' : '← Atrás'}
            </button>

            {step < TOTAL_STEPS ? (
              <button
                onClick={() => setStep(s => s + 1)}
                disabled={!canNext()}
                className={`px-6 py-2.5 rounded text-sm font-semibold transition-colors ${
                  canNext()
                    ? 'bg-primary-600 hover:bg-primary-700 text-white'
                    : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                }`}
              >
                Siguiente →
              </button>
            ) : (
              <button
                onClick={() => setShareOpen(true)}
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded text-sm font-semibold transition-colors"
              >
                Publicar perfil
              </button>
            )}
          </div>
        </div>
      </div>

      {shareOpen && (
        <SharePostModal
          question="¿Compartir tu perfil como publicación?"
          description="Aparecerá en el feed para dar más alcance a tu perfil."
          title="Crear publicación"
          defaultText={buildAthleteSummary(profile)}
          onSkip={() => finalize(null)}
          onPublish={(text) => finalize(text)}
        />
      )}
    </div>
  )
}

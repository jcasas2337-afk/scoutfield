import { useState } from 'react'
import { setEntityType, setClubProfile } from '../settings.js'
import { usePublications } from '../store.jsx'
import SharePostModal from './SharePostModal.jsx'

const TOTAL_STEPS = 3

const countries = [
  '🇨🇴 Colombia', '🇲🇽 México', '🇦🇷 Argentina', '🇵🇪 Perú',
  '🇻🇪 Venezuela', '🇨🇱 Chile', '🇪🇨 Ecuador', '🇺🇾 Uruguay', '🇪🇸 España', 'Otro',
]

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

const entityTypes = ['Club profesional', 'Academia / club formativo', 'Entrenador / cuerpo técnico']

const defaultClub = {
  entityType: 'Club profesional',
  clubName: '', city: '', country: '🇨🇴 Colombia', league: '', division: '', founded: '',
  contactName: '', contactRole: '', email: '',
  positionsNeeded: '', levelSeeking: '', availabilityPreference: 'Inmediata',
  sharePost: true, postText: '',
}

function buildClubSummary(c) {
  const isCoach = c.entityType === 'Entrenador / cuerpo técnico'
  const isAcademia = c.entityType === 'Academia / club formativo'
  if (isCoach) {
    const who = [c.contactName || 'Entrenador', c.contactRole].filter(Boolean).join(' · ')
    return `${who}${c.clubName ? ` en ${c.clubName}` : ''}${c.city ? ` · ${c.city}` : ''}. En ScoutField para encontrar jugadores. ⚽`
  }
  const line = [c.clubName || 'Nuestro club', c.league, c.city].filter(Boolean).join(' · ')
  return `${line} ya está en ScoutField. ${isAcademia ? 'Academia formativa' : 'Club'} abierto a nuevo talento.`
}

function Step1({ club, update }) {
  const isCoach = club.entityType === 'Entrenador / cuerpo técnico'
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Información del club</h2>
        <p className="text-sm text-gray-400">Completa los datos de tu organización.</p>
      </div>
      <Field label="Tipo de cuenta" required>
        <div className="flex gap-2 flex-wrap">
          {entityTypes.map(t => (
            <Radio key={t} name="entityType" value={t}
              checked={club.entityType === t} onChange={v => update('entityType', v)} label={t} />
          ))}
        </div>
      </Field>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <Field label={isCoach ? 'Nombre del club o equipo' : 'Nombre del club'} required>
            <input className={inputCls} placeholder={isCoach ? 'Ej. Selección Sub-17 Bogotá' : 'Ej. Club Atlético Peñarol'} value={club.clubName}
              onChange={e => update('clubName', e.target.value)} />
          </Field>
        </div>
        <Field label="Ciudad" required>
          <input className={inputCls} placeholder="Ej. Bogotá" value={club.city}
            onChange={e => update('city', e.target.value)} />
        </Field>
        <Field label="País" required>
          <select className={inputCls} value={club.country} onChange={e => update('country', e.target.value)}>
            {countries.map(c => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Liga / Competencia">
          <input className={inputCls} placeholder="Ej. Liga BetPlay, Liga Bogotá"
            value={club.league} onChange={e => update('league', e.target.value)} />
        </Field>
        <Field label="División / Categoría">
          <input className={inputCls} placeholder="Ej. Primera División, División A"
            value={club.division} onChange={e => update('division', e.target.value)} />
        </Field>
      </div>
    </div>
  )
}

function Step2({ club, update }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">¿Qué perfiles buscas?</h2>
        <p className="text-sm text-gray-400">Esto mejora las coincidencias que ScoutField te sugiere.</p>
      </div>
      <Field label="Posiciones que necesitas">
        <textarea className={`${inputCls} resize-none`} rows={3}
          placeholder="Ej. Portero titular, lateral derecho con experiencia en División A, delantero centro Sub-23..."
          value={club.positionsNeeded} onChange={e => update('positionsNeeded', e.target.value)} />
      </Field>
      <Field label="Nivel que buscas">
        <div className="flex gap-2 flex-wrap">
          {['Amateur', 'Semiprofesional', 'Profesional', 'Cualquier nivel'].map(l => (
            <Radio key={l} name="levelSeeking" value={l}
              checked={club.levelSeeking === l} onChange={v => update('levelSeeking', v)} label={l} />
          ))}
        </div>
      </Field>
      <Field label="Disponibilidad preferida">
        <div className="flex gap-2 flex-wrap">
          {['Inmediata', 'Próxima temporada', 'Flexible'].map(a => (
            <Radio key={a} name="avail" value={a}
              checked={club.availabilityPreference === a} onChange={v => update('availabilityPreference', v)} label={a} />
          ))}
        </div>
      </Field>
    </div>
  )
}

function Step3({ club, update }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Contacto del área deportiva</h2>
        <p className="text-sm text-gray-400">Los atletas y representantes verán este contacto en las convocatorias.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Nombre del responsable" required>
          <input className={inputCls} placeholder="Ej. Jorge Martínez"
            value={club.contactName} onChange={e => update('contactName', e.target.value)} />
        </Field>
        <Field label="Cargo">
          <input className={inputCls} placeholder="Ej. Director técnico, Captador"
            value={club.contactRole} onChange={e => update('contactRole', e.target.value)} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Correo electrónico" required>
            <input className={inputCls} type="email" placeholder="contacto@miclub.com"
              value={club.email} onChange={e => update('email', e.target.value)} />
          </Field>
        </div>
      </div>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-sm text-gray-500">
        <strong className="text-gray-700 block mb-1">Gratis durante el lanzamiento</strong>
        Perfiles, contactos y convocatorias ilimitados. Sin tarjeta de crédito.
      </div>
    </div>
  )
}

function SuccessScreen({ club, setPage }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">¡Cuenta creada!</h1>
        <p className="text-gray-500 text-sm mb-2">
          <strong className="text-gray-800">{club.clubName}</strong> ya está en ScoutField.
        </p>
        <p className="text-gray-400 text-sm mb-8">Tienes contactos ilimitados durante el lanzamiento para empezar a explorar talento.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => setPage('club-profile')}
            className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-2.5 rounded transition-colors text-sm">
            Ver perfil del club
          </button>
          <button onClick={() => setPage('search')}
            className="border border-gray-300 text-gray-600 hover:bg-gray-50 font-medium px-6 py-2.5 rounded transition-colors text-sm">
            Buscar atletas
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ClubOnboarding({ setPage }) {
  const { addPost } = usePublications()
  const [step, setStep] = useState(1)
  const [done, setDone] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [club, setClub] = useState(defaultClub)
  const update = (key, val) => setClub(c => ({ ...c, [key]: val }))

  const finalize = (postText) => {
    setEntityType(club.entityType)
    setClubProfile(club)
    if (postText) {
      const isCoach = club.entityType === 'Entrenador / cuerpo técnico'
      addPost({
        kind: 'club',
        name: isCoach ? (club.contactName || club.clubName) : club.clubName,
        role: [isCoach ? club.contactRole : club.league, club.city].filter(Boolean).join(' · '),
        time: 'Ahora',
        content: postText,
        type: 'user-post',
        images: [],
        likes: 0,
        comments: 0,
      })
    }
    setShareOpen(false)
    setDone(true)
  }

  const canNext = () => {
    if (step === 1) return club.clubName.trim() && club.city
    if (step === 3) return club.contactName.trim() && club.email.trim()
    return true
  }

  const stepTitles = ['Tu club', 'Qué buscas', 'Contacto']
  if (done) return <SuccessScreen club={club} setPage={setPage} />

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <button onClick={() => setPage('landing')}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              ScoutField
            </button>
            <span className="text-xs text-gray-400">Paso {step} de {TOTAL_STEPS}</span>
          </div>
          <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-primary-600 rounded-full transition-all duration-300"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
          </div>
          <div className="flex gap-1 mt-2">
            {stepTitles.map((t, i) => (
              <button key={t} onClick={() => i + 1 < step && setStep(i + 1)}
                className={`flex-1 text-center text-xs truncate ${
                  i + 1 === step ? 'text-primary-600 font-semibold' :
                  i + 1 < step ? 'text-gray-400 cursor-pointer hover:text-gray-600' : 'text-gray-300'
                }`}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8">
          {step === 1 && <Step1 club={club} update={update} />}
          {step === 2 && <Step2 club={club} update={update} />}
          {step === 3 && <Step3 club={club} update={update} />}

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button onClick={() => step > 1 ? setStep(s => s - 1) : setPage('landing')}
              className="text-sm font-medium text-gray-500 hover:text-gray-800">
              {step === 1 ? 'Cancelar' : '← Atrás'}
            </button>
            {step < TOTAL_STEPS ? (
              <button onClick={() => setStep(s => s + 1)} disabled={!canNext()}
                className={`px-6 py-2.5 rounded text-sm font-semibold transition-colors ${
                  canNext() ? 'bg-primary-600 hover:bg-primary-700 text-white' : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                }`}>
                Siguiente →
              </button>
            ) : (
              <button onClick={() => setShareOpen(true)} disabled={!canNext()}
                className={`px-6 py-2.5 rounded text-sm font-semibold transition-colors ${
                  canNext() ? 'bg-primary-600 hover:bg-primary-700 text-white' : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                }`}>
                Crear cuenta
              </button>
            )}
          </div>
        </div>
      </div>

      {shareOpen && (
        <SharePostModal
          question="¿Compartir el perfil como publicación?"
          description="Aparecerá en el feed para dar a conocer tu presencia en ScoutField."
          title="Crear publicación"
          defaultText={buildClubSummary(club)}
          onSkip={() => finalize(null)}
          onPublish={(text) => finalize(text)}
        />
      )}
    </div>
  )
}

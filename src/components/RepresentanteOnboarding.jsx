import { useState } from 'react'
import { usePublications } from '../store.jsx'
import SharePostModal from './SharePostModal.jsx'

const TOTAL_STEPS = 3

const inputCls = 'w-full border border-gray-200 rounded px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400 bg-white'
const labelCls = 'block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1'
const Field = ({ label, children, required }) => (
  <div>
    <label className={labelCls}>{label}{required && <span className="text-red-400 ml-0.5">*</span>}</label>
    {children}
  </div>
)

const defaultRep = {
  name: '', city: '', country: '🇨🇴 Colombia', agency: '', email: '', phone: '',
  bio: '',
  players: [{ name: '', position: '', city: '' }],
  sharePost: true, postText: '',
}

function buildRepSummary(r) {
  const count = r.players.filter(p => p.name).length
  const posList = [...new Set(r.players.filter(p => p.name && p.position).map(p => p.position))].slice(0, 3).join(', ')
  const who = [r.name || 'Representante', r.agency].filter(Boolean).join(' · ')
  return `${who} se unió a ScoutField con ${count} jugador${count !== 1 ? 'es' : ''} disponible${count !== 1 ? 's' : ''}${posList ? ` (${posList})` : ''}${r.city ? ` · ${r.city}` : ''}.`
}

const positions = [
  'Portero', 'Defensa central', 'Lateral', 'Mediocampista', 'Extremo', 'Delantero centro',
]

function Step1({ rep, update }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Tu información</h2>
        <p className="text-sm text-gray-400">Los clubs ven estos datos cuando exploran tu catálogo.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Nombre completo" required>
          <input className={inputCls} placeholder="Ej. Rodrigo Vega"
            value={rep.name} onChange={e => update('name', e.target.value)} />
        </Field>
        <Field label="Agencia o empresa (opcional)">
          <input className={inputCls} placeholder="Ej. Vega Sports Management"
            value={rep.agency} onChange={e => update('agency', e.target.value)} />
        </Field>
        <Field label="Ciudad" required>
          <input className={inputCls} placeholder="Ej. Bogotá"
            value={rep.city} onChange={e => update('city', e.target.value)} />
        </Field>
        <Field label="País">
          <select className={inputCls} value={rep.country} onChange={e => update('country', e.target.value)}>
            {['🇨🇴 Colombia','🇲🇽 México','🇦🇷 Argentina','🇵🇪 Perú','🇻🇪 Venezuela','🇨🇱 Chile','🇪🇨 Ecuador','🇺🇾 Uruguay','🇪🇸 España','Otro'].map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Correo electrónico" required>
          <input className={inputCls} type="email" placeholder="tu@correo.com"
            value={rep.email} onChange={e => update('email', e.target.value)} />
        </Field>
        <Field label="WhatsApp / Teléfono">
          <input className={inputCls} placeholder="+57 300 000 0000"
            value={rep.phone} onChange={e => update('phone', e.target.value)} />
        </Field>
      </div>
      <Field label="Acerca de ti">
        <textarea className={`${inputCls} resize-none`} rows={3}
          placeholder="Cuéntale a los clubs tu experiencia representando jugadores..."
          value={rep.bio} onChange={e => update('bio', e.target.value)} />
      </Field>
    </div>
  )
}

function Step2({ rep, update }) {
  const updatePlayer = (i, key, val) => {
    const next = rep.players.map((p, idx) => idx === i ? { ...p, [key]: val } : p)
    update('players', next)
  }
  const addPlayer = () => {
    update('players', [...rep.players, { name: '', position: '', city: '' }])
  }
  const removePlayer = (i) => update('players', rep.players.filter((_, idx) => idx !== i))

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Agrega tus jugadores</h2>
        <p className="text-sm text-gray-400">Roster ilimitado durante el lanzamiento. Puedes editarlos en detalle desde el dashboard.</p>
      </div>

      <div className="space-y-3">
        {rep.players.map((p, i) => (
          <div key={i} className="border border-gray-200 rounded-lg p-4 bg-gray-50 relative">
            {rep.players.length > 1 && (
              <button onClick={() => removePlayer(i)}
                className="absolute top-3 right-3 text-gray-300 hover:text-gray-500 text-xl leading-none">×</button>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Field label="Nombre del jugador">
                <input className={inputCls} placeholder="Ej. Carlos Mendoza"
                  value={p.name} onChange={e => updatePlayer(i, 'name', e.target.value)} />
              </Field>
              <Field label="Posición">
                <select className={inputCls} value={p.position} onChange={e => updatePlayer(i, 'position', e.target.value)}>
                  <option value="">Seleccionar</option>
                  {positions.map(pos => <option key={pos}>{pos}</option>)}
                </select>
              </Field>
              <Field label="Ciudad">
                <input className={inputCls} placeholder="Ej. Bogotá"
                  value={p.city} onChange={e => updatePlayer(i, 'city', e.target.value)} />
              </Field>
            </div>
          </div>
        ))}
      </div>

      <button onClick={addPlayer}
        className="flex items-center gap-2 text-sm text-primary-600 font-medium hover:underline">
        <span className="text-lg leading-none">+</span> Agregar otro jugador
      </button>
    </div>
  )
}

function Step3({ rep, update }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-1">Tu catálogo compartible</h2>
        <p className="text-sm text-gray-400">ScoutField generará un enlace único con todos tus jugadores.</p>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <p className={labelCls}>Tu enlace de catálogo</p>
        <div className="font-mono text-sm text-primary-600 bg-white border border-gray-200 rounded px-3 py-2.5 mt-1">
          scoutfield.com/catalogo/{rep.name ? rep.name.toLowerCase().replace(/\s+/g, '-') : 'tu-nombre'}
        </div>
        <p className="text-xs text-gray-400 mt-2">Podrás copiar y compartir este enlace desde tu dashboard.</p>
      </div>

      <div className="space-y-3">
        {[
          { label: 'Jugadores en tu catálogo', value: `${rep.players.filter(p => p.name).length}` },
          { label: 'Contactos que pueden escribirte', value: 'Ilimitados durante el lanzamiento' },
          { label: 'Analíticas del catálogo', value: 'Próximamente en plan de pago' },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between items-center py-2.5 border-b border-gray-100 last:border-0 text-sm">
            <span className="text-gray-500">{label}</span>
            <span className="font-medium text-gray-800">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SuccessScreen({ rep, setPage }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">¡Tu catálogo está activo!</h1>
        <p className="text-gray-500 text-sm mb-2">
          Bienvenido, <strong className="text-gray-800">{rep.name}</strong>.
        </p>
        <p className="text-gray-400 text-sm mb-3">
          Tu catálogo con {rep.players.filter(p => p.name).length} jugador{rep.players.filter(p => p.name).length !== 1 ? 'es' : ''} ya es visible para clubs y ojeadores.
        </p>
        <div className="bg-gray-50 border border-gray-200 rounded px-4 py-2.5 font-mono text-sm text-primary-600 mb-8 text-center">
          scoutfield.com/catalogo/{rep.name.toLowerCase().replace(/\s+/g, '-')}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => setPage('representante')}
            className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-2.5 rounded transition-colors text-sm">
            Ir a mi dashboard
          </button>
          <button onClick={() => setPage('landing')}
            className="border border-gray-300 text-gray-600 hover:bg-gray-50 font-medium px-6 py-2.5 rounded transition-colors text-sm">
            Volver al inicio
          </button>
        </div>
      </div>
    </div>
  )
}

export default function RepresentanteOnboarding({ setPage }) {
  const { addPost } = usePublications()
  const [step, setStep] = useState(1)
  const [done, setDone] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [rep, setRep] = useState(defaultRep)
  const update = (key, val) => setRep(r => ({ ...r, [key]: val }))

  const finalize = (postText) => {
    if (postText) {
      addPost({
        kind: 'rep',
        name: rep.name,
        role: [rep.agency || 'Representante', rep.city].filter(Boolean).join(' · '),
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
    if (step === 1) return rep.name.trim() && rep.city && rep.email.trim()
    return true
  }

  const stepTitles = ['Tu información', 'Tus jugadores', 'Catálogo']
  if (done) return <SuccessScreen rep={rep} setPage={setPage} />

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
          {step === 1 && <Step1 rep={rep} update={update} />}
          {step === 2 && <Step2 rep={rep} update={update} />}
          {step === 3 && <Step3 rep={rep} update={update} />}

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
              <button onClick={() => setShareOpen(true)}
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded text-sm font-semibold transition-colors">
                Activar catálogo
              </button>
            )}
          </div>
        </div>
      </div>

      {shareOpen && (
        <SharePostModal
          question="¿Compartir tu cartera como publicación?"
          description="Aparecerá en el feed para que los clubs vean tu cartera."
          title="Crear publicación"
          defaultText={buildRepSummary(rep)}
          onSkip={() => finalize(null)}
          onPublish={(text) => finalize(text)}
        />
      )}
    </div>
  )
}

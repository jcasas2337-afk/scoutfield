import { useState, useRef } from 'react'
import { getClubProfile } from '../settings.js'
import { usePublications } from '../store.jsx'
import { useLang } from '../i18n.jsx'
import CitySearchSelect from './CitySearchSelect.jsx'

const inputCls = 'w-full border border-gray-200 rounded px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400 bg-white'
const labelCls = 'block text-xs font-medium text-gray-500 mb-1'

const VerifiedBadge = () => (
  <svg className="w-3.5 h-3.5 text-primary-600 inline-block" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 1l2.39 2.06L15.5 3l.9 3.1L19 8l-1.6 2.9.6 3.1-3.1.9-2 2.5L10 19l-2.9-1.5-3.1-.9.6-3.1L3 8l2.6-1.9.9-3.1L9.61 3.06 10 1z" clipRule="evenodd" />
  </svg>
)

const BellIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9zM13.73 21a2 2 0 01-3.46 0" />
  </svg>
)

const initials = (name) => (name || '?').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

const positions = ['Todas', 'Portero', 'Defensa central', 'Lateral derecho', 'Mediocampista', 'Delantero']
const cities = ['Todas', 'Bogotá', 'Cali', 'Medellín', 'Ciudad de México']
const levels = ['Todos', 'Profesional', 'División A', 'Amateur']
const dates = ['Cualquier fecha', 'Esta semana', 'Este mes']

const formLevels = ['Amateur', 'Semiprofesional', 'Profesional', 'Cualquier nivel']

const urgencyStyles = {
  Urgente: 'bg-red-50 text-red-600 border-red-200',
  'Próxima semana': 'bg-amber-50 text-amber-600 border-amber-200',
  'Esta semana': 'bg-blue-50 text-blue-600 border-blue-200',
  Internacional: 'bg-purple-50 text-purple-600 border-purple-200',
}
const urgencyStyle = (u) => urgencyStyles[u] || 'bg-gray-100 text-gray-500 border-gray-200'
const costStyle = (c) => (c === 'Sin costo' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200')

const emptyForm = {
  position: '', birthYears: '', allAges: false, city: '', date: '', time: '', place: '',
  level: 'Cualquier nivel', requirements: '', cost: 'Sin costo', costAmount: '',
  phone: '', instagram: '', flyer: null,
}

/* ---------- Create convocatoria modal ---------- */
function CreateModal({ onClose, onCreate }) {
  const { t } = useLang()
  const [form, setForm] = useState(emptyForm)
  const fileRef = useRef(null)
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const canSubmit = form.date.trim() && (form.city.trim() || form.place.trim()) && form.phone.trim()

  const handleFlyer = (e) => {
    const file = e.target.files?.[0]
    if (file) set('flyer', URL.createObjectURL(file))
    e.target.value = ''
  }

  const submit = () => {
    if (!canSubmit) return
    const birthYears = form.allAges ? 'Todas las edades' : form.birthYears.trim()
    const title = form.position.trim()
      ? `Convocatoria: ${form.position.trim()}`
      : birthYears
        ? `Convocatoria ${birthYears}`
        : 'Convocatoria abierta'
    onCreate({
      club: getClubProfile()?.clubName || 'Tu club',
      verified: false,
      own: true,
      title,
      position: form.position.trim(),
      birthYears,
      city: form.city || form.place,
      date: form.date,
      time: form.time,
      place: form.place,
      level: form.level,
      urgency: 'Esta semana',
      cost: form.cost === 'Con costo' ? (form.costAmount.trim() || 'Con costo') : 'Sin costo',
      requirements: form.requirements,
      phone: form.phone,
      instagram: form.instagram,
      flyer: form.flyer,
      applicants: [],
    })
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/40 px-4 py-6 sm:py-10 overflow-y-auto" onClick={onClose}>
      <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <p className="font-semibold text-gray-900">{t('cv_create')}</p>
          <button onClick={onClose} aria-label="Cerrar" className="text-gray-400 hover:text-gray-600 p-1">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-5 py-4 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className={labelCls}>{t('cv_m_pos')}</label>
            <input className={inputCls} placeholder={t('cv_m_pos_ph')} value={form.position} onChange={(e) => set('position', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>{t('cv_m_years')}</label>
            <input
              className={`${inputCls} ${form.allAges ? 'opacity-50' : ''}`}
              placeholder={t('cv_m_years_ph')}
              value={form.allAges ? t('cv_m_allages') : form.birthYears}
              disabled={form.allAges}
              onChange={(e) => set('birthYears', e.target.value)}
            />
            <label className="flex items-center gap-2 mt-2 cursor-pointer select-none text-sm text-gray-600">
              <input type="checkbox" checked={form.allAges} onChange={(e) => set('allAges', e.target.checked)} className="rounded border-gray-300 text-primary-600 focus:ring-primary-400" />
              {t('cv_m_allages')}
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>{t('cv_fdate')} <span className="text-red-400">*</span></label>
              <input className={inputCls} placeholder={t('cv_m_date_ph')} value={form.date} onChange={(e) => set('date', e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>{t('cv_m_time')}</label>
              <input className={inputCls} placeholder={t('cv_m_time_ph')} value={form.time} onChange={(e) => set('time', e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>{t('cv_fcity')} <span className="text-red-400">*</span></label>
              <input className={inputCls} placeholder={t('cv_m_city_ph')} value={form.city} onChange={(e) => set('city', e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>{t('cv_m_place')}</label>
              <input className={inputCls} placeholder={t('cv_m_place_ph')} value={form.place} onChange={(e) => set('place', e.target.value)} />
            </div>
          </div>
          <div>
            <label className={labelCls}>{t('cv_flevel')}</label>
            <select className={inputCls} value={form.level} onChange={(e) => set('level', e.target.value)}>
              {formLevels.map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls}>{t('cv_m_req')}</label>
            <textarea className={`${inputCls} resize-none`} rows={2} placeholder={t('cv_m_req_ph')} value={form.requirements} onChange={(e) => set('requirements', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>{t('cv_m_cost')}</label>
            <div className="flex items-center gap-2">
              {['Sin costo', 'Con costo'].map((opt) => (
                <button key={opt} onClick={() => set('cost', opt)}
                  className={`text-sm rounded border px-3 py-1.5 transition-colors ${form.cost === opt ? 'border-primary-400 bg-primary-50 text-primary-700 font-medium' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                  {opt === 'Sin costo' ? t('cv_m_free') : t('cv_m_paid')}
                </button>
              ))}
              {form.cost === 'Con costo' && (
                <input className={`${inputCls} flex-1`} placeholder={t('cv_m_cost_ph')} value={form.costAmount} onChange={(e) => set('costAmount', e.target.value)} />
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>{t('cv_m_phone')} <span className="text-red-400">*</span></label>
              <input className={inputCls} placeholder="+57 300 123 4567" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>{t('cv_m_social')}</label>
              <input className={inputCls} placeholder={t('cv_m_social_ph')} value={form.instagram} onChange={(e) => set('instagram', e.target.value)} />
            </div>
          </div>
          <div>
            <label className={labelCls}>{t('cv_m_flyer')}</label>
            {form.flyer ? (
              <div className="relative rounded-lg overflow-hidden border border-gray-200">
                <img src={form.flyer} alt="flyer" className="w-full h-48 object-cover" />
                <button onClick={() => set('flyer', null)} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ) : (
              <button onClick={() => fileRef.current?.click()} className="w-full border border-dashed border-gray-300 rounded-lg py-6 text-sm text-gray-500 hover:bg-gray-50 transition-colors">
                {t('cv_m_flyer_btn')}
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFlyer} className="hidden" />
          </div>
        </div>

        <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-end gap-2">
          <button onClick={onClose} className="text-sm font-medium text-gray-500 hover:text-gray-800 px-4 py-2">{t('cv_cancel')}</button>
          <button onClick={submit} disabled={!canSubmit}
            className={`text-sm font-semibold px-5 py-2 rounded transition-colors ${canSubmit ? 'bg-primary-600 hover:bg-primary-700 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
            {t('cv_m_publish')}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- Details modal ---------- */
function DetailsModal({ c, onClose, isClub, applied, onPostular, setPage }) {
  const { t } = useLang()
  const waLink = `https://wa.me/${(c.phone || '').replace(/[^0-9]/g, '')}`
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/40 px-4 py-6 sm:py-10 overflow-y-auto" onClick={onClose}>
      <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {c.flyer && <img src={c.flyer} alt="flyer" className="w-full h-52 object-cover" />}
        <div className="px-5 py-4">
          <div className="flex items-start justify-between gap-3 mb-3">
            <button onClick={() => setPage('club-profile')} className="flex items-center gap-2 text-left group">
              <div className={`w-9 h-9 rounded flex items-center justify-center text-xs font-semibold ${c.color || 'bg-primary-600 text-white'}`}>{initials(c.club)}</div>
              <div>
                <p className="text-sm font-medium text-gray-800 flex items-center gap-1 group-hover:text-primary-600 group-hover:underline transition-colors">{c.club} {c.verified && <VerifiedBadge />}</p>
                <p className="text-xs text-gray-400">{[c.position, c.birthYears, c.level].filter(Boolean).join(' · ')}</p>
              </div>
            </button>
            <button onClick={onClose} aria-label="Cerrar" className="text-gray-400 hover:text-gray-600 p-1">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <h2 className="text-lg font-bold text-gray-900 mb-3">{c.title}</h2>

          <div className="space-y-2 text-sm">
            <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">{t('cv_d_datetime')}</span><span className="text-gray-800 font-medium">{c.date}{c.time ? ` · ${c.time}` : ''}</span></div>
            <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">{t('cv_m_place')}</span><span className="text-gray-800 font-medium">{[c.place, c.city].filter(Boolean).join(' · ')}</span></div>
            {c.birthYears && <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">{t('cv_d_birth')}</span><span className="text-gray-800 font-medium">{c.birthYears}</span></div>}
            {c.position && <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">{t('cv_fpos')}</span><span className="text-gray-800 font-medium">{c.position}</span></div>}
            {c.requirements && <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">{t('cv_m_req')}</span><span className="text-gray-800">{c.requirements}</span></div>}
            <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">{t('cv_m_cost')}</span><span className="text-gray-800 font-medium">{c.cost}</span></div>
            {c.phone && <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">{t('cv_d_contact')}</span><a href={waLink} target="_blank" rel="noreferrer" className="text-primary-600 font-medium hover:underline">{c.phone}</a></div>}
            {c.instagram && <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">{t('cv_d_social')}</span><span className="text-gray-800 font-medium">{c.instagram}</span></div>}
          </div>

          <div className="mt-5 flex gap-2">
            {!isClub && (
              <button onClick={() => onPostular(c)} disabled={applied}
                className={`flex-1 text-sm font-semibold py-2 rounded transition-colors ${applied ? 'bg-green-50 text-green-700 border border-green-200 cursor-default' : 'bg-primary-600 hover:bg-primary-700 text-white'}`}>
                {applied ? t('cv_applied') : t('cv_apply')}
              </button>
            )}
            <button onClick={() => setPage('club-profile')} className="flex-1 text-sm font-medium border border-gray-300 text-gray-600 hover:bg-gray-50 py-2 rounded transition-colors">
              {t('cv_view_club')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Applicants modal (club) ---------- */
function ApplicantsModal({ c, onClose }) {
  const { t } = useLang()
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/40 px-4 py-6 sm:py-10 overflow-y-auto" onClick={onClose}>
      <div className="bg-white w-full max-w-md rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div>
            <p className="font-semibold text-gray-900">{t('cv_applicants')}</p>
            <p className="text-xs text-gray-400">{c.title}</p>
          </div>
          <button onClick={onClose} aria-label="Cerrar" className="text-gray-400 hover:text-gray-600 p-1">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="px-5 py-4">
          {c.applicants && c.applicants.length > 0 ? (
            <div className="space-y-2">
              {c.applicants.map((name) => (
                <div key={name} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">{initials(name)}</div>
                    <p className="text-sm font-medium text-gray-900 truncate">{name}</p>
                  </div>
                  <span className="text-xs font-semibold bg-primary-600 hover:bg-primary-700 text-white rounded-full px-3 py-1.5 cursor-pointer transition-colors">{t('cv_contact_btn')}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 text-center py-6">{t('cv_no_apps')}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ConvocatoriasPage({ setPage, userType }) {
  const isClub = userType === 'club'
  const { t } = useLang()
  const { convocatorias: list, addConvocatoria, removeConvocatoria } = usePublications()
  const [search, setSearch] = useState('')
  const [position, setPosition] = useState('Todas')
  const [city, setCity] = useState('Todas')
  const [level, setLevel] = useState('Todos')
  const [date, setDate] = useState('Cualquier fecha')
  const [onlyMyPosition, setOnlyMyPosition] = useState(!isClub)
  const [applied, setApplied] = useState({})
  const [createOpen, setCreateOpen] = useState(false)
  const [details, setDetails] = useState(null)
  const [applicantsOf, setApplicantsOf] = useState(null)

  const myPosition = 'Portero'
  const keyOf = (c) => `${c.club}-${c.title}`
  const dateLabel = (d) => (d === 'Cualquier fecha' ? t('cv_date_any') : d === 'Esta semana' ? t('cv_date_week') : t('cv_date_month'))

  const filtered = list.filter((c) => {
    if (!isClub && onlyMyPosition && c.position !== myPosition) return false
    if (position !== 'Todas' && c.position !== position) return false
    if (city !== 'Todas' && c.city !== city) return false
    if (level !== 'Todos' && c.level !== level) return false
    if (search.trim() && !`${c.club} ${c.title}`.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const handleCreate = (c) => {
    addConvocatoria(c)
    setCreateOpen(false)
  }

  const handlePostular = (c) => {
    setApplied((a) => ({ ...a, [keyOf(c)]: true }))
    setDetails(null)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">

        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{t('cv_title')}</h1>
            <p className="text-gray-500 text-sm mt-0.5">
              {isClub ? t('cv_sub_club') : t('cv_sub_player')}
            </p>
          </div>
          {isClub && (
            <button onClick={() => setCreateOpen(true)}
              className="flex items-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-4 py-2 rounded transition-colors flex-shrink-0">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14M5 12h14" /></svg>
              {t('cv_create')}
            </button>
          )}
        </div>

        {/* Search */}
        <input className={inputCls} placeholder={t('cv_search')} value={search} onChange={(e) => setSearch(e.target.value)} />

        {/* Filters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <select className={inputCls} value={position} onChange={(e) => setPosition(e.target.value)}>
            {positions.map((p) => <option key={p} value={p}>{t('cv_fpos')}: {p === 'Todas' ? t('opt_todas') : p}</option>)}
          </select>
          <CitySearchSelect
            cities={cities.slice(1)}
            value={city}
            onChange={setCity}
            allValue="Todas"
            allLabel={`${t('cv_fcity')}: ${t('opt_todas')}`}
            placeholder={`${t('cv_fcity')}...`}
            className={inputCls}
          />
          <select className={inputCls} value={level} onChange={(e) => setLevel(e.target.value)}>
            {levels.map((l) => <option key={l} value={l}>{t('cv_flevel')}: {l === 'Todos' ? t('opt_todos') : l}</option>)}
          </select>
          <select className={inputCls} value={date} onChange={(e) => setDate(e.target.value)}>
            {dates.map((d) => <option key={d} value={d}>{t('cv_fdate')}: {dateLabel(d)}</option>)}
          </select>
        </div>

        {/* Toggle (players only) */}
        {!isClub && (
          <label className="flex items-center gap-2 cursor-pointer select-none text-sm text-gray-600">
            <div onClick={() => setOnlyMyPosition(!onlyMyPosition)}
              className={`w-9 h-5 rounded-full transition-colors relative flex-shrink-0 ${onlyMyPosition ? 'bg-primary-600' : 'bg-gray-200'}`}>
              <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${onlyMyPosition ? 'translate-x-4' : ''}`} />
            </div>
            {t('cv_only')} ({myPosition})
          </label>
        )}

        {/* Results */}
        {filtered.length > 0 ? (
          <>
            <p className="text-sm mb-4" style={{ color: '#666' }}>
              {filtered.length} {isClub ? t('cv_count_club') : `${t('cv_count_player')} ${myPosition}`}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((c) => {
                const isApplied = applied[keyOf(c)]
                return (
                  <div
                    key={keyOf(c)}
                    onClick={() => setDetails(c)}
                    className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col cursor-pointer hover:border-gray-300 hover:shadow-sm transition-all"
                  >
                    {c.flyer && <img src={c.flyer} alt="flyer" className="w-full h-32 object-cover rounded mb-3 border border-gray-100" />}
                    <button
                      onClick={(e) => { e.stopPropagation(); setPage('club-profile') }}
                      className="flex items-center gap-2 mb-2 text-left group"
                    >
                      <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-semibold flex-shrink-0 ${c.color || 'bg-primary-600 text-white'}`}>
                        {initials(c.club)}
                      </div>
                      <span className="text-sm font-medium text-gray-800 flex items-center gap-1 group-hover:text-primary-600 group-hover:underline transition-colors">
                        {c.club} {c.verified && <VerifiedBadge />}
                      </span>
                    </button>
                    <p className="font-semibold text-gray-900 text-sm mb-1">{c.title}</p>
                    <p className="text-gray-400 text-xs mb-2">{c.city} · {c.date}{c.time ? ` · ${c.time}` : ''} · {c.level}</p>
                    <div className="flex items-center gap-2 mb-4 flex-wrap">
                      {c.birthYears && (
                        <span className="text-xs font-medium border rounded-full px-2.5 py-0.5 bg-gray-100 text-gray-600 border-gray-200">{c.birthYears}</span>
                      )}
                      <span className={`text-xs font-medium border rounded-full px-2.5 py-0.5 ${urgencyStyle(c.urgency)}`}>{c.urgency}</span>
                      <span className={`text-xs font-medium border rounded-full px-2.5 py-0.5 ${costStyle(c.cost)}`}>{c.cost}</span>
                    </div>
                    <div className="mt-auto space-y-2">
                      {isClub ? (
                        <button onClick={(e) => { e.stopPropagation(); setApplicantsOf(c) }} className="w-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold py-2 rounded transition-colors">
                          {t('cv_view_apps')} ({c.applicants ? c.applicants.length : 0})
                        </button>
                      ) : (
                        <button onClick={(e) => { e.stopPropagation(); handlePostular(c) }} disabled={isApplied}
                          className={`w-full text-sm font-semibold py-2 rounded transition-colors ${isApplied ? 'bg-green-50 text-green-700 border border-green-200 cursor-default' : 'bg-primary-600 hover:bg-primary-700 text-white'}`}>
                          {isApplied ? t('cv_applied') : t('cv_apply')}
                        </button>
                      )}
                      <button onClick={(e) => { e.stopPropagation(); setDetails(c) }} className="w-full border border-gray-300 text-gray-600 hover:bg-gray-50 text-sm font-medium py-2 rounded transition-colors">
                        {t('cv_details')}
                      </button>
                      {isClub && c.own && (
                        <button
                          onClick={(e) => { e.stopPropagation(); if (window.confirm(t('g_delete_confirm'))) removeConvocatoria(c.id) }}
                          className="w-full text-xs font-medium text-red-600 hover:bg-red-50 rounded py-1.5 transition-colors"
                        >
                          {t('g_delete')}
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        ) : (
          <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
            {isClub ? (
              <>
                <p className="text-gray-600 text-sm mb-4 max-w-sm mx-auto leading-relaxed">
                  {t('cv_empty_club')}
                </p>
                <button onClick={() => setCreateOpen(true)} className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-5 py-2 rounded transition-colors">
                  {t('cv_create')}
                </button>
              </>
            ) : (
              <>
                <p className="text-gray-600 text-sm mb-4 max-w-sm mx-auto leading-relaxed">
                  {t('cv_empty_player')}
                </p>
                <button className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-5 py-2 rounded transition-colors">
                  <BellIcon className="w-4 h-4" />
                  {t('cv_notify')}
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {createOpen && <CreateModal onClose={() => setCreateOpen(false)} onCreate={handleCreate} />}
      {details && (
        <DetailsModal
          c={details}
          onClose={() => setDetails(null)}
          isClub={isClub}
          applied={applied[keyOf(details)]}
          onPostular={handlePostular}
          setPage={setPage}
        />
      )}
      {applicantsOf && <ApplicantsModal c={applicantsOf} onClose={() => setApplicantsOf(null)} />}
    </div>
  )
}

import { useState, useEffect } from 'react'
import { useLang } from '../i18n.jsx'

const AthleteIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a3 3 0 100 6 3 3 0 000-6zM5.5 20l2-7 3-1.5M18.5 20l-2-7-3-1.5m-2 0l-1.5 3 1.5 5.5m0-8.5l1.5 3-1.5 5.5" />
  </svg>
)

const RepresentativeIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 5V4a1 1 0 011-1h6a1 1 0 011 1v1M3 11h18" />
  </svg>
)

const ClubIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3l7 3v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.5 12l1.8 1.8L14.5 10" />
  </svg>
)

const WhatsAppIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.76.46 3.49 1.34 5.01L2 22l5.13-1.34A9.96 9.96 0 0012.04 22c5.52 0 10-4.48 10-10s-4.48-10-10-10zm0 18.06a8.04 8.04 0 01-4.1-1.12l-.29-.17-3.04.8.81-2.96-.19-.3a8.05 8.05 0 01-1.24-4.31c0-4.45 3.62-8.06 8.06-8.06 4.45 0 8.06 3.62 8.06 8.06 0 4.45-3.62 8.06-8.06 8.06z" />
  </svg>
)

// Minimalist line-art football (soccer ball)
const BallIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={0.75}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 5.5l3.6 2.6-1.4 4.2h-4.4L8.4 8.1 12 5.5z" />
    <path d="M12 12.3v3.8M9.8 12.3l-3.3 2.8M14.2 12.3l3.3 2.8M8.4 8.1L4.6 7.2M15.6 8.1l3.8-.9M6.5 18.4l3.3-2.8M17.5 18.4l-3.3-2.8" />
  </svg>
)

// Large outline icons for the feature carousel
const ClockCarouselIcon = ({ className, style }) => (
  <svg className={className} style={style} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7v5l3 2" />
  </svg>
)

const TargetCarouselIcon = ({ className, style }) => (
  <svg className={className} style={style} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
    <circle cx="12" cy="12" r="5" strokeWidth={1.5} />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
)

const StarCarouselIcon = ({ className, style }) => (
  <svg className={className} style={style} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.3l-5.3 2.8 1-5.8-4.2-4.1 5.9-.9L12 3z" />
  </svg>
)

// Colorful flat football-player illustration, for dark backgrounds
const PlayerIllustration = ({ className }) => (
  <svg className={className} viewBox="0 0 280 320" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Soft backdrop */}
    <circle cx="140" cy="152" r="120" fill="#FFFFFF" fillOpacity="0.06" />
    <circle cx="140" cy="152" r="120" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="3 9" />
    {/* Accent dots */}
    <circle cx="34" cy="92" r="6" fill="#FFC94D" />
    <circle cx="250" cy="72" r="5" fill="#FF8A65" />
    <circle cx="246" cy="206" r="7" fill="#A8E6CF" />
    <path d="M38 208h12M44 202v12" stroke="#A8E6CF" strokeWidth="2.5" strokeLinecap="round" />

    {/* Neck */}
    <rect x="125" y="84" width="14" height="16" fill="#E3B088" />
    {/* Arms (skin) */}
    <rect x="96" y="106" width="15" height="64" rx="7.5" fill="#F2C29B" />
    <rect x="153" y="106" width="15" height="64" rx="7.5" fill="#F2C29B" />
    {/* Jersey */}
    <path d="M106 106c6-9 16-14 26-14s20 5 26 14l7 66c1 7-4 12-11 12h-44c-7 0-12-5-11-12z" fill="#FFC94D" />
    {/* Sleeve caps */}
    <path d="M106 106l-3 22 16 4 6-22z" fill="#F4B430" />
    <path d="M158 106l3 22-16 4-6-22z" fill="#F4B430" />
    {/* Jersey number */}
    <text x="132" y="152" fontSize="30" fill="#FFFFFF" textAnchor="middle" fontWeight="700" fontFamily="Arial, sans-serif">9</text>
    {/* Shorts */}
    <path d="M112 184h40l4 30h-16l-8-18-8 18h-16z" fill="#F5F1E8" />
    {/* Legs (skin) */}
    <rect x="114" y="212" width="14" height="58" rx="7" fill="#F2C29B" />
    <rect x="136" y="212" width="14" height="58" rx="7" fill="#F2C29B" />
    {/* Socks */}
    <rect x="114" y="250" width="14" height="20" rx="4" fill="#1D9E75" />
    <rect x="136" y="250" width="14" height="20" rx="4" fill="#1D9E75" />
    {/* Shoes */}
    <path d="M110 270h20c5 0 6 8 0 8h-26c-2 0-1-8 6-8z" fill="#263B4D" />
    <path d="M132 270h20c6 0 6 8 0 8h-26c-2 0-1-8 6-8z" fill="#263B4D" />
    {/* Ball at feet */}
    <circle cx="180" cy="286" r="22" fill="#FFFFFF" stroke="#263B4D" strokeWidth="2" />
    <path d="M180 274l7 5-3 9h-8l-3-9z" fill="#263B4D" />
    <path d="M187 279l9 2M173 279l-9 2M177 297l-6 6M183 297l6 6" stroke="#263B4D" strokeWidth="1.5" />

    {/* Head */}
    <circle cx="132" cy="66" r="24" fill="#F2C29B" />
    {/* Hair */}
    <path d="M109 63c-1-18 11-29 23-29s24 11 23 29c-5-10-13-14-23-14s-18 4-23 14z" fill="#263B4D" />
  </svg>
)

// Minimalist line-art pitch (half-field with center circle)
const PitchIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={0.6}>
    <rect x="2" y="2" width="96" height="96" rx="2" />
    <line x1="2" y1="50" x2="98" y2="50" />
    <circle cx="50" cy="50" r="14" />
    <circle cx="50" cy="50" r="0.8" fill="currentColor" />
    <rect x="30" y="2" width="40" height="16" />
    <rect x="30" y="82" width="40" height="16" />
    <path d="M40 18a10 10 0 0020 0" />
    <path d="M40 82a10 10 0 0020 0" />
  </svg>
)

const roleCards = [
  { labelKey: 'lp_role_athlete', benefitKey: 'lp_role_athlete_b', icon: AthleteIcon, page: 'onboarding-athlete' },
  { labelKey: 'lp_role_rep', benefitKey: 'lp_role_rep_b', icon: RepresentativeIcon, page: 'onboarding-representante' },
  { labelKey: 'lp_role_club', benefitKey: 'lp_role_club_b', icon: ClubIcon, page: 'onboarding-club' },
]

const countries = [
  { flag: '🇨🇴', name: 'Colombia' },
  { flag: '🇲🇽', name: 'México' },
  { flag: '🇪🇸', name: 'España' },
  { flag: '🇦🇷', name: 'Argentina' },
  { flag: '🇵🇪', name: 'Perú' },
  { flag: '🇧🇷', name: 'Brasil' },
  { flag: '🇨🇱', name: 'Chile' },
  { flag: '🇺🇾', name: 'Uruguay' },
  { flag: '🇺🇸', name: 'Estados Unidos' },
  { flag: '🇪🇨', name: 'Ecuador' },
  { flag: '🇻🇪', name: 'Venezuela' },
  { flag: '🇵🇾', name: 'Paraguay' },
  { flag: '🇧🇴', name: 'Bolivia' },
]

const stats = [
  { value: '265M', labelKey: 'lp_stat1', source: 'FIFA Big Count, 2006' },
  { value: '27M', labelKey: 'lp_stat2', source: 'FIFA Big Count, 2006' },
  { value: '95%', labelKey: 'lp_stat3', source: 'University of Essex, 2024' },
]

const carouselSlides = [
  { icon: ClockCarouselIcon, titleKey: 'lp_car1_t', descKey: 'lp_car1_d' },
  { icon: TargetCarouselIcon, titleKey: 'lp_car2_t', descKey: 'lp_car2_d' },
  { icon: StarCarouselIcon, titleKey: 'lp_car3_t', descKey: 'lp_car3_d' },
]

function FeatureCarousel() {
  const { t } = useLang()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % carouselSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setIndex((i) => (i - 1 + carouselSlides.length) % carouselSlides.length)
  const next = () => setIndex((i) => (i + 1) % carouselSlides.length)

  return (
    <div className="relative bg-white border border-gray-200 rounded-3xl p-6 sm:p-12 w-full">
      <div className="overflow-hidden">
        <div
          className="flex w-full transition-transform ease-out"
          style={{ transform: `translateX(-${index * 100}%)`, transitionDuration: '300ms' }}
        >
          {carouselSlides.map(({ icon: Icon, titleKey, descKey }) => (
            <div key={titleKey} className="w-full flex-shrink-0 flex flex-col sm:flex-row items-center sm:items-center gap-8 px-0 sm:px-10">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#E8F5F0' }}
              >
                <Icon className="w-10 h-10" style={{ color: '#1D9E75' }} />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="font-bold text-gray-900 text-[18px] mb-2">{t(titleKey)}</h3>
                <p className="text-[#666] text-base leading-relaxed">{t(descKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Anterior"
        className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition-colors"
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        aria-label="Siguiente"
        className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition-colors"
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-10">
        {carouselSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Ir a la diapositiva ${i + 1}`}
            className="w-2.5 h-2.5 rounded-full transition-colors"
            style={{ backgroundColor: i === index ? '#1D9E75' : '#E5E7EB' }}
          />
        ))}
      </div>
    </div>
  )
}

const steps = [
  { number: '1', titleKey: 'lp_step1_t', descKey: 'lp_step1_d' },
  { number: '2', titleKey: 'lp_step2_t', descKey: 'lp_step2_d' },
  { number: '3', titleKey: 'lp_step3_t', descKey: 'lp_step3_d' },
]

const painPoints = ['lp_pain1', 'lp_pain2', 'lp_pain3', 'lp_pain4']
const solutions = ['lp_sol1', 'lp_sol2', 'lp_sol3', 'lp_sol4']

const waitlistRoles = [
  { v: 'atleta', k: 'lp_role_atleta' },
  { v: 'representante', k: 'lp_role_representante' },
  { v: 'club', k: 'lp_role_club_w' },
]

function WaitlistSection() {
  const { t } = useLang()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('atleta')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  const shareUrl = 'https://wa.me/?text=Acabo%20de%20unirme%20a%20ScoutField%2C%20la%20plataforma%20para%20jugadores%20de%20f%C3%BAtbol.%20%C3%9Anete%20aqu%C3%AD%3A%20https%3A%2F%2Fscoutfield.vercel.app'

  return (
    <section id="waitlist" className="py-20" style={{ backgroundColor: '#F0FBF6' }}>
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-extrabold text-gray-900 mb-3 tracking-tight" style={{ fontSize: '32px' }}>{t('lp_wl_h2')}</h2>
        <p className="mb-8" style={{ fontSize: '18px', color: '#555' }}>{t('lp_wl_sub')}</p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-[500px] mx-auto">
            <input
              type="email"
              required
              placeholder={t('lp_wl_email')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full flex-1 px-4 py-2.5 rounded border border-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full sm:w-auto px-4 py-2.5 rounded border border-gray-200 text-sm text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400"
            >
              {waitlistRoles.map((r) => <option key={r.v} value={r.v}>{t(r.k)}</option>)}
            </select>
            <button
              type="submit"
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-2.5 rounded transition-colors text-sm flex-shrink-0"
            >
              {t('lp_wl_submit')}
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center gap-5 max-w-[500px] mx-auto">
            <p className="text-gray-700 text-base">
              {t('lp_wl_success')}
            </p>
            <a
              href={shareUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-white font-semibold transition-colors"
              style={{ backgroundColor: '#25D366', borderRadius: '99px', padding: '12px 24px' }}
            >
              <WhatsAppIcon />
              {t('lp_wl_share')}
            </a>
          </div>
        )}
      </div>
    </section>
  )
}

export default function LandingPage({ setPage }) {
  const { t } = useLang()
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative border-b border-gray-100 bg-white overflow-hidden">
        <BallIcon className="hidden sm:block absolute -top-16 -right-16 w-72 h-72 text-primary-50" />
        <PitchIcon className="hidden lg:block absolute bottom-0 left-0 w-56 h-56 text-gray-100 -translate-x-1/3 translate-y-1/4" />
        <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div className="max-w-xl">
              <p className="text-primary-600 font-semibold text-sm mb-4 uppercase tracking-wide">
                {t('lp_eyebrow')}
              </p>
              <h1 className="text-[36px] sm:text-[56px] font-extrabold text-gray-900 leading-[1.1] mb-6 tracking-tight">
                {t('lp_title1')}<br />{t('lp_title2')}
              </h1>
              <p className="text-base text-[#666] leading-relaxed max-w-xl">
                {t('lp_subtitle')}
              </p>
            </div>

            {/* Profile card mockup */}
            <div className="hidden lg:flex justify-center">
              <div className="w-full max-w-sm bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
                <div className="h-16 bg-gradient-to-r from-primary-500 to-primary-700" />
                <div className="px-5 pb-5 -mt-8">
                  <div className="w-16 h-16 rounded-full bg-gray-200 border-4 border-white flex items-center justify-center text-gray-400">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
                    </svg>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      <p className="font-bold text-gray-900">Carlos Mendoza</p>
                      <p className="text-sm text-gray-400">Portero · Bogotá, Colombia</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                      Disponible
                    </span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Trayectoria</p>
                    <p className="text-sm text-gray-700">Deportivo Fontibón</p>
                    <p className="text-sm text-gray-400">Racing Club inferiores</p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3 text-center">
                    <div className="bg-gray-50 rounded-lg py-2.5">
                      <p className="text-lg font-bold text-gray-900">28</p>
                      <p className="text-xs text-gray-400">Partidos</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg py-2.5">
                      <p className="text-lg font-bold text-gray-900">14</p>
                      <p className="text-xs text-gray-400">Porterías imbatidas</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="relative h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                      <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-sm">
                        <svg className="w-4 h-4 text-primary-600" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span className="absolute bottom-2 left-2 text-xs text-gray-500 bg-white/80 px-2 py-0.5 rounded">Highlights 2025</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {roleCards.map(({ labelKey, icon: Icon, benefitKey, page: p }) => (
              <div
                key={p}
                className="group p-6 rounded-xl border border-gray-200 bg-white flex flex-col h-full transition-all duration-200 hover:border-primary-600 hover:bg-primary-50 hover:scale-105 hover:shadow-lg hover:-translate-y-1 hover:z-10"
              >
                <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center mb-4 mx-auto">
                  <Icon />
                </div>
                <h3 className="font-bold text-[18px] mb-2 text-center text-gray-900 transition-colors group-hover:text-primary-700">
                  {t(labelKey)}
                </h3>
                <p className="text-base text-[#666] leading-relaxed mb-6 flex-1 text-center">{t(benefitKey)}</p>
                <button
                  onClick={() => setPage(p)}
                  className="w-full py-2.5 rounded font-semibold text-sm transition-colors border border-gray-300 text-gray-700 group-hover:bg-primary-600 group-hover:border-primary-600 group-hover:text-white"
                >
                  {t('lp_register')}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Trust line */}
        <div className="relative border-t border-gray-100 bg-gray-50 py-20">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-[12px] font-semibold text-gray-400 uppercase mb-6" style={{ letterSpacing: '2px' }}>
              {t('lp_trust')}
            </p>
            <div className="flex flex-nowrap justify-center gap-[20px] overflow-x-auto pb-2">
              {countries.map(({ flag, name }) => (
                <div key={name} className="flex flex-col items-center gap-2 flex-shrink-0">
                  <span style={{ fontSize: '28px' }}>{flag}</span>
                  <span style={{ fontSize: '11px', color: '#888' }} className="font-semibold">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-20 bg-primary-700 overflow-hidden">
        <BallIcon className="hidden sm:block absolute -top-12 -left-12 w-64 h-64 text-white/5" />
        <BallIcon className="hidden sm:block absolute -bottom-20 -right-16 w-72 h-72 text-white/5" />
        <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3">
            <h2 className="font-bold text-white mb-12 text-center tracking-tight max-w-2xl mx-auto" style={{ fontSize: '36px' }}>
              {t('lp_stats_h2')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
              {stats.map(({ value, labelKey, source }) => (
                <div key={source + value} className="flex flex-col h-full">
                  <p className="font-extrabold text-white mb-3 tracking-tight text-center" style={{ fontSize: '56px' }}>{value}</p>
                  <p className="leading-relaxed mb-3 text-justify flex-1" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>{t(labelKey)}</p>
                  <p className="text-primary-200 text-xs tracking-wide text-left whitespace-nowrap">{source}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <a
                href="#waitlist"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-block font-semibold transition-colors"
                style={{ backgroundColor: '#FFFFFF', color: '#1D9E75', borderRadius: '99px', padding: '14px 32px', fontSize: '16px' }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f0f0f0')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#FFFFFF')}
              >
                {t('lp_cta')}
              </a>
            </div>
          </div>
          <div className="hidden lg:flex lg:col-span-2 justify-center">
            <PlayerIllustration className="w-[280px] h-[320px]" />
          </div>
        </div>
      </section>

      {/* Why ScoutField */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[28px] sm:text-[36px] font-extrabold text-gray-900 leading-tight mb-3 tracking-tight text-center">
            {t('lp_why_h2')}
          </h2>
          <p className="text-[#666] text-base mb-14 max-w-[600px] mx-auto text-center">
            {t('lp_why_sub')}
          </p>
          <FeatureCarousel />
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[28px] sm:text-[36px] font-extrabold text-gray-900 mb-12 tracking-tight text-center">{t('lp_how_h2')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {steps.map(({ number, titleKey, descKey }, i) => (
              <div key={number} className="relative">
                <div className="w-10 h-10 rounded-full bg-primary-600 text-white font-bold flex items-center justify-center mb-4 mx-auto">
                  {number}
                </div>
                <h3 className="font-bold text-[18px] text-gray-900 mb-2 text-center">{t(titleKey)}</h3>
                <p className="text-[#666] text-base leading-relaxed text-center">{t(descKey)}</p>
                {i < steps.length - 1 && (
                  <>
                    <div className="hidden sm:block absolute top-5 left-[calc(100%-1rem)] w-[calc(100%-2.5rem)] border-t border-dashed border-gray-300" />
                    <BallIcon className="hidden sm:block absolute top-3.5 left-[calc(100%+1rem)] w-3 h-3 text-gray-300" />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="relative py-20 bg-white border-b border-gray-100 overflow-hidden">
        <PitchIcon className="hidden lg:block absolute top-0 right-0 w-48 h-48 text-gray-50 translate-x-1/4 -translate-y-1/4" />
        <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[28px] sm:text-[36px] font-extrabold text-gray-900 mb-12 tracking-tight text-center">
            {t('lp_problem_h2')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 text-lg mb-4">{t('lp_sinSF')}</h3>
              <ul className="space-y-3">
                {painPoints.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[#666] text-base">
                    <span className="text-gray-400 mt-0.5">✕</span>
                    {t(p)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-primary-50 border border-primary-200 rounded-xl p-6">
              <h3 className="font-bold text-primary-700 text-lg mb-4">{t('lp_conSF')}</h3>
              <ul className="space-y-3">
                {solutions.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-gray-700 text-base">
                    <span className="text-primary-600 mt-0.5">✓</span>
                    {t(s)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <WaitlistSection />

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-primary-600 rounded flex items-center justify-center">
                  <span className="text-white font-bold text-xs">SF</span>
                </div>
                <span className="font-bold text-gray-900 text-sm">Scout<span className="text-primary-600">Field</span></span>
              </div>
              <p className="text-xs text-gray-400 max-w-xs">
                {t('lp_foot_tagline')}
              </p>
            </div>
            <div className="flex gap-12">
              {[
                { title: t('lp_foot_producto'), links: [{ label: t('lp_foot_precios'), page: 'precios' }, { label: t('lp_foot_blog') }, { label: t('lp_foot_updates') }] },
                { title: t('lp_foot_empresa'), links: [{ label: t('lp_foot_about') }, { label: t('lp_foot_jobs') }, { label: t('lp_foot_contact') }] },
                { title: t('lp_foot_legal'), links: [{ label: t('lp_foot_privacy') }, { label: t('lp_foot_terms') }] },
              ].map(({ title, links }) => (
                <div key={title}>
                  <h4 className="font-semibold text-gray-700 mb-3 text-xs uppercase tracking-wide">{title}</h4>
                  <ul className="space-y-2">
                    {links.map(({ label, page: p }) => (
                      <li key={label}>
                        {p ? (
                          <button onClick={() => setPage(p)} className="text-xs text-gray-400 hover:text-gray-700 transition-colors">{label}</button>
                        ) : (
                          <a href="#" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">{label}</a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-gray-100 pt-6 text-xs text-gray-400">
            {t('lp_foot_rights')}
          </div>
        </div>
      </footer>
    </div>
  )
}

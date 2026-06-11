const CheckIcon = () => (
  <svg className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
)

const LockIcon = () => (
  <svg className="w-4 h-4 text-gray-300 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
)

const features = [
  { title: 'Perfil profesional', desc: 'Posición, trayectoria, estadísticas y video en un solo lugar.' },
  { title: 'Búsqueda por filtros', desc: 'Posición, ciudad, nivel competitivo y disponibilidad.' },
  { title: 'Catálogos de representantes', desc: 'Enlace compartible con la cartera completa de jugadores.' },
  { title: 'Mensajería directa', desc: 'Clubs y representantes se contactan sin intermediarios.' },
  { title: 'Convocatorias abiertas', desc: 'Los clubs publican pruebas; los jugadores se postulan en un clic.' },
  { title: 'Mercado hispanohablante', desc: 'Colombia, México, Argentina, Perú, Venezuela y más.' },
]

const plans = [
  {
    name: 'Atleta',
    tagline: 'Para jugadores que quieren ser encontrados',
    price: 'Gratis',
    priceNote: 'siempre, sin límites',
    highlight: false,
    cta: 'Crear perfil',
    ctaStyle: 'border border-gray-300 text-gray-700 hover:bg-gray-50',
    free: [
      'Perfil con posición, bio y trayectoria',
      'Video desde YouTube o Vimeo',
      'Toggle de disponibilidad',
      'Recibir mensajes de clubs',
      'Postularse a convocatorias',
    ],
    locked: [],
  },
  {
    name: 'Representante',
    tagline: 'Para agentes y representantes de jugadores',
    price: 'Gratis',
    priceNote: 'roster ilimitado durante el lanzamiento',
    upsell: 'Desde $8 USD/mes próximamente',
    highlight: true,
    cta: 'Empezar gratis',
    ctaStyle: 'bg-primary-600 hover:bg-primary-700 text-white',
    free: [
      'Roster ilimitado de jugadores',
      'Catálogo compartible básico',
      'Recibir mensajes y conexiones de clubs',
    ],
    locked: [
      'Analíticas de visitas al catálogo',
      'Enlace de catálogo personalizado',
      'Soporte prioritario',
    ],
  },
  {
    name: 'Club',
    tagline: 'Para directores técnicos y captadores',
    price: 'Gratis',
    priceNote: 'contactos ilimitados durante el lanzamiento',
    upsell: 'Desde $14 USD/mes próximamente',
    highlight: false,
    cta: 'Empezar gratis',
    ctaStyle: 'border border-gray-300 text-gray-700 hover:bg-gray-50',
    free: [
      'Búsqueda ilimitada de atletas',
      'Filtros por posición, ciudad y nivel',
      'Contactos y conexiones ilimitados',
      'Publicar convocatorias',
    ],
    locked: [
      'Listas de candidatos guardadas',
      'Acceso a historial de perfiles',
      'Soporte prioritario',
    ],
  },
]

const testimonials = [
  {
    name: 'Andrés Ruiz',
    role: 'Director deportivo · Club Atlético Peñarol',
    text: 'ScoutField nos ahorró meses de búsqueda. Encontramos tres laterales en una semana con exactamente el perfil que necesitábamos.',
    avatar: 'AR',
  },
  {
    name: 'Ximena Torres',
    role: 'Representante de jugadores · Ciudad de México',
    text: 'Mi catálogo digital lo comparto con clubs de tres países. Mis jugadores consiguieron pruebas en menos de un mes de estar en la plataforma.',
    avatar: 'XT',
  },
  {
    name: 'Carlos Mendoza',
    role: 'Portero · Bogotá, Colombia',
    text: 'Antes mandaba mi CV por WhatsApp. Ahora tengo un perfil completo con mi trayectoria y video. Recibí dos ofertas en mi primer mes.',
    avatar: 'CM',
  },
]

export default function LandingPage({ setPage }) {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="border-b border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-primary-600 font-medium text-sm mb-4 uppercase tracking-wide">
              La red profesional del fútbol latinoamericano
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-5">
              El perfil que conecta atletas con clubs en toda Latinoamérica
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-10 max-w-xl">
              ScoutField es donde jugadores, representantes y clubs del fútbol hispanohablante se descubren y se conectan. Gratis para empezar.
            </p>

            {/* CTA cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
              {[
                { label: 'Soy atleta',        sub: 'Siempre gratis',           page: 'onboarding-athlete',        primary: false },
                { label: 'Soy representante', sub: 'Gratis · roster ilimitado', page: 'onboarding-representante',  primary: true  },
                { label: 'Soy un club',       sub: 'Gratis · contactos ilimitados', page: 'onboarding-club',           primary: false },
              ].map(({ label, sub, page: p, primary }) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`text-left p-4 rounded-lg border transition-colors group ${
                    primary
                      ? 'border-primary-600 bg-primary-50 hover:bg-primary-100'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className={`font-semibold text-sm mb-1 ${primary ? 'text-primary-700' : 'text-gray-800'}`}>
                    {label}
                  </div>
                  <div className="text-xs text-gray-400">{sub}</div>
                  <div className={`text-xs font-semibold mt-2 ${primary ? 'text-primary-600' : 'text-gray-500'} group-hover:underline`}>
                    Registrarse →
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="border-t border-gray-100 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap gap-x-8 gap-y-1 text-sm text-gray-500">
              <span><span className="font-semibold text-gray-700">24.800+</span> atletas registrados</span>
              <span><span className="font-semibold text-gray-700">1.200+</span> clubs activos</span>
              <span><span className="font-semibold text-gray-700">340</span> representantes</span>
              <span><span className="font-semibold text-gray-700">12 países</span> de Latinoamérica</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Por qué ScoutField</h2>
          <p className="text-gray-500 text-sm mb-10">Una plataforma pensada para el fútbol profesional y semiprofesional hispanohablante.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ title, desc }) => (
              <div key={title} className="flex gap-3">
                <div className="w-1 bg-primary-600 rounded-full flex-shrink-0 mt-1" style={{ height: '1rem' }} />
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm mb-1">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-gray-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Planes</h2>
          <p className="text-gray-500 text-sm mb-10">Empieza gratis. Paga solo cuando crezcas.</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-lg border p-6 flex flex-col ${
                  plan.highlight ? 'border-primary-300 ring-1 ring-primary-200' : 'border-gray-200'
                }`}
              >
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-gray-900">{plan.name}</h3>
                    {plan.highlight && (
                      <span className="text-xs font-semibold text-primary-600 bg-primary-50 border border-primary-100 px-2 py-0.5 rounded-full">
                        Más popular
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mb-4">{plan.tagline}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-gray-900">{plan.price}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{plan.priceNote}</p>
                  {plan.upsell && (
                    <p className="text-xs text-primary-600 font-medium mt-1">{plan.upsell}</p>
                  )}
                </div>

                <div className="flex-1 space-y-1.5 mb-6">
                  {plan.free.map((f) => (
                    <div key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckIcon />
                      {f}
                    </div>
                  ))}
                  {plan.locked.length > 0 && (
                    <div className="pt-2 border-t border-gray-100 mt-3 space-y-1.5">
                      {plan.locked.map((f) => (
                        <div key={f} className="flex items-start gap-2 text-sm text-gray-300">
                          <LockIcon />
                          {f}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  className={`w-full py-2.5 rounded font-semibold text-sm transition-colors ${plan.ctaStyle}`}
                  onClick={() =>
                    setPage(plan.name === 'Atleta' ? 'onboarding-athlete' : plan.name === 'Representante' ? 'onboarding-representante' : 'onboarding-club')
                  }
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-10">Lo que dicen nuestros usuarios</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map(({ name, role, text, avatar }) => (
              <div key={name} className="border border-gray-200 rounded-lg p-5 bg-white">
                <p className="text-gray-600 text-sm leading-relaxed mb-5">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                    {avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">{name}</div>
                    <div className="text-gray-400 text-xs">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Empieza gratis hoy
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            Más de 24.000 atletas ya tienen su perfil en ScoutField. No se requiere tarjeta de crédito.
          </p>
          <button
            onClick={() => setPage('onboarding-athlete')}
            className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-2.5 rounded transition-colors text-sm"
          >
            Crear perfil gratis
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-primary-600 rounded flex items-center justify-center">
                  <span className="text-white font-bold text-xs">SF</span>
                </div>
                <span className="font-bold text-gray-900 text-sm">Scout<span className="text-primary-600">Field</span></span>
              </div>
              <p className="text-xs text-gray-400 max-w-xs">
                La plataforma de descubrimiento de talento futbolístico para el mercado hispanohablante.
              </p>
            </div>
            <div className="flex gap-12">
              {[
                { title: 'Producto', links: ['Precios', 'Blog', 'Actualizaciones'] },
                { title: 'Empresa', links: ['Acerca de', 'Empleos', 'Contacto'] },
                { title: 'Legal', links: ['Privacidad', 'Términos'] },
              ].map(({ title, links }) => (
                <div key={title}>
                  <h4 className="font-semibold text-gray-700 mb-3 text-xs uppercase tracking-wide">{title}</h4>
                  <ul className="space-y-2">
                    {links.map((l) => (
                      <li key={l}>
                        <a href="#" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">{l}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-gray-100 pt-6 text-xs text-gray-400">
            © 2026 ScoutField. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  )
}

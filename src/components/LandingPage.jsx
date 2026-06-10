const CheckIcon = () => (
  <svg className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
)

const StarIcon = ({ filled }) => (
  <svg className={`w-4 h-4 ${filled ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

const features = [
  {
    icon: '🔍',
    title: 'Búsqueda Inteligente',
    desc: 'Filtra por posición, ciudad, nivel competitivo y disponibilidad con un solo clic.',
  },
  {
    icon: '📹',
    title: 'Video Showcase',
    desc: 'Los atletas presentan sus mejores jugadas directamente en su perfil.',
  },
  {
    icon: '📋',
    title: 'Catálogos Compartibles',
    desc: 'Los representantes crean catálogos digitales de sus jugadores para clubs y ojeadores.',
  },
  {
    icon: '✉️',
    title: 'Mensajería Directa',
    desc: 'Clubs contactan atletas y representantes sin intermediarios.',
  },
  {
    icon: '🏆',
    title: 'Pruebas y Convocatorias',
    desc: 'Los clubs publican pruebas y los jugadores se postulan desde su perfil.',
  },
  {
    icon: '🌎',
    title: 'Mercado Latinoamericano',
    desc: 'Enfocado en Colombia, México, Argentina, Perú, Venezuela y más.',
  },
]

const plans = [
  {
    name: 'Atleta',
    price: 'Gratis',
    priceNote: 'siempre',
    color: 'border-gray-200',
    badge: null,
    cta: 'Crear Perfil',
    ctaStyle: 'border border-primary-500 text-primary-600 hover:bg-primary-50',
    icon: '⚽',
    features: [
      'Perfil con posición, edad y estado (libre/contrato)',
      'Trayectoria, logros y actuaciones destacadas',
      'Qué buscas: préstamo, rodaje, condiciones',
      'Videos de YouTube/Vimeo y toggle de disponibilidad',
      'Recibir mensajes de clubs y postularse a pruebas',
    ],
  },
  {
    name: 'Representante',
    price: '$19',
    priceNote: 'USD / mes',
    color: 'border-primary-500 ring-2 ring-primary-100',
    badge: 'Más Popular',
    cta: 'Empezar Ahora',
    ctaStyle: 'bg-primary-500 hover:bg-primary-600 text-white',
    icon: '📋',
    features: [
      'Todo lo del plan Atleta',
      'Gestión de hasta 30 jugadores',
      'Catálogo digital compartible',
      'Enlace personalizado del catálogo',
      'Analíticas de visualizaciones',
      'Soporte prioritario',
    ],
  },
  {
    name: 'Club',
    price: '$29',
    priceNote: 'USD / mes',
    color: 'border-gray-200',
    badge: null,
    cta: 'Probar 14 Días',
    ctaStyle: 'bg-gray-900 hover:bg-gray-700 text-white',
    icon: '🏟️',
    features: [
      'Búsqueda avanzada de atletas',
      'Filtros por posición, ciudad y nivel',
      'Publicar convocatorias y pruebas',
      'Mensajes ilimitados',
      'Guardar listas de candidatos',
      'Acceso a base de datos completa',
    ],
  },
]

const testimonials = [
  {
    name: 'Andrés Ruiz',
    role: 'Director deportivo · Club Atlético Peñarol',
    text: 'ScoutField nos ahorró meses de búsqueda. Encontramos tres laterales en una semana con exactamente el perfil que necesitábamos.',
    stars: 5,
    avatar: 'AR',
    color: 'bg-blue-500',
  },
  {
    name: 'Ximena Torres',
    role: 'Representante de jugadores · Ciudad de México',
    text: 'Mi catálogo digital lo comparto con clubs de tres países. Mis jugadores consiguieron pruebas en menos de un mes de estar en la plataforma.',
    stars: 5,
    avatar: 'XT',
    color: 'bg-purple-500',
  },
  {
    name: 'Carlos Mendoza',
    role: 'Portero · Bogotá, Colombia',
    text: 'Antes mandaba mi CV por WhatsApp. Ahora tengo un perfil profesional con mis estadísticas y mi video. Ya recibí dos ofertas de equipos de segunda división.',
    stars: 5,
    avatar: 'CM',
    color: 'bg-primary-500',
  },
]

export default function LandingPage({ setPage }) {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 25% 50%, #1D9E75 0%, transparent 50%), radial-gradient(circle at 75% 20%, #1D9E75 0%, transparent 40%)',
            }}
          />
        </div>
        {/* Floating hexagons */}
        <div className="absolute top-16 right-12 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-8 w-48 h-48 bg-primary-400/10 rounded-full blur-2xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary-500/20 border border-primary-500/30 text-primary-300 text-xs font-semibold px-4 py-2 rounded-full mb-8">
              <span>⚽</span>
              <span>La red profesional del fútbol latinoamericano</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              Conecta el{' '}
              <span className="text-primary-400">talento</span>
              {' '}con la{' '}
              <span className="text-primary-400">oportunidad</span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto mb-12">
              ScoutField es la plataforma donde atletas, representantes y clubs
              del fútbol hispanohablante se encuentran, conectan y crecen juntos.
            </p>

            {/* CTA Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <button
                onClick={() => setPage('athlete')}
                className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary-400/50 rounded-2xl p-5 text-left transition-all duration-200"
              >
                <div className="text-3xl mb-3">⚽</div>
                <div className="text-white font-bold mb-1">Soy Atleta</div>
                <div className="text-gray-400 text-sm mb-3">Crea tu perfil y sé descubierto</div>
                <div className="text-primary-400 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Gratis <span>→</span>
                </div>
              </button>

              <button
                onClick={() => setPage('representante')}
                className="group bg-primary-500/20 hover:bg-primary-500/30 border border-primary-400/40 hover:border-primary-400 rounded-2xl p-5 text-left transition-all duration-200 relative"
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Popular
                </div>
                <div className="text-3xl mb-3">📋</div>
                <div className="text-white font-bold mb-1">Soy Representante</div>
                <div className="text-gray-400 text-sm mb-3">Gestiona tu roster de jugadores</div>
                <div className="text-primary-400 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  $19/mes <span>→</span>
                </div>
              </button>

              <button
                onClick={() => setPage('search')}
                className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary-400/50 rounded-2xl p-5 text-left transition-all duration-200"
              >
                <div className="text-3xl mb-3">🏟️</div>
                <div className="text-white font-bold mb-1">Soy un Club</div>
                <div className="text-gray-400 text-sm mb-3">Busca y ficha el mejor talento</div>
                <div className="text-primary-400 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  $29/mes <span>→</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative border-t border-white/10 bg-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {[
                { value: '24.800+', label: 'Atletas registrados' },
                { value: '1.200+', label: 'Clubs activos' },
                { value: '340+', label: 'Representantes' },
                { value: '12 países', label: 'de Latinoamérica' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="text-2xl font-black text-white">{value}</div>
                  <div className="text-gray-400 text-sm">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-primary-600 font-semibold text-sm uppercase tracking-widest mb-3">
              Por qué ScoutField
            </div>
            <h2 className="text-4xl font-black text-gray-900">
              Todo lo que necesita el fútbol latinoamericano
            </h2>
            <p className="text-gray-500 text-lg mt-4 max-w-xl mx-auto">
              Herramientas diseñadas específicamente para el mercado hispano del fútbol profesional y semiprofesional.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(({ icon, title, desc }) => (
              <div key={title} className="group p-6 rounded-2xl border border-gray-100 hover:border-primary-100 hover:shadow-lg hover:shadow-primary-50 transition-all duration-200 bg-white">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-primary-600 font-semibold text-sm uppercase tracking-widest mb-3">
              Planes y Precios
            </div>
            <h2 className="text-4xl font-black text-gray-900">Elige tu plan</h2>
            <p className="text-gray-500 mt-3">Sin sorpresas. Cancela cuando quieras.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-2xl border-2 ${plan.color} p-8 flex flex-col relative overflow-hidden`}
              >
                {plan.badge && (
                  <div className="absolute top-0 right-6">
                    <div className="bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-b-lg">
                      {plan.badge}
                    </div>
                  </div>
                )}
                <div className="text-3xl mb-3">{plan.icon}</div>
                <h3 className="text-xl font-black text-gray-900 mb-1">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-black text-gray-900">{plan.price}</span>
                </div>
                <div className="text-gray-400 text-sm mb-8">{plan.priceNote}</div>

                <ul className="space-y-3 mb-10 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckIcon />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${plan.ctaStyle}`}
                  onClick={() =>
                    setPage(
                      plan.name === 'Atleta'
                        ? 'athlete'
                        : plan.name === 'Representante'
                        ? 'representante'
                        : 'search'
                    )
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
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-primary-600 font-semibold text-sm uppercase tracking-widest mb-3">
              Testimonios
            </div>
            <h2 className="text-4xl font-black text-gray-900">Lo que dicen en la cancha</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(({ name, role, text, stars, avatar, color }) => (
              <div key={name} className="bg-gray-50 rounded-2xl p-7 border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} filled={i < stars} />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-6">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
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

      {/* CTA Banner */}
      <section className="bg-primary-500 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-white mb-4">
            Tu próxima oportunidad está a un perfil de distancia
          </h2>
          <p className="text-primary-100 text-lg mb-10">
            Únete a más de 24.000 atletas que ya están siendo descubiertos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setPage('athlete')}
              className="bg-white text-primary-600 font-bold px-8 py-4 rounded-xl hover:bg-primary-50 transition-colors shadow-lg"
            >
              Crear Perfil Gratis
            </button>
            <button
              onClick={() => setPage('search')}
              className="bg-primary-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-primary-700 transition-colors border border-primary-400"
            >
              Ver Cómo Funciona
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-primary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-black text-xs">SF</span>
                </div>
                <span className="text-white font-black">Scout<span className="text-primary-400">Field</span></span>
              </div>
              <p className="text-sm leading-relaxed">
                La plataforma de descubrimiento de talento futbolístico para el mercado hispanohablante.
              </p>
            </div>
            {[
              { title: 'Producto', links: ['Cómo funciona', 'Precios', 'Blog', 'Actualizaciones'] },
              { title: 'Empresa', links: ['Acerca de', 'Prensa', 'Empleos', 'Contacto'] },
              { title: 'Legal', links: ['Privacidad', 'Términos', 'Cookies'] },
            ].map(({ title, links }) => (
              <div key={title}>
                <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
                <ul className="space-y-2">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm hover:text-white transition-colors">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2026 ScoutField. Todos los derechos reservados.</p>
            <div className="flex gap-4 text-sm">
              <span>🇨🇴 🇲🇽 🇦🇷 🇵🇪 🇻🇪 🇨🇱 🇪🇨</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

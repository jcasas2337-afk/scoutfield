const CheckIcon = () => (
  <svg className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
)

const features = [
  {
    icon: '🔍',
    title: 'Búsqueda por perfil',
    desc: 'Filtra por posición, ciudad, nivel competitivo y disponibilidad.',
  },
  {
    icon: '📹',
    title: 'Videos en el perfil',
    desc: 'Los atletas adjuntan sus mejores jugadas directamente desde YouTube o Vimeo.',
  },
  {
    icon: '📋',
    title: 'Catálogos de representantes',
    desc: 'Comparte tu cartera de jugadores con un enlace profesional.',
  },
  {
    icon: '✉️',
    title: 'Contacto directo',
    desc: 'Clubs se comunican con atletas y representantes sin intermediarios.',
  },
  {
    icon: '🏆',
    title: 'Convocatorias y pruebas',
    desc: 'Los clubs publican pruebas abiertas; los jugadores se postulan desde su perfil.',
  },
  {
    icon: '🌎',
    title: 'Mercado hispanohablante',
    desc: 'Diseñado para Colombia, México, Argentina, Perú, Venezuela y más.',
  },
]

const plans = [
  {
    name: 'Atleta',
    price: 'Gratis',
    priceNote: 'siempre',
    cta: 'Crear perfil',
    ctaStyle: 'border border-primary-600 text-primary-600 hover:bg-primary-50',
    icon: '⚽',
    features: [
      'Perfil con posición, trayectoria y bio',
      'Enlace de video (YouTube / Vimeo)',
      'Toggle de disponibilidad',
      'Recibir mensajes de clubs',
      'Postularse a convocatorias',
    ],
  },
  {
    name: 'Representante',
    price: '$19',
    priceNote: 'USD / mes',
    badge: 'Más popular',
    cta: 'Empezar ahora',
    ctaStyle: 'bg-primary-600 hover:bg-primary-700 text-white',
    icon: '📋',
    features: [
      'Todo lo del plan Atleta',
      'Gestión de hasta 30 jugadores',
      'Catálogo digital compartible',
      'Enlace personalizado',
      'Analíticas de visitas',
      'Soporte prioritario',
    ],
  },
  {
    name: 'Club',
    price: '$29',
    priceNote: 'USD / mes',
    cta: 'Probar 14 días gratis',
    ctaStyle: 'bg-gray-900 hover:bg-gray-700 text-white',
    icon: '🏟️',
    features: [
      'Búsqueda avanzada de atletas',
      'Filtros por posición, ciudad y nivel',
      'Publicar convocatorias',
      'Mensajes ilimitados',
      'Guardar listas de candidatos',
      'Acceso a la base de datos completa',
    ],
  },
]

const testimonials = [
  {
    name: 'Andrés Ruiz',
    role: 'Director deportivo · Club Atlético Peñarol',
    text: 'ScoutField nos ahorró meses de búsqueda. Encontramos tres laterales en una semana con exactamente el perfil que necesitábamos.',
    avatar: 'AR',
    color: 'bg-blue-600',
  },
  {
    name: 'Ximena Torres',
    role: 'Representante · Ciudad de México',
    text: 'Mi catálogo digital lo comparto con clubs de tres países. Mis jugadores consiguieron pruebas en menos de un mes.',
    avatar: 'XT',
    color: 'bg-purple-600',
  },
  {
    name: 'Carlos Mendoza',
    role: 'Portero · Bogotá, Colombia',
    text: 'Antes mandaba mi CV por WhatsApp. Ahora tengo un perfil profesional. Ya recibí dos ofertas de equipos de segunda división.',
    avatar: 'CM',
    color: 'bg-primary-600',
  },
]

export default function LandingPage({ setPage }) {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-5">
              El perfil profesional que cada futbolista latinoamericano necesita
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-10 max-w-xl">
              ScoutField conecta atletas, representantes y clubs del fútbol hispanohablante en una sola plataforma. Crea tu perfil, comparte tu trayectoria y sé descubierto.
            </p>

            {/* CTA cards */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setPage('athlete')}
                className="flex-1 border border-gray-200 rounded-xl p-5 text-left hover:border-primary-300 hover:bg-gray-50 transition-colors group"
              >
                <div className="text-2xl mb-2">⚽</div>
                <div className="font-semibold text-gray-900 mb-0.5">Soy atleta</div>
                <div className="text-sm text-gray-500 mb-3">Crea tu perfil gratis</div>
                <div className="text-sm font-semibold text-primary-600 group-hover:underline">Registrarse →</div>
              </button>

              <button
                onClick={() => setPage('representante')}
                className="flex-1 border-2 border-primary-600 rounded-xl p-5 text-left hover:bg-primary-50 transition-colors group"
              >
                <div className="text-2xl mb-2">📋</div>
                <div className="font-semibold text-gray-900 mb-0.5">Soy representante</div>
                <div className="text-sm text-gray-500 mb-3">Gestiona tu cartera · $19/mes</div>
                <div className="text-sm font-semibold text-primary-600 group-hover:underline">Empezar ahora →</div>
              </button>

              <button
                onClick={() => setPage('search')}
                className="flex-1 border border-gray-200 rounded-xl p-5 text-left hover:border-gray-300 hover:bg-gray-50 transition-colors group"
              >
                <div className="text-2xl mb-2">🏟️</div>
                <div className="font-semibold text-gray-900 mb-0.5">Soy un club</div>
                <div className="text-sm text-gray-500 mb-3">Busca y ficha talento · $29/mes</div>
                <div className="text-sm font-semibold text-gray-700 group-hover:underline">Probar gratis →</div>
              </button>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="border-t border-gray-100 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="flex flex-wrap gap-x-10 gap-y-2 text-sm text-gray-500">
              <span><strong className="text-gray-800 font-semibold">24.800+</strong> atletas registrados</span>
              <span><strong className="text-gray-800 font-semibold">1.200+</strong> clubs activos</span>
              <span><strong className="text-gray-800 font-semibold">340+</strong> representantes</span>
              <span><strong className="text-gray-800 font-semibold">12 países</strong> de Latinoamérica</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Todo lo que necesita el fútbol latinoamericano
            </h2>
            <p className="text-gray-500 max-w-xl">
              Herramientas diseñadas para el mercado hispano del fútbol profesional y semiprofesional.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-100 border border-gray-100 rounded-xl overflow-hidden">
            {features.map(({ icon, title, desc }) => (
              <div key={title} className="bg-white p-6">
                <div className="text-2xl mb-3">{icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1.5">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Planes y precios</h2>
            <p className="text-gray-500">Sin sorpresas. Cancela cuando quieras.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-xl border p-7 flex flex-col relative ${
                  plan.badge ? 'border-primary-300 shadow-sm' : 'border-gray-200'
                }`}
              >
                {plan.badge && (
                  <div className="absolute top-5 right-5 bg-primary-100 text-primary-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {plan.badge}
                  </div>
                )}
                <div className="text-2xl mb-4">{plan.icon}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                </div>
                <p className="text-gray-400 text-sm mb-7">{plan.priceNote}</p>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckIcon />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-colors ${plan.ctaStyle}`}
                  onClick={() =>
                    setPage(
                      plan.name === 'Atleta' ? 'athlete'
                      : plan.name === 'Representante' ? 'representante'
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
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-12">Lo que dicen nuestros usuarios</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, text, avatar, color }) => (
              <div key={name} className="border border-gray-200 rounded-xl p-6 bg-white">
                <p className="text-gray-700 text-sm leading-relaxed mb-6">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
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

      {/* CTA */}
      <section className="border-t border-gray-100 bg-gray-50 py-20">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Tu próxima oportunidad empieza con un buen perfil
          </h2>
          <p className="text-gray-500 mb-8">
            Únete a más de 24.000 atletas que ya están siendo descubiertos en ScoutField.
          </p>
          <button
            onClick={() => setPage('athlete')}
            className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-sm"
          >
            Crear perfil gratis
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 bg-primary-600 rounded flex items-center justify-center">
                  <span className="text-white font-black text-xs">SF</span>
                </div>
                <span className="font-bold text-gray-900">Scout<span className="text-primary-600">Field</span></span>
              </div>
              <p className="text-xs text-gray-400 max-w-xs">
                La plataforma de descubrimiento de talento futbolístico para el mercado hispanohablante.
              </p>
            </div>
            <div className="flex gap-12 text-sm">
              {[
                { title: 'Producto', links: ['Precios', 'Blog', 'Actualizaciones'] },
                { title: 'Empresa', links: ['Acerca de', 'Empleos', 'Contacto'] },
                { title: 'Legal', links: ['Privacidad', 'Términos'] },
              ].map(({ title, links }) => (
                <div key={title}>
                  <h4 className="font-semibold text-gray-700 mb-3 text-xs uppercase tracking-wide">{title}</h4>
                  <ul className="space-y-2">
                    {links.map((l) => (
                      <li key={l}><a href="#" className="text-gray-400 hover:text-gray-700 transition-colors text-xs">{l}</a></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-gray-100 mt-8 pt-6 text-xs text-gray-400">
            © 2026 ScoutField. Todos los derechos reservados. · 🇨🇴 🇲🇽 🇦🇷 🇵🇪 🇻🇪 🇨🇱 🇪🇨
          </div>
        </div>
      </footer>
    </div>
  )
}

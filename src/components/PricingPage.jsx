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

export default function PricingPage({ setPage }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Planes</h1>
          <p className="text-gray-500 text-sm">Empieza gratis. Paga solo cuando crezcas.</p>
        </div>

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

        <div className="text-center mt-10">
          <button onClick={() => setPage('landing')} className="text-sm text-gray-400 hover:text-gray-600 underline">
            ← Volver al inicio
          </button>
        </div>
      </div>
    </div>
  )
}

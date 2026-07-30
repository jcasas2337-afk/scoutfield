import { useState } from 'react'

const PlayerIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4a3 3 0 100 6 3 3 0 000-6zM5.5 20l2-7 3-1.5M18.5 20l-2-7-3-1.5m-2 0l-1.5 3 1.5 5.5m0-8.5l1.5 3-1.5 5.5" />
  </svg>
)

const ClubIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3l7 3v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.5 12l1.8 1.8L14.5 10" />
  </svg>
)

const LockIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
)

const feedPreview = [
  {
    initials: 'CM',
    name: 'Carlos Mendoza',
    sub: 'Portero · Buscando club · Bogotá, Colombia',
    body: 'Disponible para prueba o préstamo desde julio. Disponibilidad para viajar y reubicarme. 🧤',
  },
  {
    initials: 'FS',
    name: 'FC Santa Fe',
    sub: 'Club · Bogotá, Colombia',
    body: 'Convocatoria abierta: buscamos delanteros Sub-23 para pruebas este mes. ¡Postúlate!',
  },
  {
    initials: 'MG',
    name: 'Mateo Gutiérrez',
    sub: 'Delantero · Buenos Aires, Argentina',
    body: 'Subí mi nuevo video de highlights de la temporada 2025. ¡Échenle un vistazo! 🎥⚽',
  },
]

const roles = [
  {
    key: 'player',
    icon: PlayerIcon,
    title: 'Busco club o representante',
    desc: 'Soy jugador y quiero crear mi perfil para ser descubierto.',
    onboarding: 'onboarding-athlete',
  },
  {
    key: 'club',
    icon: ClubIcon,
    title: 'Busco jugadores',
    desc: 'Soy club o representante y quiero encontrar talento.',
    onboarding: 'onboarding-club',
  },
]

export default function GatePage({ setPage, onLogin }) {
  const [role, setRole] = useState(null)

  const selectedRole = roles.find((r) => r.key === role)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Minimal header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center">
          <button onClick={() => setPage('landing')} className="flex items-center gap-2 focus:outline-none">
            <div className="w-7 h-7 bg-primary-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">SF</span>
            </div>
            <span className="font-bold text-gray-900 text-base">
              Scout<span className="text-primary-600">Field</span>
            </span>
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Encuentra tu próximo paso en el fútbol</h1>
          <p className="text-gray-500 text-sm">Inicia sesión o crea una cuenta para buscar perfiles, conectar y mensajear.</p>
        </div>

        {/* Role selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-10">
          {roles.map(({ key, icon: Icon, title, desc }) => (
            <button
              key={key}
              onClick={() => setRole(key)}
              className={`text-left p-5 rounded-lg border transition-colors ${
                role === key ? 'border-primary-600 bg-primary-50' : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className={`w-11 h-11 rounded-lg flex items-center justify-center mb-3 ${
                role === key ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                <Icon />
              </div>
              <div className={`font-bold text-sm mb-1 ${role === key ? 'text-primary-700' : 'text-gray-900'}`}>{title}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </button>
          ))}
        </div>

        {/* Login / signup */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-2xl mx-auto mb-14">
          <button
            onClick={() => onLogin(role)}
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-2.5 rounded transition-colors text-sm"
          >
            Iniciar sesión
          </button>
          <button
            onClick={() => setPage(selectedRole ? selectedRole.onboarding : 'onboarding-athlete')}
            className="flex-1 border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-6 py-2.5 rounded transition-colors text-sm"
          >
            Crear cuenta gratis
          </button>
        </div>

        {/* Feed preview */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-center font-semibold text-gray-900 mb-1">Esto es lo que encontrarás en tu feed</h2>
          <p className="text-center text-gray-400 text-sm mb-6">Jugadores buscando club, convocatorias de clubes y videos destacados.</p>

          <div className="relative space-y-3">
            {feedPreview.map(({ initials, name, sub, body }) => (
              <div key={name} className="bg-white border border-gray-200 rounded-lg p-4 flex gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                  {initials}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-sm">{name}</p>
                  <p className="text-xs text-gray-400 mb-1.5">{sub}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}

            {/* Lock overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/90 to-transparent flex flex-col items-center justify-end pb-4 pt-12 gap-2">
              <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 shadow-sm">
                <LockIcon />
              </div>
              <p className="text-sm font-medium text-gray-700">Inicia sesión para ver tu feed completo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

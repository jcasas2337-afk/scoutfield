import { useState } from 'react'

const experiences = [
  {
    club: 'Deportivo Fontibón FC',
    league: 'Liga Bogotá — División A',
    period: '2023 – Presente',
    duration: '2 años',
    desc: 'Titular indiscutido. 28 partidos, 14 porterías imbatidas. Ascenso a División A en 2024.',
    dot: 'bg-primary-500',
  },
  {
    club: 'Atlético Bosa',
    league: 'Liga Bogotá — División B',
    period: '2021 – 2023',
    duration: '2 años',
    desc: '45 partidos como portero titular. Finalista Copa Bogotá 2022, atajé 2 penales en semifinal.',
    dot: 'bg-gray-300',
  },
  {
    club: 'Escuela Carlos Sánchez',
    league: 'Categoría Sub-20',
    period: '2019 – 2021',
    duration: '2 años',
    desc: 'Formación en categorías inferiores. Capitán del equipo Sub-20 en la temporada final.',
    dot: 'bg-gray-300',
  },
]

const highlights = [
  'Campeón y ascenso con Deportivo Fontibón FC (2024)',
  '14 porterías imbatidas en la temporada 2025',
  'Participación en torneos regionales de Bogotá',
  'Semifinal Copa Bogotá 2022 — atajé 2 penales en la tanda',
]

export default function AthleteProfile({ setPage }) {
  const [available, setAvailable] = useState(true)
  const [msgSent, setMsgSent] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)

  const handleMsg = () => {
    setMsgSent(true)
    setTimeout(() => setMsgSent(false), 3000)
  }

  const handleCopy = () => {
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2500)
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Cover strip */}
      <div className="h-36 bg-gradient-to-r from-primary-600 to-primary-500" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-16 space-y-4">

        {/* Profile card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-end gap-4">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-full border-4 border-white bg-primary-600 flex items-center justify-center text-white text-2xl font-black shadow-sm flex-shrink-0 -mt-12">
                CM
              </div>
              <div className="pb-1">
                {/* Availability badge */}
                <div className="mb-2">
                  {available ? (
                    <span className="inline-flex items-center gap-1.5 bg-primary-50 text-primary-700 border border-primary-200 text-xs font-semibold px-3 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500 inline-block" />
                      Disponible
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-500 border border-gray-200 text-xs font-semibold px-3 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
                      No disponible
                    </span>
                  )}
                </div>
                <h1 className="text-xl font-bold text-gray-900">Carlos Mendoza</h1>
                <p className="text-gray-500 text-sm">Portero · 21 años · 🇨🇴 Bogotá, Colombia</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:mt-8 flex-wrap">
              <button
                onClick={() => setAvailable(!available)}
                className="text-xs font-medium border border-gray-300 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {available ? 'Marcar no disponible' : 'Marcar disponible'}
              </button>
              <button
                onClick={handleMsg}
                className={`text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${
                  msgSent
                    ? 'bg-primary-50 text-primary-700 border border-primary-200'
                    : 'bg-primary-600 hover:bg-primary-700 text-white'
                }`}
              >
                {msgSent ? '✓ Mensaje enviado' : 'Contactar'}
              </button>
            </div>
          </div>

          {/* Quick info pills */}
          <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-gray-100 text-xs text-gray-500">
            <span className="bg-gray-100 px-3 py-1 rounded-full">Semiprofesional</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">Pie derecho</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">1,86 m · 80 kg</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">Sin contrato</span>
            <span className="bg-gray-100 px-3 py-1 rounded-full">🇨🇴 Pasaporte colombiano</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-4">

            {/* Acerca de */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4">Acerca de mí</h2>
              <p className="text-gray-700 text-sm leading-relaxed">
                Soy portero con 6 años de experiencia en ligas de Bogotá. Me caracterizo por mis reflejos rápidos, buena salida al balón y comunicación constante con la defensa. He sido titular en más de 100 partidos y fui parte del equipo campeón que ascendió a División A en 2024.
              </p>
              <p className="text-gray-700 text-sm leading-relaxed mt-3">
                Busco dar el salto al fútbol profesional o semiprofesional fuera de Bogotá. Estoy disponible para prueba o préstamo a partir de julio 2026. No tengo inconveniente en relocalizarme.
              </p>
            </div>

            {/* Lo que busco */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4">Lo que busco</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                {[
                  { label: 'Tipo de vinculación', value: 'Préstamo o prueba' },
                  { label: 'Objetivo', value: 'Rodaje y minutos de juego' },
                  { label: 'Disponibilidad', value: 'Inmediata (julio 2026)' },
                  { label: 'Condiciones económicas', value: 'Sin cargo de transferencia' },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">{label}</p>
                    <p className="text-gray-800 font-medium">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4">Estadísticas</h2>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <div className="text-2xl font-bold text-gray-900">105</div>
                  <div className="text-xs text-gray-500 mt-1">Partidos jugados</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <div className="text-2xl font-bold text-gray-900">14</div>
                  <div className="text-xs text-gray-500 mt-1">Porterías imbatidas</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <div className="text-2xl font-bold text-gray-900">6</div>
                  <div className="text-xs text-gray-500 mt-1">Temporadas activas</div>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3">Temporada de referencia: Liga Bogotá 2025</p>
            </div>

            {/* Experience */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-5">Trayectoria</h2>
              <div className="space-y-6">
                {experiences.map(({ club, league, period, duration, desc, dot }, i) => (
                  <div key={club} className="flex gap-4">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className={`w-10 h-10 rounded-full ${dot === 'bg-primary-500' ? 'bg-primary-100' : 'bg-gray-100'} border border-gray-200 flex items-center justify-center text-lg`}>
                        ⚽
                      </div>
                      {i < experiences.length - 1 && (
                        <div className="w-px flex-1 bg-gray-200 mt-2 min-h-4" />
                      )}
                    </div>
                    <div className="pb-6 flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{club}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{league}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{period} · {duration}</p>
                      <p className="text-gray-600 text-sm mt-2 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Video */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4">Video</h2>
              <div className="space-y-3">
                {[
                  { title: 'Highlights temporada 2025', url: 'youtube.com/watch?v=ejemplo123' },
                  { title: 'Mejores atajadas', url: 'youtube.com/watch?v=ejemplo456' },
                ].map(({ title, url }) => (
                  <a
                    key={title}
                    href="#"
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800 group-hover:text-primary-700">{title}</p>
                      <p className="text-xs text-gray-400">{url}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Logros */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4">Logros destacados</h2>
              <ul className="space-y-3">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-primary-500 mt-0.5 flex-shrink-0">—</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Formación */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4">Formación</h2>
              <p className="text-sm text-gray-700 font-medium">Escuela Carlos Sánchez</p>
              <p className="text-xs text-gray-400 mt-0.5">Categorías inferiores · 2017 – 2019</p>
            </div>

            {/* Share link */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-3">Compartir perfil</h2>
              <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-500 font-mono mb-3 truncate">
                scoutfield.com/atleta/carlos-mendoza
              </div>
              <button
                onClick={handleCopy}
                className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm font-medium py-2 rounded-lg transition-colors"
              >
                {linkCopied ? '✓ Copiado' : 'Copiar enlace'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

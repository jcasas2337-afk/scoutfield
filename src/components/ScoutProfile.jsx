import { useState } from 'react'
import { useLang } from '../i18n.jsx'

const roster = [
  { name: 'Carlos Mendoza',   position: 'Portero',       city: 'Bogotá',  age: 21, available: true },
  { name: 'Sebastián López',  position: 'Delantero',     city: 'Bogotá',  age: 25, available: true },
  { name: 'Andrés Peña',      position: 'Defensa central', city: 'Cali',  age: 28, available: false },
  { name: 'Mateo Gutiérrez',  position: 'Mediocampista',  city: 'Medellín', age: 23, available: true },
]

const placements = [
  { club: 'Deportivo Fontibón FC', player: 'Carlos Mendoza',  detail: 'Fichaje a Liga Bogotá División A', period: '2024' },
  { club: 'Atlético Bosa',         player: 'Mateo Gutiérrez', detail: 'Préstamo por una temporada',       period: '2023' },
  { club: 'River Plate Filial',    player: 'Lucía Herrera',   detail: 'Convocatoria a prueba',            period: '2022' },
]

const initials = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

export default function ScoutProfile({ setPage }) {
  const { t } = useLang()
  const [openToPlayers, setOpenToPlayers] = useState(true)
  const [linkCopied, setLinkCopied] = useState(false)

  const handleCopy = () => {
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2500)
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Cover */}
      <div className="h-28 bg-gray-200" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 pb-16 space-y-3">

        {/* Profile card */}
        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

            <div className="flex items-end gap-4">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full border-4 border-white bg-gray-200 text-gray-600 flex items-center justify-center text-xl font-bold shadow-sm flex-shrink-0 -mt-10">
                RV
              </div>
              <div className="pb-1">
                <span className="inline-flex items-center gap-1.5 bg-primary-50 text-primary-700 border border-primary-200 text-xs font-semibold px-2.5 py-1 rounded-full mb-2">
                  {t('sp_role')}
                </span>
                {openToPlayers ? (
                  <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold px-2.5 py-1 rounded-full mb-2 ml-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                    {t('sp_open')}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-500 border border-gray-200 text-xs font-medium px-2.5 py-1 rounded-full mb-2 ml-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
                    {t('sp_closed')}
                  </span>
                )}
                <h1 className="text-lg font-bold text-gray-900">Rodrigo Vega</h1>
                <p className="text-gray-500 text-sm">Vega Sports Management · Bogotá, Colombia</p>
                <p className="text-gray-400 text-xs mt-0.5">{roster.length} {t('sp_in_roster')} · {placements.length} {t('sp_placements_made')}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:pt-8 flex-wrap">
              <button
                onClick={() => setPage('onboarding-representante')}
                className="text-sm font-semibold px-4 py-1.5 rounded bg-primary-600 hover:bg-primary-700 text-white transition-colors"
              >
                Editar perfil
              </button>
              <button
                onClick={() => setOpenToPlayers(!openToPlayers)}
                className="text-xs font-medium border border-gray-300 text-gray-600 px-3 py-1.5 rounded hover:bg-gray-50 transition-colors"
              >
                {openToPlayers ? 'Cerrar cartera' : 'Abrir cartera'}
              </button>
              <button
                onClick={() => setPage('representante')}
                className="text-sm font-semibold px-4 py-1.5 rounded bg-primary-600 hover:bg-primary-700 text-white transition-colors"
              >
                Ir a mi dashboard
              </button>
            </div>
          </div>

          {/* Info pills */}
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100 text-xs text-gray-500">
            {['Porteros', 'Defensas', 'Delanteros', 'Liga Bogotá', 'Categorías Sub-20 a Profesional'].map((t) => (
              <span key={t} className="bg-gray-100 px-2.5 py-1 rounded-full">{t}</span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-3">

            {/* Acerca de */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">Acerca de mí</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Represento jugadores de fútbol amateur y semiprofesional en Bogotá y la región central de Colombia desde hace 5 años. Trabajo de cerca con clubes de Liga Bogotá y academias formativas para conectar a mis jugadores con pruebas, convocatorias y oportunidades de fichaje.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mt-3">
                Mi cartera incluye jugadores entre 18 y 28 años en distintas posiciones, todos con disponibilidad inmediata para pruebas dentro o fuera de Colombia.
              </p>
            </div>

            {/* Jugadores en cartera */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-gray-900">Jugadores en mi cartera</h2>
                <span className="text-xs text-gray-400">{roster.length} jugadores</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {roster.map((p) => (
                  <div
                    key={p.name}
                    onClick={() => setPage('athlete')}
                    className="flex items-center gap-3 border border-gray-100 rounded-lg p-3 hover:border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      {initials(p.name)}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm">{p.name}</p>
                      <p className="text-gray-400 text-xs">{p.position} · {p.city} · {p.age} años</p>
                    </div>
                    <span className={`text-xs font-medium flex items-center gap-1 flex-shrink-0 ${p.available ? 'text-green-600' : 'text-gray-400'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${p.available ? 'bg-green-500' : 'bg-gray-300'}`} />
                      {p.available ? 'Disponible' : 'No disponible'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Colocaciones */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-4">Colocaciones recientes</h2>
              <div className="space-y-5">
                {placements.map(({ club, player, detail, period }, i) => (
                  <div key={club + player} className="flex gap-3">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="w-9 h-9 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 text-xs font-semibold">
                        {club.slice(0, 2).toUpperCase()}
                      </div>
                      {i < placements.length - 1 && (
                        <div className="w-px flex-1 bg-gray-200 mt-2 min-h-4" />
                      )}
                    </div>
                    <div className="pb-5 flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{player} → {club}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{period}</p>
                      <p className="text-gray-600 text-sm mt-2 leading-relaxed">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-3">

            {/* Compartir catálogo */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">Compartir catálogo</h2>
              <div className="bg-gray-50 border border-gray-200 rounded px-3 py-2 text-xs text-gray-500 font-mono mb-3 truncate">
                scoutfield.com/catalogo/rodrigo-vega
              </div>
              <button
                onClick={handleCopy}
                className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm font-medium py-2 rounded transition-colors"
              >
                {linkCopied ? 'Copiado' : 'Copiar enlace'}
              </button>
            </div>

            {/* Contacto */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">Contacto</h2>
              <div className="space-y-2.5 text-sm">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-0.5">Correo</p>
                  <p className="text-gray-800 font-medium">rodrigo@vegasports.com</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-0.5">WhatsApp</p>
                  <p className="text-gray-800 font-medium">+57 300 000 0000</p>
                </div>
              </div>
            </div>

            {/* Estadísticas */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="font-semibold text-gray-900 mb-3">Estadísticas</h2>
              <div className="space-y-2.5">
                {[
                  { label: 'Vistas del catálogo este mes', value: '1.936' },
                  { label: 'Clubs que vieron el catálogo', value: '47' },
                  { label: 'Contactos recibidos', value: '12' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0 text-sm">
                    <span className="text-gray-500">{label}</span>
                    <span className="font-medium text-gray-800">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

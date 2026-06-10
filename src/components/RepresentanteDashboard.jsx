import { useState } from 'react'

const roster = [
  { id: 1, name: 'Carlos Mendoza',   position: 'Portero',       city: 'Bogotá',        age: 21, available: true,  status: 'Activo',    views: 348,  avatar: 'CM', color: 'from-primary-400 to-primary-600' },
  { id: 2, name: 'Sebastián López',  position: 'Delantero',     city: 'Bogotá',        age: 25, available: true,  status: 'Activo',    views: 214,  avatar: 'SL', color: 'from-teal-400 to-teal-600' },
  { id: 3, name: 'Andrés Peña',      position: 'Defensa',       city: 'Cali',          age: 28, available: false, status: 'Contratado',views: 127,  avatar: 'AP', color: 'from-emerald-400 to-emerald-700' },
  { id: 4, name: 'Mateo Gutiérrez',  position: 'Delantero',     city: 'Buenos Aires',  age: 19, available: true,  status: 'Activo',    views: 512,  avatar: 'MG', color: 'from-sky-400 to-sky-700' },
  { id: 5, name: 'Lucía Herrera',    position: 'Delantera',     city: 'Medellín',      age: 23, available: true,  status: 'En prueba', views: 290,  avatar: 'LH', color: 'from-pink-400 to-rose-600' },
  { id: 6, name: 'Diego Ramírez',    position: 'Mediocampista', city: 'Cdad. de México', age: 26, available: false, status: 'Contratado',views: 183, avatar: 'DR', color: 'from-blue-400 to-blue-700' },
  { id: 7, name: 'Valentina Soto',   position: 'Defensora',     city: 'Santiago',      age: 24, available: true,  status: 'Activo',    views: 95,   avatar: 'VS', color: 'from-red-400 to-red-700' },
  { id: 8, name: 'Javier Castillo',  position: 'Portero',       city: 'Quito',         age: 27, available: true,  status: 'Activo',    views: 167,  avatar: 'JC', color: 'from-yellow-400 to-yellow-600' },
]

const StatPill = ({ value, label, icon }) => (
  <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
    <div className="flex items-center gap-3 mb-1">
      <span className="text-2xl">{icon}</span>
      <span className="text-3xl font-black text-gray-900">{value}</span>
    </div>
    <div className="text-sm text-gray-500 font-medium">{label}</div>
  </div>
)

const statusStyles = {
  Activo:      'bg-primary-100 text-primary-700',
  Contratado:  'bg-blue-100 text-blue-700',
  'En prueba': 'bg-amber-100 text-amber-700',
}

export default function RepresentanteDashboard({ setPage }) {
  const [copied, setCopied] = useState(false)
  const [view, setView] = useState('grid')
  const catalogueUrl = 'scoutfield.com/catalogo/rodrigo-vega-rep'

  const handleCopy = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const available = roster.filter((p) => p.available).length
  const totalViews = roster.reduce((s, p) => s + p.views, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-black text-lg shadow">
                RV
              </div>
              <div>
                <h1 className="text-xl font-black text-gray-900">Rodrigo Vega</h1>
                <p className="text-gray-500 text-sm flex items-center gap-2">
                  <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-0.5 rounded-full">Representante</span>
                  <span>·</span>
                  <span>Bogotá, Colombia</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-sm font-medium text-gray-600 border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors">
                + Agregar jugador
              </button>
              <button
                onClick={() => setPage('athlete')}
                className="text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-xl transition-colors shadow-sm"
              >
                Ver catálogo
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatPill value={roster.length} label="Jugadores en roster" icon="👥" />
          <StatPill value={available} label="Disponibles ahora" icon="✅" />
          <StatPill value={totalViews.toLocaleString()} label="Vistas este mes" icon="👁" />
          <StatPill value="3" label="Contratos cerrados" icon="🤝" />
        </div>

        {/* Catalogue link */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-2xl p-6 shadow-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-white font-black text-lg mb-1">Tu catálogo compartible</h2>
              <p className="text-primary-100 text-sm">Comparte este enlace con clubs, ojeadores y directores deportivos.</p>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="flex-1 sm:flex-initial bg-white/20 backdrop-blur rounded-xl px-4 py-2.5 text-white text-sm font-mono min-w-0">
                <span className="block truncate">{catalogueUrl}</span>
              </div>
              <button
                onClick={handleCopy}
                className={`flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  copied
                    ? 'bg-white text-primary-600'
                    : 'bg-white/20 hover:bg-white/30 text-white border border-white/30'
                }`}
              >
                {copied ? '✓ Copiado' : 'Copiar'}
              </button>
            </div>
          </div>

          {/* Catalogue stats */}
          <div className="flex gap-6 mt-5 border-t border-white/20 pt-4">
            {[
              { value: '1.936', label: 'Visitas totales' },
              { value: '47', label: 'Clubs que lo vieron' },
              { value: '12', label: 'Contactos recibidos' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-white font-black text-xl">{value}</div>
                <div className="text-primary-100 text-xs">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Roster */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-black text-gray-900">Mi Roster</h2>
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl p-1">
              <button
                onClick={() => setView('grid')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  view === 'grid' ? 'bg-primary-500 text-white' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Tarjetas
              </button>
              <button
                onClick={() => setView('list')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  view === 'list' ? 'bg-primary-500 text-white' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Lista
              </button>
            </div>
          </div>

          {view === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {roster.map((player) => (
                <div
                  key={player.id}
                  onClick={() => setPage('athlete')}
                  className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:border-primary-100 transition-all duration-200 cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${player.color} flex items-center justify-center text-white font-black text-sm group-hover:scale-105 transition-transform`}>
                      {player.avatar}
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-semibold ${statusStyles[player.status] || 'bg-gray-100 text-gray-600'}`}>
                      {player.status}
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm group-hover:text-primary-600 transition-colors">
                    {player.name}
                  </h3>
                  <p className="text-gray-400 text-xs mt-1 mb-3">{player.position} · {player.city}</p>
                  <div className="flex items-center justify-between">
                    <div className={`flex items-center gap-1.5 text-xs font-semibold ${player.available ? 'text-primary-600' : 'text-gray-400'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${player.available ? 'bg-primary-500' : 'bg-gray-300'}`} />
                      {player.available ? 'Disponible' : 'No disponible'}
                    </div>
                    <div className="text-xs text-gray-400 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      {player.views}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Jugador</th>
                      <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3 hidden sm:table-cell">Posición</th>
                      <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3 hidden md:table-cell">Ciudad</th>
                      <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Estado</th>
                      <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3 hidden lg:table-cell">Vistas</th>
                      <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-5 py-3">Disponible</th>
                      <th className="px-5 py-3" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {roster.map((player) => (
                      <tr
                        key={player.id}
                        onClick={() => setPage('athlete')}
                        className="hover:bg-gray-50 cursor-pointer transition-colors group"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${player.color} flex items-center justify-center text-white font-bold text-xs flex-shrink-0`}>
                              {player.avatar}
                            </div>
                            <span className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">{player.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-gray-500 hidden sm:table-cell">{player.position}</td>
                        <td className="px-5 py-3.5 text-gray-500 hidden md:table-cell">{player.city}</td>
                        <td className="px-5 py-3.5">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[player.status] || 'bg-gray-100 text-gray-600'}`}>
                            {player.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-gray-500 hidden lg:table-cell">{player.views.toLocaleString()}</td>
                        <td className="px-5 py-3.5">
                          <div className={`w-2 h-2 rounded-full mx-auto sm:mx-0 ${player.available ? 'bg-primary-500' : 'bg-gray-300'}`} />
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button className="text-xs text-primary-600 font-semibold hover:underline">Editar</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Recent activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-black text-gray-900 mb-5">Actividad reciente</h3>
            <div className="space-y-4">
              {[
                { icon: '👁', msg: 'Club Atlético Peñarol vio el perfil de Mateo Gutiérrez', time: 'Hace 2 horas' },
                { icon: '✉️', msg: 'Mensaje recibido de FC Santa Fe sobre Carlos Mendoza', time: 'Hace 5 horas' },
                { icon: '🏟️', msg: 'Lucía Herrera fue convocada a prueba en Deportivo Cali', time: 'Ayer' },
                { icon: '📋', msg: 'Tu catálogo fue compartido 7 veces este semana', time: 'Hace 2 días' },
              ].map(({ icon, msg, time }) => (
                <div key={msg} className="flex gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-base flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">{msg}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-black text-gray-900 mb-5">Convocatorias abiertas</h3>
            <div className="space-y-4">
              {[
                { club: 'Club América',          position: 'Delantero',     city: 'Ciudad de México', deadline: '20 jun', urgent: true },
                { club: 'Millonarios FC',         position: 'Portero',       city: 'Bogotá',           deadline: '28 jun', urgent: false },
                { club: 'River Plate Filial',      position: 'Mediocampista', city: 'Montevideo',       deadline: '5 jul',  urgent: false },
              ].map(({ club, position, city, deadline, urgent }) => (
                <div key={club} className="flex items-center justify-between gap-4 p-3 rounded-xl border border-gray-100 hover:border-primary-100 hover:bg-primary-50/30 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center text-primary-700 font-bold text-xs">
                      {club.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-800 group-hover:text-primary-700">{club}</p>
                      <p className="text-xs text-gray-400">{position} · {city}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`text-xs font-semibold ${urgent ? 'text-red-500' : 'text-gray-500'}`}>
                      {urgent ? '🔴 ' : ''}Cierra {deadline}
                    </p>
                    <button className="text-xs text-primary-600 font-semibold mt-1 hover:underline">Postular</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

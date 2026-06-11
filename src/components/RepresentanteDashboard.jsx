import { useState } from 'react'

const FREE_PLAYER_LIMIT = 3

const roster = [
  { id: 1, name: 'Carlos Mendoza',  position: 'Portero',       city: 'Bogotá',          age: 21, available: true,  status: 'Activo',     views: 348 },
  { id: 2, name: 'Sebastián López', position: 'Delantero',     city: 'Bogotá',          age: 25, available: true,  status: 'Activo',     views: 214 },
  { id: 3, name: 'Andrés Peña',     position: 'Defensa',       city: 'Cali',            age: 28, available: false, status: 'Contratado', views: 127 },
]

const statusStyles = {
  Activo:      'bg-green-50 text-green-700 border-green-200',
  Contratado:  'bg-blue-50 text-blue-700 border-blue-200',
  'En prueba': 'bg-amber-50 text-amber-700 border-amber-200',
}

const initials = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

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
  const atLimit = roster.length >= FREE_PLAYER_LIMIT

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-semibold text-sm">
                RV
              </div>
              <div>
                <h1 className="font-bold text-gray-900">Rodrigo Vega</h1>
                <p className="text-gray-400 text-sm">Representante de jugadores · Bogotá, Colombia</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage('athlete')}
                className="text-sm font-medium border border-gray-300 text-gray-600 px-3 py-1.5 rounded hover:bg-gray-50 transition-colors"
              >
                Ver catálogo
              </button>
              <button
                className={`text-sm font-semibold px-3 py-1.5 rounded transition-colors ${
                  atLimit
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-primary-600 hover:bg-primary-700 text-white'
                }`}
                disabled={atLimit}
              >
                + Agregar jugador
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">

        {/* Free tier banner */}
        {atLimit && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-amber-800">
                {roster.length} / {FREE_PLAYER_LIMIT} jugadores — Plan gratuito
              </p>
              <p className="text-xs text-amber-600 mt-0.5">
                Alcanzaste el límite. Actualiza para gestionar un roster ilimitado y ver analíticas de tu catálogo.
              </p>
            </div>
            <button className="flex-shrink-0 text-xs font-semibold text-primary-600 border border-primary-300 bg-white hover:bg-primary-50 px-3 py-1.5 rounded transition-colors">
              Actualizar plan — $19/mes
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { value: roster.length, label: 'Jugadores en roster' },
            { value: available,     label: 'Disponibles' },
            { value: totalViews.toLocaleString(), label: 'Vistas este mes' },
            { value: '3',           label: 'Contratos cerrados' },
          ].map(({ value, label }) => (
            <div key={label} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="text-xl font-bold text-gray-900">{value}</div>
              <div className="text-xs text-gray-400 mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Catalogue */}
        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h2 className="font-semibold text-gray-900 mb-1">Catálogo compartible</h2>
              <p className="text-gray-500 text-sm">Comparte este enlace con clubs, ojeadores y directores deportivos.</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="bg-gray-50 border border-gray-200 rounded px-3 py-2 text-xs text-gray-600 font-mono truncate max-w-[220px]">
                {catalogueUrl}
              </div>
              <button
                onClick={handleCopy}
                className={`text-sm font-medium px-3 py-2 rounded border transition-colors flex-shrink-0 ${
                  copied
                    ? 'bg-green-50 border-green-200 text-green-700'
                    : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {copied ? 'Copiado' : 'Copiar'}
              </button>
            </div>
          </div>

          <div className="flex gap-8 mt-4 pt-4 border-t border-gray-100">
            {[
              { value: '1.936', label: 'Visitas totales' },
              { value: '47',   label: 'Clubs que lo vieron' },
              { value: '12',   label: 'Contactos recibidos' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-semibold text-gray-900 text-sm">{value}</div>
                <div className="text-xs text-gray-400">{label}</div>
              </div>
            ))}
            <div className="ml-auto text-xs text-gray-300 self-end">
              Analíticas detalladas disponibles en plan de pago
            </div>
          </div>
        </div>

        {/* Roster */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-semibold text-gray-900">
                Mi roster
                <span className="ml-2 text-xs font-normal text-gray-400">{roster.length} / {FREE_PLAYER_LIMIT} jugadores (plan gratuito)</span>
              </h2>
            </div>
            <div className="flex items-center gap-1 bg-white border border-gray-200 rounded p-0.5">
              {['grid', 'list'].map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    view === v ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {v === 'grid' ? 'Tarjetas' : 'Lista'}
                </button>
              ))}
            </div>
          </div>

          {view === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {roster.map((player) => (
                <div
                  key={player.id}
                  onClick={() => setPage('athlete')}
                  className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold">
                      {initials(player.name)}
                    </div>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${statusStyles[player.status] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                      {player.status}
                    </span>
                  </div>
                  <p className="font-semibold text-gray-900 text-sm group-hover:text-primary-600 transition-colors">{player.name}</p>
                  <p className="text-gray-400 text-xs mt-0.5 mb-3">{player.position} · {player.city}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className={`flex items-center gap-1 ${player.available ? 'text-green-600' : 'text-gray-400'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${player.available ? 'bg-green-500' : 'bg-gray-300'}`} />
                      {player.available ? 'Disponible' : 'No disponible'}
                    </span>
                    <span className="text-gray-400">{player.views} vistas</span>
                  </div>
                </div>
              ))}

              {/* Locked slot */}
              <div className="bg-gray-50 border border-dashed border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center text-center min-h-[140px]">
                <svg className="w-5 h-5 text-gray-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <p className="text-xs text-gray-400 mb-2">Límite del plan gratuito</p>
                <button className="text-xs font-semibold text-primary-600 underline">
                  Actualizar para agregar más
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Jugador', 'Posición', 'Ciudad', 'Estado', 'Vistas', 'Disponible', ''].map((h) => (
                      <th key={h} className="text-left text-xs font-medium text-gray-400 uppercase tracking-wide px-4 py-3 first:pl-5 last:pr-5">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {roster.map((player) => (
                    <tr
                      key={player.id}
                      onClick={() => setPage('athlete')}
                      className="hover:bg-gray-50 cursor-pointer transition-colors group"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                            {initials(player.name)}
                          </div>
                          <span className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors text-sm">{player.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-sm">{player.position}</td>
                      <td className="px-4 py-3 text-gray-500 text-sm">{player.city}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${statusStyles[player.status] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                          {player.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-sm">{player.views}</td>
                      <td className="px-4 py-3">
                        <span className={`w-2 h-2 rounded-full block ${player.available ? 'bg-green-500' : 'bg-gray-300'}`} />
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button className="text-xs text-primary-600 font-medium hover:underline">Editar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Bottom grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Recent activity */}
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Actividad reciente</h3>
            <div className="space-y-4">
              {[
                { msg: 'Club Atlético Peñarol vio el perfil de Mateo Gutiérrez', time: 'Hace 2 horas' },
                { msg: 'Mensaje de FC Santa Fe sobre Carlos Mendoza', time: 'Hace 5 horas' },
                { msg: 'Lucía Herrera fue convocada a prueba en Deportivo Cali', time: 'Ayer' },
                { msg: 'Tu catálogo fue compartido 7 veces esta semana', time: 'Hace 2 días' },
              ].map(({ msg, time }) => (
                <div key={msg} className="flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300 flex-shrink-0 mt-2" />
                  <div>
                    <p className="text-sm text-gray-700">{msg}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Open convocatorias */}
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Convocatorias abiertas</h3>
            <div className="space-y-3">
              {[
                { club: 'Club América',      position: 'Delantero',     city: 'Ciudad de México', deadline: '20 jun', urgent: true },
                { club: 'Millonarios FC',    position: 'Portero',       city: 'Bogotá',           deadline: '28 jun', urgent: false },
                { club: 'River Plate Filial',position: 'Mediocampista', city: 'Montevideo',       deadline: '5 jul',  urgent: false },
              ].map(({ club, position, city, deadline, urgent }) => (
                <div key={club} className="flex items-center justify-between gap-4 py-2.5 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 bg-gray-100 rounded text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      {club.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-sm text-gray-800">{club}</p>
                      <p className="text-xs text-gray-400">{position} · {city}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`text-xs font-medium ${urgent ? 'text-red-500' : 'text-gray-400'}`}>
                      Cierra {deadline}
                    </p>
                    <button className="text-xs text-primary-600 font-medium mt-0.5 hover:underline">Postular</button>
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

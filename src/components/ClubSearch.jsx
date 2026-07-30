import { useState, useMemo } from 'react'
import ChatModal from './ChatModal.jsx'
import CitySearchSelect from './CitySearchSelect.jsx'

const allAthletes = [
  { id: 1,  name: 'Carlos Mendoza',   position: 'Portero',        city: 'Bogotá',           country: '🇨🇴', age: 21, level: 'Semiprofesional', available: true,  lookingForClub: true,  msgPolicy: 'open'     },
  { id: 2,  name: 'Lucía Herrera',    position: 'Delantera',      city: 'Medellín',         country: '🇨🇴', age: 23, level: 'Amateur',          available: true,  lookingForClub: true,  msgPolicy: 'approval' },
  { id: 3,  name: 'Diego Ramírez',    position: 'Mediocampista',  city: 'Ciudad de México', country: '🇲🇽', age: 26, level: 'Profesional',      available: false, lookingForClub: false, msgPolicy: 'approval' },
  { id: 4,  name: 'Valentina Soto',   position: 'Defensora',      city: 'Santiago',         country: '🇨🇱', age: 24, level: 'Semiprofesional', available: true,  lookingForClub: true,  msgPolicy: 'open'     },
  { id: 5,  name: 'Mateo Gutiérrez',  position: 'Delantero',      city: 'Buenos Aires',     country: '🇦🇷', age: 19, level: 'Amateur',          available: true,  lookingForClub: true,  msgPolicy: 'open'     },
  { id: 6,  name: 'Sofía Vargas',     position: 'Mediocampista',  city: 'Lima',             country: '🇵🇪', age: 22, level: 'Semiprofesional', available: true,  lookingForClub: false, msgPolicy: 'approval' },
  { id: 7,  name: 'Andrés Peña',      position: 'Defensa',        city: 'Cali',             country: '🇨🇴', age: 28, level: 'Profesional',      available: false, lookingForClub: false, msgPolicy: 'approval' },
  { id: 8,  name: 'Camila Ríos',      position: 'Portera',        city: 'Guadalajara',      country: '🇲🇽', age: 20, level: 'Amateur',          available: true,  lookingForClub: true,  msgPolicy: 'open'     },
  { id: 9,  name: 'Sebastián López',  position: 'Delantero',      city: 'Bogotá',           country: '🇨🇴', age: 25, level: 'Semiprofesional', available: true,  lookingForClub: false, msgPolicy: 'open'     },
  { id: 10, name: 'Isabel Moreno',    position: 'Defensora',      city: 'Caracas',          country: '🇻🇪', age: 21, level: 'Amateur',          available: false, lookingForClub: false, msgPolicy: 'approval' },
  { id: 11, name: 'Javier Castillo',  position: 'Portero',        city: 'Quito',            country: '🇪🇨', age: 27, level: 'Profesional',      available: true,  lookingForClub: true,  msgPolicy: 'open'     },
  { id: 12, name: 'Ana Flores',       position: 'Mediocampista',  city: 'Montevideo',       country: '🇺🇾', age: 23, level: 'Semiprofesional', available: true,  lookingForClub: false, msgPolicy: 'approval' },
]

const positions = ['Todas las posiciones', 'Portero', 'Portera', 'Defensa', 'Defensora', 'Mediocampista', 'Delantero', 'Delantera']
const cities = ['Todas las ciudades', 'Bogotá', 'Medellín', 'Cali', 'Ciudad de México', 'Guadalajara', 'Buenos Aires', 'Santiago', 'Lima', 'Caracas', 'Quito', 'Montevideo']
const levels = ['Todos los niveles', 'Amateur', 'Semiprofesional', 'Profesional']

const initials = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

const AthleteCard = ({ athlete, setPage, connected, onConnect, onMessage }) => (
  <div
    onClick={() => setPage('athlete')}
    className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer group"
  >
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-semibold flex-shrink-0">
        {initials(athlete.name)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-gray-900 text-sm group-hover:text-primary-600 transition-colors leading-tight">
              {athlete.name}
            </h3>
            <p className="text-gray-400 text-xs mt-0.5">{athlete.country} {athlete.city} · {athlete.age} años</p>
          </div>
          {athlete.lookingForClub && (
            <span className="flex-shrink-0 inline-flex items-center gap-1 text-xs text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
              Buscando club
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
          <span className="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">{athlete.position}</span>
          <span className="text-xs text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">{athlete.level}</span>
        </div>

        <div className="flex items-center justify-between mt-2 gap-2">
          <p className="text-xs text-primary-600 font-medium group-hover:underline">Ver perfil →</p>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              onClick={(e) => { e.stopPropagation(); onMessage(athlete) }}
              className="text-xs font-semibold px-2.5 py-1 rounded border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Mensaje
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onConnect(athlete.id) }}
              disabled={connected}
              className={`text-xs font-semibold px-2.5 py-1 rounded border transition-colors ${
                connected
                  ? 'border-gray-200 text-gray-400 bg-gray-50'
                  : 'border-primary-600 text-primary-600 hover:bg-primary-50'
              }`}
            >
              {connected ? 'Solicitud enviada' : '+ Conectar'}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default function ClubSearch({ setPage }) {
  const [search, setSearch] = useState('')
  const [position, setPosition] = useState('Todas las posiciones')
  const [city, setCity] = useState('Todas las ciudades')
  const [level, setLevel] = useState('Todos los niveles')
  const [onlyAvailable, setOnlyAvailable] = useState(false)
  const [onlyLooking, setOnlyLooking] = useState(false)
  const [connectedIds, setConnectedIds] = useState(new Set())
  const [chatAthlete, setChatAthlete] = useState(null)

  const handleConnect = (id) => {
    setConnectedIds((prev) => new Set(prev).add(id))
  }

  const filtered = useMemo(() => {
    return allAthletes
      .filter((a) => {
        const q = search.toLowerCase()
        if (q && !a.name.toLowerCase().includes(q) && !a.position.toLowerCase().includes(q)) return false
        if (position !== 'Todas las posiciones' && a.position !== position) return false
        if (city !== 'Todas las ciudades' && a.city !== city) return false
        if (level !== 'Todos los niveles' && a.level !== level) return false
        if (onlyAvailable && !a.available) return false
        if (onlyLooking && !a.lookingForClub) return false
        return true
      })
      .sort((a, b) => (b.lookingForClub === a.lookingForClub ? 0 : b.lookingForClub ? 1 : -1))
  }, [search, position, city, level, onlyAvailable, onlyLooking])

  const clearFilters = () => {
    setSearch('')
    setPosition('Todas las posiciones')
    setCity('Todas las ciudades')
    setLevel('Todos los niveles')
    setOnlyAvailable(false)
    setOnlyLooking(false)
  }

  const hasFilters = search || position !== 'Todas las posiciones' || city !== 'Todas las ciudades' || level !== 'Todos los niveles' || onlyAvailable || onlyLooking

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <h1 className="text-lg font-bold text-gray-900">Buscar atletas</h1>
              <p className="text-gray-400 text-sm mt-0.5">{filtered.length} atletas encontrados{hasFilters && ' con filtros activos'}</p>
            </div>
          </div>

          {/* Launch banner */}
          <div className="flex items-center justify-between gap-4 bg-green-50 border border-green-200 rounded-lg px-4 py-3 mb-5">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block flex-shrink-0" />
              <p className="text-sm text-green-800">
                <span className="font-semibold">Contactos y conexiones ilimitados</span> durante el lanzamiento. Sin tarjeta de crédito.
              </p>
            </div>
            <span className="text-xs font-semibold text-green-700 bg-white border border-green-200 px-3 py-1.5 rounded flex-shrink-0">
              Planes pagos próximamente
            </span>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <svg className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Buscar por nombre o posición..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-400 focus:border-primary-400 text-sm bg-white"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
              {[
                { label: 'Posición', value: position, onChange: setPosition, opts: positions },
                { label: 'Nivel',    value: level,    onChange: setLevel,    opts: levels },
              ].map(({ label, value, onChange, opts }) => (
                <div key={label}>
                  <label className="text-xs font-medium text-gray-400 uppercase tracking-wide block mb-1">{label}</label>
                  <select
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-primary-400 cursor-pointer"
                  >
                    {opts.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
              <div>
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wide block mb-1">Ciudad</label>
                <CitySearchSelect
                  cities={cities.slice(1)}
                  value={city}
                  onChange={setCity}
                  allValue="Todas las ciudades"
                  allLabel="Todas las ciudades"
                  placeholder="Buscar ciudad..."
                  className="w-full bg-white border border-gray-200 rounded px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-primary-400"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 pb-px">
              <label className="flex items-center gap-2 cursor-pointer select-none" onClick={() => setOnlyLooking(!onlyLooking)}>
                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                  onlyLooking ? 'bg-primary-600 border-primary-600' : 'border-gray-300 bg-white'
                }`}>
                  {onlyLooking && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-gray-600">Buscando club</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer select-none" onClick={() => setOnlyAvailable(!onlyAvailable)}>
                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                  onlyAvailable ? 'bg-primary-600 border-primary-600' : 'border-gray-300 bg-white'
                }`}>
                  {onlyAvailable && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-gray-600">Solo disponibles</span>
              </label>
              {hasFilters && (
                <button onClick={clearFilters} className="text-sm text-gray-400 hover:text-gray-600 underline">
                  Limpiar
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-400 text-sm mb-2">No se encontraron atletas con esos filtros.</p>
            <button onClick={clearFilters} className="text-primary-600 text-sm font-medium underline">
              Ver todos los atletas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {filtered.map((a) => (
              <AthleteCard key={a.id} athlete={a} setPage={setPage} connected={connectedIds.has(a.id)} onConnect={handleConnect} onMessage={setChatAthlete} />
            ))}
          </div>
        )}

        {/* Convocatoria CTA */}
        <div className="mt-8 bg-white border border-gray-200 rounded-lg p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Publicar una convocatoria</h3>
            <p className="text-gray-500 text-sm">Recibe postulaciones directas de atletas interesados en tu club.</p>
          </div>
          <button className="flex-shrink-0 border border-gray-300 text-gray-700 font-medium px-4 py-2 rounded hover:bg-gray-50 transition-colors text-sm">
            Publicar convocatoria
          </button>
        </div>
      </div>

      {chatAthlete && (
        <ChatModal
          athlete={{ name: chatAthlete.name, initials: initials(chatAthlete.name), subtitle: `${chatAthlete.position} · ${chatAthlete.city}` }}
          locked={chatAthlete.msgPolicy === 'approval' && !connectedIds.has(chatAthlete.id)}
          connectStatus={connectedIds.has(chatAthlete.id) ? 'connected' : 'none'}
          onConnect={() => handleConnect(chatAthlete.id)}
          onClose={() => setChatAthlete(null)}
        />
      )}
    </div>
  )
}

import { useState, useMemo } from 'react'

const allAthletes = [
  { id: 1, name: 'Carlos Mendoza',    position: 'Portero',        city: 'Bogotá',        country: '🇨🇴', age: 21, level: 'Semiprofesional', available: true,  stats: { key: 'Atajadas', val: '89%' },  avatar: 'CM', color: 'from-primary-400 to-primary-700' },
  { id: 2, name: 'Lucía Herrera',     position: 'Delantera',      city: 'Medellín',      country: '🇨🇴', age: 23, level: 'Amateur',          available: true,  stats: { key: 'Goles',    val: '18'   }, avatar: 'LH', color: 'from-pink-400 to-rose-600' },
  { id: 3, name: 'Diego Ramírez',     position: 'Mediocampista',  city: 'Ciudad de México', country: '🇲🇽', age: 26, level: 'Profesional',     available: false, stats: { key: 'Asistencias', val: '11' }, avatar: 'DR', color: 'from-blue-400 to-blue-700' },
  { id: 4, name: 'Valentina Soto',    position: 'Defensora',      city: 'Santiago',      country: '🇨🇱', age: 24, level: 'Semiprofesional', available: true,  stats: { key: 'Duelos', val: '74%'    }, avatar: 'VS', color: 'from-red-400 to-red-700' },
  { id: 5, name: 'Mateo Gutiérrez',   position: 'Delantero',      city: 'Buenos Aires',  country: '🇦🇷', age: 19, level: 'Amateur',          available: true,  stats: { key: 'Goles', val: '22'      }, avatar: 'MG', color: 'from-sky-400 to-sky-700' },
  { id: 6, name: 'Sofía Vargas',      position: 'Mediocampista',  city: 'Lima',          country: '🇵🇪', age: 22, level: 'Semiprofesional', available: true,  stats: { key: 'Pases clave', val: '4.2/P' }, avatar: 'SV', color: 'from-amber-400 to-orange-600' },
  { id: 7, name: 'Andrés Peña',       position: 'Defensa',        city: 'Cali',          country: '🇨🇴', age: 28, level: 'Profesional',      available: false, stats: { key: 'Recuperaciones', val: '6/P' }, avatar: 'AP', color: 'from-emerald-400 to-emerald-700' },
  { id: 8, name: 'Camila Ríos',       position: 'Portera',        city: 'Guadalajara',   country: '🇲🇽', age: 20, level: 'Amateur',          available: true,  stats: { key: 'Atajadas', val: '76%'  }, avatar: 'CR', color: 'from-violet-400 to-violet-700' },
  { id: 9, name: 'Sebastián López',   position: 'Delantero',      city: 'Bogotá',        country: '🇨🇴', age: 25, level: 'Semiprofesional', available: true,  stats: { key: 'Goles', val: '16'      }, avatar: 'SL', color: 'from-teal-400 to-teal-700' },
  { id: 10, name: 'Isabel Moreno',    position: 'Defensora',      city: 'Caracas',       country: '🇻🇪', age: 21, level: 'Amateur',          available: false, stats: { key: 'Intercepciones', val: '3/P' }, avatar: 'IM', color: 'from-indigo-400 to-indigo-700' },
  { id: 11, name: 'Javier Castillo',  position: 'Portero',        city: 'Quito',         country: '🇪🇨', age: 27, level: 'Profesional',      available: true,  stats: { key: 'Porterías imbatidas', val: '12' }, avatar: 'JC', color: 'from-yellow-400 to-yellow-600' },
  { id: 12, name: 'Ana Flores',       position: 'Mediocampista',  city: 'Montevideo',    country: '🇺🇾', age: 23, level: 'Semiprofesional', available: true,  stats: { key: 'Pases %', val: '88%'   }, avatar: 'AF', color: 'from-lime-400 to-lime-700' },
]

const positions = ['Todas las posiciones', 'Portero', 'Portera', 'Defensa', 'Defensora', 'Mediocampista', 'Delantero', 'Delantera']
const cities = ['Todas las ciudades', 'Bogotá', 'Medellín', 'Cali', 'Ciudad de México', 'Guadalajara', 'Buenos Aires', 'Santiago', 'Lima', 'Caracas', 'Quito', 'Montevideo']
const levels = ['Todos los niveles', 'Amateur', 'Semiprofesional', 'Profesional']

const FilterSelect = ({ label, value, onChange, options }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 cursor-pointer"
    >
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  </div>
)

const AthleteCard = ({ athlete, setPage }) => (
  <div
    onClick={() => setPage('athlete')}
    className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:border-primary-100 transition-all duration-200 cursor-pointer group"
  >
    <div className="flex items-start gap-4">
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${athlete.color} flex items-center justify-center text-white font-black text-sm flex-shrink-0 group-hover:scale-105 transition-transform`}>
        {athlete.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-gray-900 text-sm group-hover:text-primary-600 transition-colors">{athlete.name}</h3>
            <p className="text-gray-400 text-xs mt-0.5">{athlete.country} {athlete.city} · {athlete.age} años</p>
          </div>
          <div className={`flex-shrink-0 px-2 py-1 rounded-full text-xs font-semibold ${
            athlete.available
              ? 'bg-primary-100 text-primary-700'
              : 'bg-gray-100 text-gray-500'
          }`}>
            {athlete.available ? '● Disponible' : '○ No disponible'}
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-100">
            {athlete.position}
          </span>
          <span className="bg-purple-50 text-purple-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-purple-100">
            {athlete.level}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-gray-500">
            <span className="text-gray-400">{athlete.stats.key}: </span>
            <span className="font-bold text-gray-700">{athlete.stats.val}</span>
          </div>
          <span className="text-primary-500 text-xs font-semibold group-hover:underline">Ver perfil →</span>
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

  const filtered = useMemo(() => {
    return allAthletes.filter((a) => {
      const q = search.toLowerCase()
      if (q && !a.name.toLowerCase().includes(q) && !a.position.toLowerCase().includes(q)) return false
      if (position !== 'Todas las posiciones' && a.position !== position) return false
      if (city !== 'Todas las ciudades' && a.city !== city) return false
      if (level !== 'Todos los niveles' && a.level !== level) return false
      if (onlyAvailable && !a.available) return false
      return true
    })
  }, [search, position, city, level, onlyAvailable])

  const clearFilters = () => {
    setSearch('')
    setPosition('Todas las posiciones')
    setCity('Todas las ciudades')
    setLevel('Todos los niveles')
    setOnlyAvailable(false)
  }

  const hasFilters = search || position !== 'Todas las posiciones' || city !== 'Todas las ciudades' || level !== 'Todos los niveles' || onlyAvailable

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-black text-gray-900">Buscar Atletas</h1>
              <p className="text-gray-500 text-sm mt-1">
                {filtered.length} atletas encontrados
                {hasFilters && <span className="text-primary-600 font-medium"> con los filtros actuales</span>}
              </p>
            </div>
            <div className="bg-primary-50 border border-primary-100 rounded-xl px-4 py-2 text-sm text-primary-700 font-medium hidden sm:block">
              🏟️ Plan Club activo
            </div>
          </div>

          {/* Search bar */}
          <div className="relative mb-6">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Buscar por nombre o posición..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 text-sm bg-white"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
              <FilterSelect label="Posición" value={position} onChange={setPosition} options={positions} />
              <FilterSelect label="Ciudad" value={city} onChange={setCity} options={cities} />
              <FilterSelect label="Nivel" value={level} onChange={setLevel} options={levels} />
            </div>

            <div className="flex items-center gap-4 pb-1">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <div
                  onClick={() => setOnlyAvailable(!onlyAvailable)}
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    onlyAvailable ? 'bg-primary-500 border-primary-500' : 'border-gray-300 bg-white'
                  }`}
                >
                  {onlyAvailable && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-gray-600 font-medium">Solo disponibles</span>
              </label>

              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-gray-400 hover:text-gray-600 underline underline-offset-2 transition-colors"
                >
                  Limpiar
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">Sin resultados</h3>
            <p className="text-gray-400 text-sm">Intenta con otros filtros o términos de búsqueda.</p>
            <button onClick={clearFilters} className="mt-4 text-primary-600 font-semibold text-sm underline">
              Ver todos los atletas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((a) => (
              <AthleteCard key={a.id} athlete={a} setPage={setPage} />
            ))}
          </div>
        )}

        {/* Trial posting CTA */}
        <div className="mt-12 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white font-black text-xl mb-2">¿Buscas jugadores para una prueba?</h3>
            <p className="text-gray-400 text-sm">Publica una convocatoria y recibe postulaciones directas de atletas.</p>
          </div>
          <button className="flex-shrink-0 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm">
            Publicar Convocatoria
          </button>
        </div>
      </div>
    </div>
  )
}

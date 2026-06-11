import { useState } from 'react'

const navLinks = [
  { label: 'Inicio',         page: 'landing' },
  { label: 'Buscar atletas', page: 'search' },
  { label: 'Mi perfil',      page: 'athlete' },
  { label: 'Dashboard',      page: 'representante' },
]

export default function NavBar({ page, setPage }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          {/* Logo */}
          <button onClick={() => setPage('landing')} className="flex items-center gap-2 focus:outline-none">
            <div className="w-7 h-7 bg-primary-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">SF</span>
            </div>
            <span className="font-bold text-gray-900 text-base">
              Scout<span className="text-primary-600">Field</span>
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map(({ label, page: p }) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-3 py-2 rounded text-sm transition-colors ${
                  page === p
                    ? 'text-primary-600 font-semibold'
                    : 'text-gray-500 hover:text-gray-900 font-medium'
                }`}
              >
                {label}
                {page === p && <div className="h-0.5 bg-primary-600 mt-1 rounded-full" />}
              </button>
            ))}
          </div>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-2">
            <button className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded hover:bg-gray-100 transition-colors">
              Iniciar sesión
            </button>
            <button
              onClick={() => setPage('landing')}
              className="text-sm font-semibold bg-primary-600 hover:bg-primary-700 text-white px-4 py-1.5 rounded transition-colors"
            >
              Registrarse
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-gray-500 hover:text-gray-700"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menú"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-0.5">
          {navLinks.map(({ label, page: p }) => (
            <button
              key={p}
              onClick={() => { setPage(p); setMobileOpen(false) }}
              className={`w-full text-left px-3 py-2 rounded text-sm font-medium transition-colors ${
                page === p ? 'text-primary-600 bg-primary-50' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {label}
            </button>
          ))}
          <div className="pt-3 pb-1 flex gap-2 border-t border-gray-100 mt-3">
            <button className="flex-1 text-sm font-medium border border-gray-200 rounded py-2 text-gray-600">
              Iniciar sesión
            </button>
            <button className="flex-1 text-sm font-semibold bg-primary-600 text-white rounded py-2">
              Registrarse
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

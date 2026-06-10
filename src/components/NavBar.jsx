import { useState } from 'react'

const Logo = () => (
  <div className="flex items-center gap-2 cursor-pointer select-none">
    <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center shadow-sm">
      <span className="text-white font-black text-sm">SF</span>
    </div>
    <span className="text-xl font-black text-gray-900 tracking-tight">
      Scout<span className="text-primary-500">Field</span>
    </span>
  </div>
)

const navLinks = [
  { label: 'Inicio',        page: 'landing' },
  { label: 'Buscar Atletas',page: 'search' },
  { label: 'Mi Perfil',     page: 'athlete' },
  { label: 'Dashboard',     page: 'representante' },
]

export default function NavBar({ page, setPage }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div onClick={() => setPage('landing')}>
            <Logo />
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, page: p }) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  page === p
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
              Iniciar Sesión
            </button>
            <button
              onClick={() => setPage('landing')}
              className="text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
            >
              Registrarse
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <div className="w-5 h-0.5 bg-current mb-1" />
            <div className="w-5 h-0.5 bg-current mb-1" />
            <div className="w-5 h-0.5 bg-current" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
          {navLinks.map(({ label, page: p }) => (
            <button
              key={p}
              onClick={() => { setPage(p); setMobileOpen(false) }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                page === p ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {label}
            </button>
          ))}
          <div className="pt-2 flex gap-2">
            <button className="flex-1 text-sm font-medium border border-gray-200 rounded-lg py-2 text-gray-600">
              Iniciar Sesión
            </button>
            <button className="flex-1 text-sm font-semibold bg-primary-500 text-white rounded-lg py-2">
              Registrarse
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

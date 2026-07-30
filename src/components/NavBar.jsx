import { useState } from 'react'
import { useLang, LANGS } from '../i18n.jsx'

const HouseIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 11.5L12 4l9 7.5M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9" />
  </svg>
)

const CalendarIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 3v3m8-3v3M4.5 8h15M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
  </svg>
)

const ChatIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 11.5a8.5 8.5 0 01-12.36 7.55L3 20l1.05-3.16A8.5 8.5 0 1121 11.5z" />
  </svg>
)

const UsersIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h4v-1a4 4 0 00-3-3.87M9 20H5v-1a4 4 0 014-3.87m6-2a3 3 0 100-6 3 3 0 000 6zm-6 0a3 3 0 100-6 3 3 0 000 6zm0 6c-2.5 0-7 1.25-7 3.75V20h14v-.25C16 17.25 11.5 16 9 16z" />
  </svg>
)

const SearchIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-4.35-4.35M19 11a8 8 0 11-16 0 8 8 0 0116 0z" />
  </svg>
)

const UserPlusIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <circle cx="9" cy="8" r="3" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 20c0-3 3-5 7-5s7 2 7 5" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 8v6M16 11h6" />
  </svg>
)

const navIconsByType = {
  athlete: [
    { icon: HouseIcon,    labelKey: 'nav_inicio',        page: 'feed' },
    { icon: UserPlusIcon, labelKey: 'nav_red',           page: 'network' },
    { icon: CalendarIcon, labelKey: 'nav_convocatorias', page: 'convocatorias' },
    { icon: ChatIcon,     labelKey: 'nav_mensajes',      page: 'inbox', badge: 3 },
  ],
  representante: [
    { icon: HouseIcon,    labelKey: 'nav_inicio', page: 'feed' },
    { icon: UsersIcon,    labelKey: 'nav_roster', page: 'representante' },
    { icon: UserPlusIcon, labelKey: 'nav_red',    page: 'network' },
    { icon: SearchIcon,   labelKey: 'nav_buscar', page: 'search' },
    { icon: ChatIcon,     labelKey: 'nav_mensajes', page: 'inbox', badge: 3 },
  ],
  club: [
    { icon: HouseIcon,    labelKey: 'nav_inicio',        page: 'feed' },
    { icon: SearchIcon,   labelKey: 'nav_buscar',        page: 'search' },
    { icon: UserPlusIcon, labelKey: 'nav_red',           page: 'network' },
    { icon: CalendarIcon, labelKey: 'nav_convocatorias', page: 'convocatorias' },
    { icon: ChatIcon,     labelKey: 'nav_mensajes',      page: 'inbox', badge: 3 },
  ],
}

const dropdownByType = {
  athlete: [
    { labelKey: 'nav_miPerfil', page: 'athlete' },
    { labelKey: 'nav_config',   page: 'settings' },
  ],
  representante: [
    { labelKey: 'nav_miCatalogo', page: 'scout-profile' },
    { labelKey: 'nav_config',     page: 'settings' },
  ],
  club: [
    { labelKey: 'nav_perfilClub', page: 'club-profile' },
    { labelKey: 'nav_config',     page: 'settings' },
  ],
}

function LanguageSelector() {
  const { lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const current = LANGS.find((l) => l.code === lang) || LANGS[0]
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-sm text-gray-600 hover:bg-gray-100 rounded px-2 py-1.5 transition-colors"
        aria-label="Idioma"
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="hidden sm:inline text-xs font-medium uppercase">{current.code}</span>
        <span className="text-[8px] text-gray-400">▾</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setOpen(false) }}
              className={`w-full text-left px-3 py-2 text-sm flex items-center gap-2 hover:bg-gray-50 ${l.code === lang ? 'text-primary-700 font-semibold' : 'text-gray-600'}`}
            >
              <span className="text-base">{l.flag}</span> {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const initialsByType = {
  athlete: 'CM',
  representante: 'RV',
  club: 'CP',
}

export default function NavBar({ page, setPage, userType, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { t } = useLang()

  const loggedIn = userType !== null
  const navIcons = loggedIn ? navIconsByType[userType] : []
  const dropdownItems = loggedIn ? dropdownByType[userType] : []

  const go = (p) => {
    setPage(p)
    setMobileOpen(false)
    setMenuOpen(false)
  }

  return (
    <nav className={`sticky z-50 bg-white border-b border-gray-200 ${import.meta.env.DEV ? 'top-5' : 'top-0'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-[52px]">

          {/* Logo */}
          <button onClick={() => go('landing')} className="flex items-center gap-2 focus:outline-none">
            <div className="w-7 h-7 bg-primary-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">SF</span>
            </div>
            <span className="font-bold text-gray-900 text-base">
              Scout<span className="text-primary-600">Field</span>
            </span>
          </button>

          {/* Center icon nav — absolutely centered relative to the full navbar width */}
          {loggedIn && (
            <div className="hidden md:flex items-center gap-2 absolute left-1/2 -translate-x-1/2 h-full">
              {navIcons.map(({ icon: Icon, labelKey, page: p, badge }) => {
                const active = page === p
                return (
                  <button
                    key={labelKey}
                    onClick={() => go(p)}
                    className="flex flex-col items-center justify-center gap-0.5 h-full px-3 group"
                  >
                    <div className="relative">
                      <Icon className={`w-6 h-6 transition-colors ${active ? 'text-[#111]' : 'text-[#666] group-hover:text-[#111]'}`} />
                      {badge && (
                        <span className="absolute -top-1 -right-1.5 inline-flex items-center justify-center text-[9px] bg-primary-600 text-white rounded-full w-3.5 h-3.5">{badge}</span>
                      )}
                    </div>
                    <span className={`text-[11px] leading-none transition-colors ${active ? 'text-[#111]' : 'text-[#666] group-hover:text-[#111]'}`}>
                      {t(labelKey)}
                    </span>
                    <span className={`w-1.5 h-1.5 rounded-full bg-primary-600 transition-opacity ${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                  </button>
                )
              })}
            </div>
          )}

          {/* Right side */}
          {loggedIn ? (
            <div className="hidden md:flex items-center gap-2 mr-6">
              <LanguageSelector />
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-1.5 group"
                >
                  <span className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-semibold border-2 border-transparent transition-colors group-hover:border-[#1D9E75]">
                    {initialsByType[userType]}
                  </span>
                  <span className="text-[8px]" style={{ color: '#888' }}>▾</span>
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                    {dropdownItems.map(({ labelKey, page: p }) => (
                      <button
                        key={labelKey}
                        onClick={() => go(p)}
                        className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
                      >
                        {t(labelKey)}
                      </button>
                    ))}
                    <button
                      onClick={() => { onLogout(); setMenuOpen(false) }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 border-t border-gray-100"
                    >
                      {t('nav_logout')}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <LanguageSelector />
              <button onClick={() => go('gate')} className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded hover:bg-gray-100 transition-colors">
                {t('nav_login')}
              </button>
              <button
                onClick={() => go('gate')}
                className="text-sm font-semibold bg-primary-600 hover:bg-primary-700 text-white px-4 py-1.5 rounded transition-colors"
              >
                {t('nav_register')}
              </button>
            </div>
          )}

          {/* Mobile: language + toggle */}
          <div className="md:hidden flex items-center gap-1">
            <LanguageSelector />
            <button
              className="p-2 text-gray-500 hover:text-gray-700"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menú"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-0.5">
          {loggedIn ? (
            <>
              {navIcons.map(({ icon: Icon, labelKey, page: p, badge }) => {
                const active = page === p
                return (
                  <button
                    key={labelKey}
                    onClick={() => go(p)}
                    className={`w-full text-left px-3 py-2 rounded text-sm transition-colors flex items-center gap-2 ${
                      active ? 'bg-primary-50 font-semibold' : 'text-gray-600 hover:bg-gray-50 font-medium'
                    }`}
                    style={active ? { color: '#1D9E75' } : undefined}
                  >
                    <Icon className={`w-5 h-5 ${active ? 'text-[#111]' : 'text-[#666]'}`} style={active ? { color: '#1D9E75' } : undefined} />
                    {t(labelKey)}
                    {badge && (
                      <span className="inline-flex items-center justify-center text-xs bg-primary-600 text-white rounded-full w-4 h-4">{badge}</span>
                    )}
                  </button>
                )
              })}
              <div className="pt-2 mt-2 border-t border-gray-100">
                {dropdownItems.map(({ labelKey, page: p }) => (
                  <button
                    key={labelKey}
                    onClick={() => go(p)}
                    className="w-full text-left px-3 py-2 rounded text-sm text-gray-600 hover:bg-gray-50 font-medium"
                  >
                    {t(labelKey)}
                  </button>
                ))}
                <button
                  onClick={() => { onLogout(); setMobileOpen(false) }}
                  className="w-full text-left px-3 py-2 rounded text-sm text-gray-600 hover:bg-gray-50 font-medium"
                >
                  {t('nav_logout')}
                </button>
              </div>
            </>
          ) : (
            <div className="pt-1 pb-1 flex gap-2">
              <button onClick={() => go('gate')} className="flex-1 text-sm font-medium border border-gray-200 rounded py-2 text-gray-600">
                {t('nav_login')}
              </button>
              <button onClick={() => go('gate')} className="flex-1 text-sm font-semibold bg-primary-600 text-white rounded py-2">
                {t('nav_register')}
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}

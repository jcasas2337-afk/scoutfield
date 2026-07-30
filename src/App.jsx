import { useState, useEffect } from 'react'
import NavBar from './components/NavBar.jsx'
import LandingPage from './components/LandingPage.jsx'
import AthleteProfile from './components/AthleteProfile.jsx'
import ClubSearch from './components/ClubSearch.jsx'
import RepresentanteDashboard from './components/RepresentanteDashboard.jsx'
import ScoutProfile from './components/ScoutProfile.jsx'
import ClubProfile from './components/ClubProfile.jsx'
import NetworkPage from './components/NetworkPage.jsx'
import AthleteFeed from './components/AthleteFeed.jsx'
import ClubFeed from './components/ClubFeed.jsx'
import RepFeed from './components/RepFeed.jsx'
import ConvocatoriasPage from './components/ConvocatoriasPage.jsx'
import AthleteOnboarding from './components/AthleteOnboarding.jsx'
import ClubOnboarding from './components/ClubOnboarding.jsx'
import RepresentanteOnboarding from './components/RepresentanteOnboarding.jsx'
import Inbox from './components/Inbox.jsx'
import PricingPage from './components/PricingPage.jsx'
import GatePage from './components/GatePage.jsx'
import Settings from './components/Settings.jsx'

const NO_NAV = ['onboarding-athlete', 'onboarding-club', 'onboarding-representante', 'gate']
const PROTECTED = ['search', 'athlete', 'representante', 'inbox', 'scout-profile', 'club-profile', 'network', 'feed', 'convocatorias', 'settings']

const VIEW_OPTIONS = [
  { label: 'Sin sesión', value: null },
  { label: 'Atleta',     value: 'athlete' },
  { label: 'Rep',        value: 'representante' },
  { label: 'Club',       value: 'club' },
]

function DevSwitcher({ userType, setUserType }) {
  if (!import.meta.env.DEV) return null
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-5 bg-gray-900/80 text-white text-[8px] flex items-center justify-center gap-1.5">
      <span className="text-gray-400">Vista:</span>
      {VIEW_OPTIONS.map(({ label, value }) => (
        <button
          key={label}
          onClick={() => setUserType(value)}
          className={`px-1.5 py-px rounded transition-colors ${
            userType === value ? 'bg-primary-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          [ {label} ]
        </button>
      ))}
    </div>
  )
}

function StickyCTABar({ onCreateProfile }) {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const show = visible && !dismissed

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 h-[52px] w-full bg-white flex items-center justify-between gap-3 px-4 sm:px-6 transition-transform duration-300 ease-out"
      style={{
        borderTop: '1px solid #e5e5e5',
        boxShadow: '0 -2px 10px rgba(0,0,0,0.08)',
        transform: show ? 'translateY(0)' : 'translateY(100%)',
      }}
    >
      <div className="flex items-center gap-3 min-w-0">
        <button onClick={() => setDismissed(true)} aria-label="Cerrar" className="text-gray-400 hover:text-gray-600 p-1 flex-shrink-0">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <p className="text-xs sm:text-sm font-medium text-gray-700 truncate">¿Eres jugador? Tu perfil es gratis.</p>
      </div>
      <button
        onClick={() => { setDismissed(true); onCreateProfile() }}
        className="text-white font-semibold text-xs sm:text-sm px-3 sm:px-4 py-2 rounded transition-colors flex-shrink-0"
        style={{ backgroundColor: '#1D9E75' }}
      >
        Crear perfil ahora
      </button>
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState('landing')
  const [userType, setUserType] = useState(null)
  const [intendedPage, setIntendedPage] = useState(null)
  const [viewedClub, setViewedClub] = useState(null)
  const loggedIn = userType !== null

  const goTo = (target) => {
    if (PROTECTED.includes(target) && !loggedIn) {
      setIntendedPage(target)
      setPage('gate')
      return
    }
    setViewedClub(null) // normal navigation shows your own profile, not a viewed entity
    setPage(target)
  }

  const viewClub = (entity) => {
    setViewedClub(entity)
    setPage('club-profile')
  }

  const handleLogin = (role) => {
    setUserType(role === 'club' ? 'club' : role === 'representante' ? 'representante' : 'athlete')
    setPage(intendedPage || 'search')
  }

  const handleLogout = () => {
    setUserType(null)
    setPage('landing')
  }

  return (
    <div className={`min-h-screen bg-gray-50 ${import.meta.env.DEV ? 'pt-5' : ''}`}>
      <DevSwitcher userType={userType} setUserType={setUserType} />
      {!NO_NAV.includes(page) && <NavBar page={page} setPage={goTo} userType={userType} onLogout={handleLogout} />}
      {page === 'landing'               && <LandingPage setPage={goTo} />}
      {page === 'athlete'               && <AthleteProfile setPage={goTo} />}
      {page === 'search'                && <ClubSearch setPage={goTo} />}
      {page === 'representante'         && <RepresentanteDashboard setPage={goTo} />}
      {page === 'scout-profile'         && <ScoutProfile setPage={goTo} />}
      {page === 'club-profile'          && <ClubProfile setPage={goTo} viewedClub={viewedClub} />}
      {page === 'network'               && <NetworkPage setPage={goTo} onViewClub={viewClub} userType={userType} />}
      {page === 'feed' && userType === 'club'          && <ClubFeed setPage={goTo} />}
      {page === 'feed' && userType === 'representante' && <RepFeed setPage={goTo} />}
      {page === 'feed' && (userType === 'athlete' || userType === null) && <AthleteFeed setPage={goTo} />}
      {page === 'convocatorias'         && <ConvocatoriasPage setPage={goTo} userType={userType} />}
      {page === 'inbox'                 && <Inbox />}
      {page === 'settings'              && <Settings />}
      {page === 'precios'               && <PricingPage setPage={goTo} />}
      {page === 'gate'                  && <GatePage setPage={setPage} onLogin={handleLogin} />}
      {page === 'onboarding-athlete'    && <AthleteOnboarding setPage={setPage} />}
      {page === 'onboarding-club'       && <ClubOnboarding setPage={setPage} />}
      {page === 'onboarding-representante' && <RepresentanteOnboarding setPage={setPage} />}
      {!NO_NAV.includes(page) && !loggedIn && (
        <StickyCTABar onCreateProfile={() => setPage('onboarding-athlete')} />
      )}
    </div>
  )
}

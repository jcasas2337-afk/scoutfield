import { useState } from 'react'
import NavBar from './components/NavBar.jsx'
import LandingPage from './components/LandingPage.jsx'
import AthleteProfile from './components/AthleteProfile.jsx'
import ClubSearch from './components/ClubSearch.jsx'
import RepresentanteDashboard from './components/RepresentanteDashboard.jsx'
import AthleteOnboarding from './components/AthleteOnboarding.jsx'
import ClubOnboarding from './components/ClubOnboarding.jsx'
import RepresentanteOnboarding from './components/RepresentanteOnboarding.jsx'

const NO_NAV = ['onboarding-athlete', 'onboarding-club', 'onboarding-representante']

export default function App() {
  const [page, setPage] = useState('landing')

  return (
    <div className="min-h-screen bg-gray-50">
      {!NO_NAV.includes(page) && <NavBar page={page} setPage={setPage} />}
      {page === 'landing'               && <LandingPage setPage={setPage} />}
      {page === 'athlete'               && <AthleteProfile setPage={setPage} />}
      {page === 'search'                && <ClubSearch setPage={setPage} />}
      {page === 'representante'         && <RepresentanteDashboard setPage={setPage} />}
      {page === 'onboarding-athlete'    && <AthleteOnboarding setPage={setPage} />}
      {page === 'onboarding-club'       && <ClubOnboarding setPage={setPage} />}
      {page === 'onboarding-representante' && <RepresentanteOnboarding setPage={setPage} />}
    </div>
  )
}

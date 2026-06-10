import { useState } from 'react'
import NavBar from './components/NavBar.jsx'
import LandingPage from './components/LandingPage.jsx'
import AthleteProfile from './components/AthleteProfile.jsx'
import ClubSearch from './components/ClubSearch.jsx'
import RepresentanteDashboard from './components/RepresentanteDashboard.jsx'

export default function App() {
  const [page, setPage] = useState('landing')

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar page={page} setPage={setPage} />
      {page === 'landing'      && <LandingPage setPage={setPage} />}
      {page === 'athlete'      && <AthleteProfile setPage={setPage} />}
      {page === 'search'       && <ClubSearch setPage={setPage} />}
      {page === 'representante'&& <RepresentanteDashboard setPage={setPage} />}
    </div>
  )
}

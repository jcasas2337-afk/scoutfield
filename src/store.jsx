import { createContext, useContext, useState } from 'react'

// Seeded convocatorias live in the shared store so the Convocatorias page AND
// club profiles read from the same source, and newly created ones persist
// across navigation (within the session).
const seededConvocatorias = [
  {
    id: 'seed-1', club: 'FC Santa Fe', verified: true, title: 'Prueba abierta: Portero',
    city: 'Bogotá', date: '20 jun', time: '9:00 AM', place: 'Sede deportiva El Campín',
    level: 'Profesional', position: 'Portero', birthYears: '2002-2006', urgency: 'Urgente', cost: 'Sin costo',
    requirements: 'Traer documento, guayos y guantes propios.',
    phone: '+57 300 123 4567', instagram: '@fcsantafe',
    applicants: ['Carlos Mendoza', 'Julián Torres', 'Esteban Rojas'],
  },
  {
    id: 'seed-2', club: 'Millonarios FC', verified: true, title: 'Prueba abierta: Lateral derecho',
    city: 'Bogotá', date: '28 jun', time: '3:00 PM', place: 'Complejo deportivo norte',
    level: 'División A', position: 'Lateral derecho', birthYears: '2003-2005', urgency: 'Próxima semana', cost: 'Sin costo',
    requirements: 'Experiencia en liga aficionada.',
    phone: '+57 301 555 8899', instagram: '@millosfc',
    applicants: ['Mateo Gutiérrez'],
  },
  {
    id: 'seed-3', club: 'Club América', verified: false, title: 'Convocatoria: Portero Sub-23',
    city: 'Ciudad de México', date: '5 jul', time: '10:00 AM', place: 'Centro de formación Coapa',
    level: 'Profesional', position: 'Portero', birthYears: '2003-2006', urgency: 'Próxima semana', cost: 'S/10',
    requirements: 'Estatura mínima 1.85m.',
    phone: '+52 55 1234 5678', instagram: '@clubamerica',
    applicants: [],
  },
  {
    id: 'seed-4', club: 'Deportivo Cali', verified: true, title: 'Prueba abierta: Delantero',
    city: 'Cali', date: '12 jul', time: '8:30 AM', place: 'Estadio de Palmaseca',
    level: 'Amateur', position: 'Delantero', birthYears: 'Todas las edades', urgency: 'Próxima semana', cost: 'Sin costo',
    requirements: 'Traer indumentaria deportiva.',
    phone: '+57 315 222 3344', instagram: '@asociaciondeportivocali',
    applicants: ['Sebastián López'],
  },
  {
    id: 'seed-5', club: 'Deportes Tolima', verified: false, title: 'Portero Sub-20',
    city: 'Ibagué', date: '28 jun', time: '9:00 AM', place: 'Cancha Municipal Ibagué',
    level: 'Amateur', position: 'Portero', birthYears: '2005-2007', urgency: 'Esta semana', cost: 'Sin costo', color: 'bg-green-600 text-white',
    requirements: 'Presentarse 30 min antes.',
    phone: '+57 310 444 5566', instagram: '@cdtolima',
    applicants: [],
  },
]

const PubContext = createContext(null)

export function PublicationsProvider({ children }) {
  const [posts, setPosts] = useState([])
  const [convocatorias, setConvocatorias] = useState(seededConvocatorias)

  const addPost = (post) =>
    setPosts((p) => [{ id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, ...post }, ...p])

  const addConvocatoria = (c) =>
    setConvocatorias((cs) => [{ id: `conv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, ...c }, ...cs])

  const removePost = (id) => setPosts((p) => p.filter((x) => x.id !== id))
  const removeConvocatoria = (id) => setConvocatorias((cs) => cs.filter((x) => x.id !== id))

  return (
    <PubContext.Provider value={{ posts, convocatorias, addPost, addConvocatoria, removePost, removeConvocatoria }}>
      {children}
    </PubContext.Provider>
  )
}

export const usePublications = () => useContext(PubContext)

const KEY = 'sf_autoApproveConnections'

export const getAutoApprove = () => {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export const setAutoApprove = (value) => {
  try {
    localStorage.setItem(KEY, value ? '1' : '0')
  } catch {
    /* ignore */
  }
}

const ENTITY_KEY = 'sf_clubEntityType'

export const getEntityType = () => {
  try {
    return localStorage.getItem(ENTITY_KEY) || 'Club profesional'
  } catch {
    return 'Club profesional'
  }
}

export const setEntityType = (value) => {
  try {
    localStorage.setItem(ENTITY_KEY, value)
  } catch {
    /* ignore */
  }
}

export const subtypeLabel = (t) =>
  t === 'Academia / club formativo' ? 'Academia' : t === 'Entrenador / cuerpo técnico' ? 'Entrenador' : 'Club profesional'

const CLUB_KEY = 'sf_clubProfile'

export const getClubProfile = () => {
  try {
    const raw = localStorage.getItem(CLUB_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const setClubProfile = (obj) => {
  try {
    localStorage.setItem(CLUB_KEY, JSON.stringify(obj))
  } catch {
    /* ignore */
  }
}

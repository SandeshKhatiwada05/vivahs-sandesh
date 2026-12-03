import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_TEMPLATE_ID, TEMPLATES } from '../data/templates'

function readRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const path = raw.startsWith('/') ? raw : `/${raw}`
  const parts = path.split('/').filter(Boolean)

  if (parts[0] === 'designer') {
    const candidate = parts[1]
    const templateId = TEMPLATES.some((template) => template.id === candidate)
      ? candidate
      : DEFAULT_TEMPLATE_ID
    return { name: 'designer', templateId }
  }

  return { name: 'home' }
}

export function useHashRoute() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = useCallback((path, { replace = false } = {}) => {
    const target = `#${path.startsWith('/') ? path : `/${path}`}`
    if (window.location.hash === target) {
      setRoute(readRoute())
      return
    }
    if (replace) {
      window.history.replaceState(null, '', target)
      setRoute(readRoute())
    } else {
      window.location.hash = target
    }
  }, [])

  const openDesigner = useCallback(
    (templateId = DEFAULT_TEMPLATE_ID, options) => {
      const safeId = TEMPLATES.some((template) => template.id === templateId)
        ? templateId
        : DEFAULT_TEMPLATE_ID
      navigate(`/designer/${safeId}`, options)
    },
    [navigate],
  )

  const openHome = useCallback(
    (options) => {
      navigate('/', options)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [navigate],
  )

  return { route, navigate, openDesigner, openHome }
}

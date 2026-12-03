import { useCallback, useMemo, useState } from 'react'
import { createEmptyInvitation, EMPTY_INVITATION, INVITATION_FIELDS } from '../data/defaultInvitation'

/**
 * The single source of truth for invitation content.
 * Kept at the app level so switching pages or templates never loses copy.
 */
export function useInvitation(initialLanguage = 'en') {
  const [data, setData] = useState(createEmptyInvitation)
  const [language, setLanguage] = useState(initialLanguage)

  const updateField = useCallback((field, value) => {
    if (!INVITATION_FIELDS.includes(field)) return
    setData((current) => (current[field] === value ? current : { ...current, [field]: value }))
  }, [])

  const reset = useCallback(() => {
    setData(createEmptyInvitation())
  }, [])

  const filledCount = useMemo(
    () => INVITATION_FIELDS.filter((field) => String(data[field] ?? '').trim()).length,
    [data],
  )

  const isDirty = filledCount > 0
  const isEmpty = filledCount === 0
  const totalFields = INVITATION_FIELDS.length

  return {
    data,
    empty: EMPTY_INVITATION,
    language,
    setLanguage,
    updateField,
    reset,
    isDirty,
    isEmpty,
    filledCount,
    totalFields,
    completion: Math.round((filledCount / totalFields) * 100),
  }
}

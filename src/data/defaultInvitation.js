/**
 * The single, canonical invitation data shape.
 *
 * Every template receives exactly this object (after presentation fallbacks
 * have been resolved by <InvitationPreview />). User state always starts with
 * empty strings — fallback copy lives only in FALLBACK_INVITATION and is
 * never written back into form state.
 */
export const EMPTY_INVITATION = Object.freeze({
  groomName: '',
  brideName: '',
  groomParents: '',
  brideParents: '',
  invitationMessage: '',
  sanskritBlessing: '',
  weddingDate: '',
  weddingTime: '',
  weddingVenue: '',
  receptionDate: '',
  receptionTime: '',
  receptionVenue: '',
  processionTime: '',
  hostName: '',
  contactNumber: '',
})

/** Presentation-only copy. Never merged into form state. */
export const FALLBACK_INVITATION = Object.freeze({
  groomName: 'Mr Groom',
  brideName: 'Mrs Bride',
  groomParents: 'आदरणीय परिवार',
  brideParents: 'आदरणीय परिवार',
  invitationMessage:
    'स्नेह र आशीर्वादका साथ, हाम्रा सन्तानको शुभ विवाह समारोहमा उपस्थित भई वर-वधूलाई आशीर्वाद प्रदान गरिदिनुहुन अनुरोध छ।',
  sanskritBlessing: 'ॐ श्री गणेशाय नमः',
  weddingDate: 'शुभ दिन',
  weddingTime: 'शुभ साइत',
  weddingVenue: 'विवाह मण्डप',
  receptionDate: 'शुभ दिन',
  receptionTime: 'शुभ साइत',
  receptionVenue: 'स्वागत कक्ष',
  processionTime: 'शुभ साइत',
  hostName: 'आदरणीय परिवार',
  contactNumber: '९८XXXXXXXXXX',
})

export const INVITATION_FIELDS = Object.keys(EMPTY_INVITATION)

export function createEmptyInvitation() {
  return { ...EMPTY_INVITATION }
}

/** Merge entered values over fallbacks for presentation only. */
export function resolveInvitation(data) {
  const resolved = {}
  for (const key of INVITATION_FIELDS) {
    const value = typeof data?.[key] === 'string' ? data[key].trim() : ''
    resolved[key] = value || FALLBACK_INVITATION[key]
  }
  return resolved
}

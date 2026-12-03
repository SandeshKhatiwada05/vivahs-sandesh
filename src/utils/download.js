export function sanitizeFileName(value, fallback = 'vivah-sandesh-invitation') {
  const cleaned = String(value ?? '')
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .toLowerCase()
    .slice(0, 70)
  return cleaned || fallback
}

export function invitationFileName(data, extension = 'png') {
  const couple = [data?.groomName, data?.brideName]
    .map((name) => String(name ?? '').trim())
    .filter(Boolean)
    .join('-')
  const base = sanitizeFileName(couple || 'vivah-sandesh-invitation')
  return `${base}.${extension}`
}

export function downloadDataUrl(dataUrl, fileName) {
  const anchor = document.createElement('a')
  anchor.href = dataUrl
  anchor.download = fileName
  anchor.rel = 'noopener'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
}

export function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob)
  downloadDataUrl(url, fileName)
  window.setTimeout(() => URL.revokeObjectURL(url), 4000)
}

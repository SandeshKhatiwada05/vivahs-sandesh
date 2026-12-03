const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९']

const MONTHS = {
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  ne: [
    'जनवरी',
    'फेब्रुअरी',
    'मार्च',
    'अप्रिल',
    'मे',
    'जुन',
    'जुलाई',
    'अगस्ट',
    'सेप्टेम्बर',
    'अक्टोबर',
    'नोभेम्बर',
    'डिसेम्बर',
  ],
}

const WEEKDAYS = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  ne: ['आइतबार', 'सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार'],
}

export function toDevanagariDigits(value) {
  return String(value ?? '').replace(/\d/g, (digit) => DEVANAGARI_DIGITS[Number(digit)])
}

export function toLatinDigits(value) {
  return String(value ?? '').replace(/[०-९]/g, (digit) =>
    String('०१२३४५६७८९'.indexOf(digit)),
  )
}

function parseIsoDate(value) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const [year, month, day] = value.split('-').map(Number)
  if (!year || !month || !day) return null
  const date = new Date(year, month - 1, day)
  if (Number.isNaN(date.getTime())) return null
  return date
}

/**
 * Dates are stored as ISO date input values (Gregorian / AD). We present them
 * clearly in either language instead of silently converting calendars.
 */
export function formatDate(value, language = 'en', options = {}) {
  const date = parseIsoDate(value)
  if (!date) return value
  const { withWeekday = false, short = false } = options
  const month = MONTHS[language]?.[date.getMonth()] ?? MONTHS.en[date.getMonth()]
  const day = date.getDate()
  const year = date.getFullYear()

  if (language === 'ne') {
    const weekday = withWeekday ? `${WEEKDAYS.ne[date.getDay()]}, ` : ''
    return `${weekday}${toDevanagariDigits(day)} ${month} ${toDevanagariDigits(year)}`
  }

  const weekday = withWeekday ? `${WEEKDAYS.en[date.getDay()]}, ` : ''
  if (short) return `${weekday}${day} ${month.slice(0, 3)} ${year}`
  return `${weekday}${day} ${month} ${year}`
}

function to12Hour(hours, minutes) {
  const suffix = hours >= 12 ? 'PM' : 'AM'
  const hour = hours % 12 || 12
  return { hour, minutes, suffix }
}

export function formatTime(value, language = 'en') {
  if (!value || !/^\d{1,2}:\d{2}/.test(value)) return value
  const [rawHour, rawMinute] = value.split(':').map(Number)
  if (Number.isNaN(rawHour) || Number.isNaN(rawMinute)) return value
  const minutes = String(rawMinute).padStart(2, '0')

  if (language === 'ne') {
    const { hour } = to12Hour(rawHour, rawMinute)
    let period = 'बिहान'
    if (rawHour >= 12 && rawHour < 16) period = 'दिउँसो'
    else if (rawHour >= 16 && rawHour < 19) period = 'साँझ'
    else if (rawHour >= 19 || rawHour < 4) period = 'बेलुका'
    return `${period} ${toDevanagariDigits(hour)}:${toDevanagariDigits(minutes)}`
  }

  const { hour, suffix } = to12Hour(rawHour, rawMinute)
  return `${hour}:${minutes} ${suffix}`
}

export function formatPhone(value, language = 'en') {
  if (!value) return value
  return language === 'ne' ? toDevanagariDigits(value) : value
}

/** Keep long names beautiful rather than letting them collide with artwork. */
export function fitNameSize(name, base = 108, minimum = 54) {
  const length = Array.from(name ?? '').length
  if (length <= 13) return base
  return Math.max(minimum, Math.round(base * (13 / length) ** 0.62))
}

export function monogram(groom, bride) {
  const a = Array.from(groom ?? '').find((char) => /\S/.test(char)) ?? ''
  const b = Array.from(bride ?? '').find((char) => /\S/.test(char)) ?? ''
  return `${a}${b}`.toUpperCase()
}

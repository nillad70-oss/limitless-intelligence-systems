// Evergreen class schedule — change these three lines and every page,
// confirmation and reminder follows automatically.
export const CLASS_NAME = 'Skills To Income'
export const CLASS_WEEKDAY = 6 // 0=Sun … 6=Sat
export const CLASS_HOUR_ET = 11 // 11 AM Eastern

const TZ = 'America/New_York'

function etParts(d: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'short',
    }).formatToParts(d).map((x) => [x.type, x.value]),
  )
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday)
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, min: +p.minute, wd }
}

// Offset (minutes) of Eastern time from UTC on a given UTC instant
function etOffsetMin(d: Date) {
  const p = etParts(d)
  const asUtc = Date.UTC(p.y, p.m - 1, p.d, p.h, p.min)
  return Math.round((asUtc - d.getTime()) / 60000)
}

/** Next class start. Registration stays on "this Saturday" until 1 hour after it starts. */
export function nextClass(now = new Date()) {
  const p = etParts(now)
  let add = (CLASS_WEEKDAY - p.wd + 7) % 7
  const minutesNow = p.h * 60 + p.min
  if (add === 0 && minutesNow >= CLASS_HOUR_ET * 60 + 60) add = 7
  const guess = new Date(Date.UTC(p.y, p.m - 1, p.d + add, CLASS_HOUR_ET, 0))
  const start = new Date(guess.getTime() - etOffsetMin(guess) * 60000)
  const label = new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'long', month: 'long', day: 'numeric' }).format(start)
  return { start, iso: start.toISOString(), label, time: `${CLASS_HOUR_ET > 12 ? CLASS_HOUR_ET - 12 : CLASS_HOUR_ET}:00 ${CLASS_HOUR_ET >= 12 ? 'PM' : 'AM'} Eastern (ET)` }
}

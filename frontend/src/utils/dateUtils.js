/** Dates travel as 'YYYY-MM-DD' strings; these helpers keep all parsing in local time. */
export const toIsoDate = (date) => date.toLocaleDateString('en-CA')

export const parseIsoDate = (isoDate) => new Date(`${isoDate}T00:00:00`)

export function addDays(date, days) {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

/** Weeks start on Monday. */
export function getWeekStart(date) {
  const daysSinceMonday = (date.getDay() + 6) % 7
  const weekStart = addDays(date, -daysSinceMonday)
  weekStart.setHours(0, 0, 0, 0)
  return weekStart
}

export const formatDayAndMonth = (isoDate) =>
  parseIsoDate(isoDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

export const formatMonthAndYear = (isoDate) =>
  parseIsoDate(isoDate).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

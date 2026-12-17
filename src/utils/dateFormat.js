const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

export function formatDueDate(dateValue) {
  if (!dateValue) return 'No due date'
  const parts = dateValue.split('-')
  if (parts.length !== 3) return dateValue
  const year = parts[0]
  const monthIndex = Number(parts[1]) - 1
  const day = String(Number(parts[2])).padStart(2, '0')
  const monthName = MONTHS[monthIndex]
  if (!monthName) return dateValue
  return `${day} ${monthName} ${year}`
}

export function formatRaisedDateTime(isoString) {
  if (!isoString) return ''
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return isoString
  const day = String(date.getDate()).padStart(2, '0')
  const month = MONTHS[date.getMonth()]
  const year = date.getFullYear()
  const hours24 = date.getHours()
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const suffix = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 || 12
  return `${day} ${month} ${year}, ${hours12}:${minutes} ${suffix}`
}

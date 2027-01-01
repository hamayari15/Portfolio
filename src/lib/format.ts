const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const

/** '2023-07' → 'Jul 2023'; 'present' → 'Present'. */
export function formatMonth(value: string): string {
  if (value === 'present') return 'Present'
  const [year, month] = value.split('-')
  const idx = Number(month) - 1
  return idx >= 0 && idx < 12 ? `${MONTHS[idx]} ${year}` : value
}

export function formatRange(start: string, end: string): string {
  return `${formatMonth(start)} to ${formatMonth(end)}`
}

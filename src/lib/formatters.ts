const yenFormatter = new Intl.NumberFormat('en-JP', {
  style: 'currency',
  currency: 'JPY',
  maximumFractionDigits: 0,
})

const demoDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatAnnualSalary(amount: number) {
  return yenFormatter.format(amount)
}

export function formatMonthlyRent(amount: number) {
  return yenFormatter.format(amount)
}

export function formatDemoDate(date: string) {
  return demoDateFormatter.format(new Date(`${date}T00:00:00Z`))
}

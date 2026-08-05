import type { Language } from '@/types/app'

function getYenFormatter(language: Language) {
  return new Intl.NumberFormat(language === 'ja' ? 'ja-JP' : 'en-JP', {
    style: 'currency',
    currency: 'JPY',
    maximumFractionDigits: 0,
  })
}

function getDemoDateFormatter(language: Language) {
  return new Intl.DateTimeFormat(language === 'ja' ? 'ja-JP' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function formatAnnualSalary(amount: number, language: Language = 'en') {
  return getYenFormatter(language).format(amount)
}

export function formatMonthlyRent(amount: number, language: Language = 'en') {
  return getYenFormatter(language).format(amount)
}

export function formatDemoDate(date: string, language: Language = 'en') {
  return getDemoDateFormatter(language).format(new Date(`${date}T00:00:00Z`))
}

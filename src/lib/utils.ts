import { Subscription } from './types'

export function calculateMonthlyAmount(sub: Subscription): number {
  switch (sub.billing_cycle) {
    case 'weekly':
      return sub.amount * 4.33
    case 'monthly':
      return sub.amount
    case 'quarterly':
      return sub.amount / 3
    case 'yearly':
      return sub.amount / 12
    default:
      return sub.amount
  }
}

export function calculateYearlyAmount(sub: Subscription): number {
  switch (sub.billing_cycle) {
    case 'weekly':
      return sub.amount * 52
    case 'monthly':
      return sub.amount * 12
    case 'quarterly':
      return sub.amount * 4
    case 'yearly':
      return sub.amount
    default:
      return sub.amount
  }
}

export function getDaysUntilRenewal(nextRenewal: string): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const renewal = new Date(nextRenewal)
  renewal.setHours(0, 0, 0, 0)
  const diffTime = renewal.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

export function getNextRenewalDate(currentDate: string, billingCycle: Subscription['billing_cycle']): string {
  const date = new Date(currentDate)
  switch (billingCycle) {
    case 'weekly':
      date.setDate(date.getDate() + 7)
      break
    case 'monthly':
      date.setMonth(date.getMonth() + 1)
      break
    case 'quarterly':
      date.setMonth(date.getMonth() + 3)
      break
    case 'yearly':
      date.setFullYear(date.getFullYear() + 1)
      break
  }
  return date.toISOString().split('T')[0]
}

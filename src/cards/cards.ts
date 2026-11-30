// Shared card logic. The page picks its trip by <html data-trip>, as the PayPay pages do,
// so cards.html and cards-tokyo.html run the same code with their own offers and records.
import { TRIP_END } from '../paypay/campaigns'
import { hokkaido } from './trips/hokkaido'
import { tokyo } from './trips/tokyo'
import type { Card, Period } from './types'

export * from './types'

const trips = { hokkaido, tokyo }
const tripName = document.documentElement.dataset.trip
if (tripName !== 'hokkaido' && tripName !== 'tokyo') throw new Error(`<html data-trip> must be hokkaido or tokyo, got ${tripName}`)
const trip = trips[tripName]

export const STORAGE_KEY = trip.storageKey
export const CHECKED_ON = trip.checkedOn
export const cards = trip.cards
export const counterHotels = trip.counterHotels

export function periodKey(p: Period, date: string): string {
  return p === 'calendar' ? date.slice(0, 7) : 'trip'
}

export function periodLabel(p: Period, date: string): string {
  if (p === 'calendar') return `${Number(date.slice(5, 7))} 月`
  if (p === 'billing') return '整趟（帳單週期依結帳日，保守算同一期）'
  return `整個活動 ${trip.campaignSpan}`
}

/** First day of the next calendar month when it falls within the trip, else null. */
export function nextReset(p: Period, date: string): string | null {
  if (p !== 'calendar') return null
  const [y, m] = date.split('-').map(Number)
  const next = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, '0')}-01`
  return next <= TRIP_END ? next : null
}

/** Settings key of the requirement that applies on `date`. */
export function requirementKey(card: Card, date: string): string {
  return card.requires?.kind === 'monthly' ? `${card.id}:${date.slice(0, 7)}` : card.id
}

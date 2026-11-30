// Shared PayPay logic. The page picks its trip by <html data-trip>, so paypay.html and
// paypay-tokyo.html run the same code with their own campaigns, dates and saved records.
import { hokkaido } from './trips/hokkaido'
import { tokyo } from './trips/tokyo'
import type { Campaign, PeriodKind, Plan, Settings } from './types'

export * from './types'

const trips = { hokkaido, tokyo }
const tripName = document.documentElement.dataset.trip
if (tripName !== 'hokkaido' && tripName !== 'tokyo') throw new Error(`<html data-trip> must be hokkaido or tokyo, got ${tripName}`)
const trip = trips[tripName]

export const STORAGE_KEY = trip.storageKey
export const TRIP_START = trip.start
export const TRIP_END = trip.end
export const CHECKED_ON = trip.checkedOn
export const campaigns = trip.campaigns
export const plans = trip.plans
export const unavailable = trip.unavailable
export const ROUNDING_NOTE = trip.roundingNote

export const defaultSettings: Settings = {
  rate: 0.21,
  taishinAutoDebit: true,
  registered: {},
  full: {},
}

export function rateOf(c: Campaign, s: Settings): number {
  return typeof c.rate === 'function' ? c.rate(s) : c.rate
}

export function isRegistered(c: Campaign, s: Settings, date: string): boolean {
  const r = c.register
  if (!r) return true
  const month = date.slice(0, 7)
  if (!r.carries) return !!s.registered[`${r.key}:${month}`]
  return Object.keys(s.registered).some((k) => k.startsWith(`${r.key}:`) && k.slice(r.key.length + 1) <= month)
}

/** Campaigns of a plan that pay on `date`: running then, and registered when that is required. */
export function planCampaigns(plan: Plan, s: Settings, date: string): Campaign[] {
  return plan.campaignIds
    .map((id) => campaigns[id])
    .filter((c) => date >= c.start && date <= c.end && isRegistered(c, s, date))
}

// ---- Dates and periods. Dates are YYYY-MM-DD strings in Taiwan time, because the wallets
// record and count payments by their own (Taiwan) transaction time.

function toDate(d: string): Date {
  const [y, m, day] = d.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, day))
}

export function addDays(d: string, n: number): string {
  const x = toDate(d)
  x.setUTCDate(x.getUTCDate() + n)
  return x.toISOString().slice(0, 10)
}

export function shortDate(d: string): string {
  const [, m, day] = d.split('-')
  return `${Number(m)}/${Number(day)}`
}

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

export function dateWithWeekday(d: string): string {
  return `${shortDate(d)}（${WEEKDAYS[toDate(d).getUTCDay()]}）`
}

const taiwanDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' })

/** Today's date in Taiwan, whatever time zone the phone is set to. */
export function taiwanToday(now = new Date()): string {
  return taiwanDate.format(now)
}

/** Taiwan today clamped to the trip, so the page shows trip periods before and after the trip too. */
export function tripDay(now = new Date()): string {
  const today = taiwanToday(now)
  if (today < TRIP_START) return TRIP_START
  if (today > TRIP_END) return TRIP_END
  return today
}

function mondayOf(d: string): string {
  const weekday = (toDate(d).getUTCDay() + 6) % 7
  return addDays(d, -weekday)
}

// 國泰世華卡 5% counts its personal cap per wave.
const WAVES = [
  { key: 'wave1', start: '2026-09-28', end: '2026-11-01', label: '第一波' },
  { key: 'wave2', start: '2026-11-02', end: '2026-11-29', label: '第二波' },
  { key: 'wave3', start: '2026-11-30', end: '2027-01-03', label: '第三波' },
]

export function periodKey(kind: PeriodKind, d: string): string {
  switch (kind) {
    case 'month':
      return d.slice(0, 7)
    case 'week':
      return mondayOf(d)
    case 'wave':
      return WAVES.find((w) => d >= w.start && d <= w.end)?.key ?? 'none'
    case 'quarter':
      return d.slice(0, 4) + 'Q' + Math.ceil(Number(d.slice(5, 7)) / 3)
    case 'all':
      return 'all'
  }
}

/** First and last day of a period, or null for a period with no fixed range. */
function periodRange(kind: PeriodKind, key: string): [string, string] | null {
  switch (kind) {
    case 'month': {
      const [y, m] = key.split('-').map(Number)
      const next = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, '0')}-01`
      return [`${key}-01`, addDays(next, -1)]
    }
    case 'week':
      return [key, addDays(key, 6)]
    case 'wave': {
      const w = WAVES.find((x) => x.key === key)
      return w ? [w.start, w.end] : null
    }
    case 'quarter': {
      const y = key.slice(0, 4)
      const q = Number(key.slice(5))
      const first = `${y}-${String(q * 3 - 2).padStart(2, '0')}-01`
      return [first, periodRange('month', `${y}-${String(q * 3).padStart(2, '0')}`)![1]]
    }
    case 'all':
      return null
  }
}

export function periodLabel(kind: PeriodKind, key: string): string {
  const range = periodRange(kind, key)
  const span = range ? `${shortDate(range[0])}–${shortDate(range[1])}` : ''
  switch (kind) {
    case 'month':
      return `${Number(key.slice(5))} 月`
    case 'week':
      return `週 ${span}`
    case 'wave':
      return `${WAVES.find((w) => w.key === key)?.label ?? ''} ${span}`
    case 'quarter':
      return `第四季 ${span}`
    case 'all':
      return '活動期間'
  }
}

/** First day of the next period, or null when the period outlasts the trip. */
export function nextReset(kind: PeriodKind, d: string): string | null {
  const range = periodRange(kind, periodKey(kind, d))
  if (!range) return null
  const reset = addDays(range[1], 1)
  return reset <= TRIP_END ? reset : null
}

/** Period keys that the trip's days fall into, in order. */
export function tripPeriods(kind: PeriodKind): string[] {
  const keys: string[] = []
  for (let d = TRIP_START; d <= TRIP_END; d = addDays(d, 1)) {
    const k = periodKey(kind, d)
    if (!keys.includes(k)) keys.push(k)
  }
  return keys
}

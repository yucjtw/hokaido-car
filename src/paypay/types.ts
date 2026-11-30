// Shapes shared by every trip's PayPay data in trips/.
// Caps and minimums are in NT$; 全點 and 台新 Point are both worth NT$1 each.

export type PeriodKind = 'month' | 'week' | 'wave' | 'quarter' | 'all'

export interface Settings {
  /** NT$ per JPY 1. */
  rate: number
  /** Taishin 3.8% needs auto-debit from a Taishin account; otherwise 1.3%. */
  taishinAutoDebit: boolean
  /** Keys `${campaignId}:${month}` registered before paying, for campaigns that need it. */
  registered: Record<string, boolean>
  /** Keys `${campaignId}:${periodKey}` whose total budget has run out. */
  full: Record<string, boolean>
}

export interface Campaign {
  id: string
  name: string
  rate: number | ((s: Settings) => number)
  unit: '點' | 'NT$' | '台新 Point'
  /** First and last payment date, Taiwan time. */
  start: string
  end: string
  /** Max reward for one payment. */
  perTxn?: number
  /** Payment must be at least this many NT$. */
  minTxn?: number
  /**
   * Pays only after this wallet's payments in one calendar month add up to this many NT$ (any plan of the
   * same wallet counts). The payment that reaches it also earns on the month's earlier payments made
   * through plans with this campaign, as in the official example.
   */
  monthMin?: number
  /** Personal reward cap per `capPeriod`. */
  cap?: number
  capPeriod?: PeriodKind
  /** The period whose total budget can run out; null when there is no budget limit. */
  fullPeriod: PeriodKind | null
  /** How the wallet rounds each payment's reward, when its terms say. */
  rounding?: 'round' | 'floor'
  /** A step that must be done in a calendar month before this pays, ticked per month in Settings. */
  register?: Register
  /** Fee waiver, not a reward: shown apart and never runs out. */
  fee?: boolean
  /** Settings title, three parts: wallet, what the wallet must pay from, and which offer (official wording). */
  label?: { wallet: string; source: string; offer: string }
  /** Exclusions the official rules add to `label.source`. */
  sourceNote?: string
  budget: string
  /** Official rules page. */
  link?: string
  /** Where the wallet announces that the budget has run out; undefined when no official place was found. */
  fullNotice?: FullNotice
  /** Words that tell this campaign's full-quota notice apart from the others in the same list. */
  noticeKeywords?: string
}

export interface Register {
  /** Settings key prefix; campaigns that hinge on the same step share it. */
  key: string
  /** Settings title and what to do. */
  title: string
  how: string
  /** Checkbox text after the month. */
  done: string
  /** Chip text when the payment's month does not qualify, and when no month is ticked at all. */
  missing: string
  never?: string
  /** A tick also counts for every later month, as for a sign-up; otherwise only for its own month. */
  carries?: boolean
}

export interface FullNotice {
  place: string
  url?: string
  how: string
}

export interface Plan {
  id: string
  wallet: string
  source: string
  campaignIds: string[]
  tip: string
}

export interface Trip {
  /** localStorage key; each trip keeps its own records. */
  storageKey: string
  /** First and last day of the trip, Taiwan time. */
  start: string
  end: string
  /** When the campaign terms were last checked on the official pages. */
  checkedOn: string
  campaigns: Record<string, Campaign>
  /** Order is the ranking tie-break. */
  plans: Plan[]
  unavailable: { name: string; reason: string }[]
  /** How each wallet rounds rewards, per its official terms; shown in Settings. */
  roundingNote: string
}

export function feeWaiver(id: string, start: string, end: string, link: string): Campaign {
  return {
    id,
    name: '免 1.5% 國外交易服務費',
    rate: 1.5,
    unit: 'NT$',
    start,
    end,
    fullPeriod: null,
    fee: true,
    budget: '官方公告免收，不另發回饋',
    link,
  }
}


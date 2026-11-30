// Shapes shared by every trip's card data in trips/.
// Rates are bank-announced cashback or points before the overseas fee; every point is worth NT$1.

/**
 * How a bonus cap resets. Billing-cycle caps depend on each person's statement date, so the
 * whole trip counts as one cycle: a cap that does reset mid-trip is then only underestimated.
 */
export type Period = 'calendar' | 'billing' | 'campaign'

export interface Bonus {
  name: string
  rate: number
  /** Most reward per period, in the card's points (NT$1 each); no cap when left out. */
  cap?: number
  period: Period
  /** Smallest single payment in NT$ that earns this bonus; smaller ones get only the base rate. */
  min?: number
}

/** A step without which no bonus pays: a registration, or SPORT's monthly exercise goal. */
export interface Requirement {
  kind: 'monthly' | 'once'
  /** Checkbox text in Settings; monthly ones get the month in front. */
  label: string
  how: string
}

export interface Card {
  id: string
  name: string
  /** Rate paid on every eligible payment, uncapped. */
  base: number
  bonuses: Bonus[]
  requires?: Requirement
  unit: string
  scope: string
  /**
   * Set only when the official page says Apple Pay or Google Pay earns the rates above;
   * without it, assume only the physical card does.
   */
  wallet?: string
  conditions: string[]
  link: string
}

export interface CardTrip {
  /** localStorage key; each trip keeps its own records. */
  storageKey: string
  /** When the offers were last checked on the official pages. */
  checkedOn: string
  /** Shown for bonuses whose cap counts over the whole campaign, e.g. '10/1–12/31'. */
  campaignSpan: string
  /** Order is the ranking tie-break. */
  cards: Card[]
  /** Hotels on the itinerary that may be paid at the counter. */
  counterHotels: { name: string; dates: string }[]
}

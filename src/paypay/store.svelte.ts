import { STORAGE_KEY, defaultSettings, type Settings } from './campaigns'
import type { Entry } from './ledger'

// A static GitHub Pages site has no server, so records live in this browser only, one key per trip.
const KEY = STORAGE_KEY

interface Saved {
  settings: Settings
  entries: Entry[]
}

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return parse(raw)
  } catch {
    // Storage blocked (private mode): start empty; saving will fail visibly.
  }
  return { settings: { ...defaultSettings, registered: {}, full: {} }, entries: [] }
}

/** Accepts saved or exported JSON; throws when it is not this page's data. */
export function parse(raw: string): Saved {
  const data = JSON.parse(raw)
  if (!data || typeof data !== 'object' || !Array.isArray(data.entries)) throw new Error('格式不符')
  return {
    settings: {
      ...defaultSettings,
      ...data.settings,
      registered: { ...data.settings?.registered },
      full: { ...data.settings?.full },
    },
    entries: data.entries,
  }
}

export const store = $state(load())
export const saveError = $state({ message: '' })

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(store))
    saveError.message = ''
  } catch {
    saveError.message = '這個瀏覽器無法儲存資料（可能是私密瀏覽），重新整理後紀錄會消失'
  }
}

export function exportJson(): string {
  return JSON.stringify({ ...store, trip: STORAGE_KEY })
}

export function importJson(raw: string) {
  // Backups made before trips were split have no trip field, and they all came from the Hokkaido page.
  if ((JSON.parse(raw)?.trip ?? 'hokaido-paypay-v1') !== STORAGE_KEY) throw new Error('不是這個頁面的備份')
  const data = parse(raw)
  store.settings = data.settings
  store.entries = data.entries
  save()
}

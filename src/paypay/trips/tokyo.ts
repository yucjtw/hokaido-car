// PayPay cashback campaigns for Taiwanese wallets during the Tokyo trip, 12/1–12/9 (paypay-tokyo.html).
// Starts from the Hokkaido list (trips/hokkaido.ts); every campaign re-checked on the official pages on 2026-12-01
// and found unchanged for these days. The four 全盈+PAY offers below were added from their official pages that day.
// Left out: 全盈新戶 10% and 全支付新戶 5%, because the user already has both wallets.

import { type Campaign, type FullNotice, type Plan, type Trip, feeWaiver } from '../types'
import { hokkaido } from './hokkaido'

const base = hokkaido.campaigns

// The notice list on this site is where every 全盈+PAY PayPay offer posts; one object so Settings groups them.
const QY_NOTICE: FullNotice = {
  place: '全盈支付官網',
  url: 'https://www.pluspay.com.tw/News/activity',
  how: '最新公告 › 活動消息；標題格式是「【活動額滿公告】活動名稱_12月」',
}

const QY_ANY = 'https://event2023.pluspay.com.tw/261001-1231-PayPay-cashback'
const QY_SPEND = 'https://event2023.pluspay.com.tw/261001-1231-PayPay-spend_and_get'
const QY_ESUN = 'https://event2023.pluspay.com.tw/2026paypay_esun_Q4'

const campaigns: Record<string, Campaign> = {
  ...base,
  // taishin_fee keeps the Hokkaido end date 2027-03-31; on 12/1 the official page says only 「現行免1.5%」 with no end date.
  px_reg4: {
    ...base.px_reg4,
    budget: `${base.px_reg4.budget}。個人上限 120 點是整個活動 10/1–12/31 共用，北海道行程已拿到的要扣掉`,
    register: {
      ...base.px_reg4.register!,
      how: '每月月初開放登錄；官方沒寫 12 月要不要重新登錄，保守起見 12 月付款前在 App 再登錄一次',
    },
  },
  px_cathay_card: {
    ...base.px_cathay_card,
    budget: `${base.px_cathay_card.budget}。12/1–12/9 是第三波 11/30–2027/1/3；主活動頁分頁標題寫「滿額加碼150全點」，與規則頁的 100 點不一致，這裡依規則頁算 100`,
  },
  qy_cathay_account: {
    ...base.qy_cathay_account,
    rounding: 'round',
    budget: '每月總預算 NT$100,000，約 500 人拿滿；活動總上限 NT$300,000；2027/2/28 前統一發放',
    fullNotice: QY_NOTICE,
    noticeKeywords: '國泰世華、15%、_12月',
  },
  taishin_new: {
    ...base.taishin_new,
    budget: `${base.taishin_new.budget}；註冊在 12 月以前的人，12 月沒有這段`,
    register: {
      ...base.taishin_new.register!,
      title: '台新 Pay+｜新戶加碼 6.2%',
      how: '限從沒註冊過台新 Pay+ 的人，只算註冊當月的消費；12 月才註冊的才勾',
    },
  },
  // On the Tokyo page only December can be ticked, so the 6.2% (sign-up month only) and the monthly
  // 60 points (any month after signing up) need separate ticks.
  taishin_new_big: {
    ...base.taishin_new_big,
    register: {
      key: 'taishin_registered',
      title: '台新 Pay+｜新戶單筆滿 NT$3,000 送 60 點',
      how: '限新戶，註冊後每月一次；10 月或 11 月就註冊的也勾',
      done: '時已註冊',
      missing: '未註冊',
      carries: true,
    },
  },
  esun_cash: {
    ...base.esun_cash,
    budget: '不用登錄、不限名額；每筆無條件捨去到元。每季上限 NT$100 是 10–12 月共用，北海道行程已拿到的要扣掉',
  },
  qy_any: {
    id: 'qy_any',
    name: '全盈+PAY 筆筆 5.5%',
    rate: 5.5,
    unit: 'NT$',
    start: '2026-10-01',
    end: '2026-12-31',
    cap: 150,
    capPeriod: 'month',
    fullPeriod: 'month',
    rounding: 'floor',
    label: { wallet: '全盈+PAY', source: '錢包餘額或任一銀行帳戶', offer: '暢遊日本用全盈 筆筆5.5%' },
    budget: '不用登錄；每月總預算 NT$50,000，10 月在 10/30 額滿、11 月沒額滿；12 月的在 2027/1/31 前發放',
    link: QY_ANY,
    fullNotice: QY_NOTICE,
    noticeKeywords: '暢遊日本用全盈、筆筆、5.5%、_12月',
  },
  qy_spend12: {
    id: 'qy_spend12',
    name: '全盈+PAY 當月滿 NT$5,000 享 12%',
    rate: 12,
    unit: 'NT$',
    start: '2026-10-01',
    end: '2026-12-31',
    cap: 700,
    capPeriod: 'month',
    fullPeriod: 'month',
    rounding: 'floor',
    monthMin: 5000,
    label: { wallet: '全盈+PAY', source: '錢包餘額或任一銀行帳戶', offer: '暢遊日本用全盈 滿額享12%' },
    budget: '每月總預算 NT$33,000，約 47 人拿滿；10 月在 10/10、11 月在 11/11 額滿，12 月很可能月初就沒有',
    link: QY_SPEND,
    fullNotice: QY_NOTICE,
    noticeKeywords: '暢遊日本用全盈、滿額享12%、_12月。不是「筆筆5.5%」',
  },
  qy_esun: {
    id: 'qy_esun',
    name: '全盈+PAY 玉山數位帳戶 13%',
    rate: 13,
    unit: 'NT$',
    start: '2026-10-01',
    end: '2026-12-31',
    cap: 100,
    capPeriod: 'all',
    fullPeriod: 'all',
    rounding: 'round',
    label: { wallet: '全盈+PAY', source: '玉山臺幣數位帳戶', offer: '綁玉山臺幣數位帳戶 13%' },
    sourceNote: '限玉山「數位」帳戶；一般帳戶、綁定前已轉成一般帳戶的都不算',
    budget: '不用登錄；個人上限 NT$100 是整個活動、國內與日本合計；活動總預算 NT$200,000 不分月；2027/2/26 前發放',
    link: QY_ESUN,
    fullNotice: QY_NOTICE,
    noticeKeywords: '玉山、13%（玉山活動頁也會公告）',
  },
  qy_esun_fee: feeWaiver('qy_esun_fee', '2026-10-01', '2026-12-31', QY_ESUN),
}

const plans: Plan[] = [
  ...hokkaido.plans.filter((p) => p.id !== 'esun'),
  {
    id: 'qy-esun-digital',
    wallet: '全盈+PAY',
    source: '玉山臺幣數位帳戶',
    campaignIds: ['qy_esun', 'qy_esun_fee'],
    tip: '整個活動只回饋 NT$100，約刷 NT$770 就拿滿',
  },
  {
    id: 'qy-spend12',
    wallet: '全盈+PAY',
    source: '錢包餘額或任一銀行帳戶（滿額 12%）',
    campaignIds: ['qy_spend12'],
    tip: '門檻算本月記在任何全盈+PAY 列的付款；12% 只算記在這列的付款，因為能不能和其他全盈活動同時拿官方沒寫。用錢包餘額付是否免 1.5% 手續費也沒寫',
  },
  {
    id: 'qy-any',
    wallet: '全盈+PAY',
    source: '錢包餘額或任一銀行帳戶（筆筆 5.5%）',
    campaignIds: ['qy_any'],
    tip: '不限銀行；能不能和國泰 15%、滿額 12% 同時拿官方沒寫',
  },
  ...hokkaido.plans.filter((p) => p.id === 'esun'),
]

const unavailable = [
  { name: 'iPASS MONEY', reason: '第四季（含 12 月）未見日本 PayPay 回饋活動（查至 12/1）' },
  { name: '悠遊付', reason: '不在 PayPay 官方海外錢包清單，不能在日本 PayPay 付款' },
  { name: 'LINE Pay', reason: '臺灣 LINE Pay 不能在日本 PayPay 商店付款' },
  { name: '街口支付', reason: '依個人偏好排除' },
]

export const tokyo: Trip = {
  storageKey: 'tokyo-paypay-v1',
  start: '2026-12-01',
  end: '2026-12-09',
  checkedOn: '2026-12-01',
  campaigns,
  plans,
  unavailable,
  roundingNote:
    '取整依官方：玉山每筆捨去到元、全盈筆筆 5.5% 與滿額 12% 每筆捨去、全盈國泰 15% 與玉山數位帳戶 13% 每筆四捨五入、全支付帳戶加碼每筆四捨五入、全支付主活動每月合併後四捨五入（這裡不取整），其餘未說明',
}

// Credit cards for in-person payments in Japan during the Tokyo trip, 12/1–12/9 (cards-tokyo.html).
// Starts from the Hokkaido list (trips/hokkaido.ts); every card re-checked on the official pages on 2026-12-01,
// and CUBE JCB, 聯邦吉鶴 and Richart 玩旅刷 added from their official pages on the same day.
// Dropped: Visa Select BicCamera/高島屋 10% (official page now redirects; reported ended 11/30),
// JCB 三越伊勢丹 (registration full), 玉山 Unicard (base rate outside the 3.5% plan not confirmed).

import type { Card, CardTrip } from '../types'

const cards: Card[] = [
  {
    id: 'uniopen',
    name: '中國信託 uniopen 聯名卡',
    base: 3,
    bonuses: [{ name: '國外實體商店加碼 8%', rate: 8, cap: 500, period: 'calendar' }],
    unit: 'OPENPOINT',
    scope: '日本一般實體消費、飯店櫃台',
    wallet: 'Google Pay、Apple Pay 也算',
    conditions: [
      '先在中信 App 連結 uniopen 會員',
      '商店須在次月 5 日前請款',
    ],
    link: 'https://www.ctbcbank.com/twrbo/zh_tw/cc_index/cc_product/cc_introduction_index/C_uniopen.html',
  },
  {
    id: 'dual-currency',
    name: '永豐幣倍卡',
    base: 2,
    bonuses: [{ name: '國外實體加碼 4%', rate: 4, cap: 800, period: 'billing' }],
    unit: '現金回饋',
    scope: '國外實體消費、飯店櫃台',
    conditions: [
      '須符合資格：前月在永豐的資產月平均滿 10 萬，或當月是大戶／大戶 Plus；設定永豐臺外幣帳戶自動扣繳、電子或行動帳單',
      '另有「海外滿額加倍賞」：單月海外消費滿 3 萬送 500、滿 5 萬送 1,000 刷卡金，每戶一次；要登錄，下一梯 12/16 15:00 開放、限 4,000 名，能否算到 12/1–12/9 的消費官方沒寫',
      '飯店若用付款連結或人工輸入卡號請款，可能不算實體交易而拿不到 4% 加碼',
    ],
    link: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/dual-currency-card.html',
  },
  {
    id: 'fubon-j',
    name: '富邦 J 卡「日韓泰實體」',
    base: 3,
    bonuses: [{ name: '日韓泰實體加碼 3%（單筆滿 NT$1,000）', rate: 3, cap: 1000, period: 'campaign', min: 1000 }],
    requires: { kind: 'once', label: '已登錄', how: '10 月或 11 月登錄過就涵蓋到 12/31；12 月登錄 12/20 16:00 才開放（代碼 1203，限 2 萬名）' },
    unit: '刷卡金',
    scope: '日本實體店面、飯店櫃台（面對面交易）',
    conditions: [
      '基本 3% 要設定富邦帳戶自動扣繳或電子帳單（取消紙本），結帳日前生效，否則只有 0.5%',
      '基本回饋依申辦時選的 J Cash 或 J Points（LINE POINTS），加碼 3% 是刷卡金，預計 2027/2 底起發放',
      '儲值不算加碼',
      '加碼上限 NT$1,000 是 10/1–12/31 整季共用：北海道行程已拿到的加碼要從這裡扣，這頁沒算進去',
      '商店須在 2027/1/15 前請款',
      'iPhone 另有「日本交通卡加碼 7%」：用 Apple Pay 綁 J 卡儲值 Suica、PASMO、ICOCA，單筆滿 NT$2,000 合計 10%，加碼上限 NT$200；要另外登錄，12 月登錄 12/18 16:00 才開放（代碼 1204，限 1 萬名），能否回溯 12 月上旬的儲值官方沒寫；上限也是整季共用，Android 不適用',
    ],
    link: 'https://www.fubon.com/banking/personal/credit_card/all_card/omiyage/omiyage.htm',
  },
  {
    id: 'sport',
    name: '永豐 SPORT 卡',
    base: 1,
    bonuses: [
      { name: '運動獎勵 1%', rate: 1, cap: 50, period: 'calendar' },
      { name: '指定行動支付 3%', rate: 3, cap: 300, period: 'calendar' },
    ],
    requires: {
      kind: 'monthly',
      label: '運動任務會達成',
      how: '當月在大咖 DACARD App 累積 10,000 大卡，或 Apple Watch 圓滿畫圈 10 次',
    },
    unit: '豐點',
    scope: '一般消費；飯店要支援感應付款',
    wallet: '一定要用 Google Pay、Apple Pay 才有 3%',
    conditions: ['要用行動支付才有 3%', '電子帳單、永豐或京城帳戶自動扣繳'],
    link: 'https://bank.sinopac.com/sinopacBT/webevents/2008_SportCard2/index.html',
  },
  {
    id: 'costco',
    name: '富邦 Costco 聯名卡「精選海外旅遊」',
    base: 1,
    bonuses: [{ name: '精選海外旅遊加碼 4%', rate: 4, cap: 600, period: 'calendar' }],
    requires: { kind: 'monthly', label: '已登錄', how: '12 月要重新登錄：12/1 00:00 起開放，代碼 1202，限 5 萬名' },
    unit: '好多金',
    scope: '國外實體消費、飯店櫃台',
    conditions: ['第三方支付不適用', '依台灣時間的消費日算月份', '12 月消費要在 2027/1/31 前請款'],
    link: 'https://cardpromote.taipeifubon.com.tw/promotion/Detail?sn=C000270',
  },
  {
    id: 'ctbc-travel',
    name: '中國信託商旅鈦金卡「亞洲實體」',
    base: 2.5,
    bonuses: [{ name: '亞洲實體加碼 2.5%', rate: 2.5, cap: 300, period: 'calendar' }],
    requires: { kind: 'once', label: '已登錄', how: '10 月起登錄一次就適用到 12/31；每月限 4,000 名' },
    unit: '現金回饋',
    scope: '日本等九個亞洲地區實體店面、飯店櫃台',
    wallet: 'Google Pay、Apple Pay 也算',
    conditions: ['官方寫「每月」、以交易日認定，但沒明寫月界線', '商店須在 2027/1/15 前請款'],
    link: 'https://www.ctbcbank.com/content/dam/minisite/long/creditcard/TravelTitanium/index.html?rsrc=CTBCcoupon_button1',
  },
  {
    id: 'ctbc-linepay',
    name: '中國信託 LINE Pay 信用卡「國外實體店」',
    base: 2.8,
    bonuses: [{ name: '國外實體店加碼 2.2%', rate: 2.2, cap: 450, period: 'campaign' }],
    requires: { kind: 'once', label: '已登錄', how: '登錄過就適用到 12/31；沒登錄過的，每週二開放 3,000 名' },
    unit: 'LINE POINTS',
    scope: '國外實體店面、飯店櫃台（面對面交易）',
    wallet: 'Google Pay、Apple Pay 也算',
    conditions: [
      '加碼上限 450 點是 10/1–12/31 整季共用：北海道行程已拿到的加碼要從這裡扣，這頁沒算進去',
      '商店須在 2027/1/20 前請款；加碼 2.2% 從 2027/2/25 起陸續發放',
    ],
    link: 'https://www.ctbcbank.com/content/dam/minisite/long/creditcard/LINEPay/page_travel.html#lightbox_overseas',
  },
  {
    id: 'cube-jcb',
    name: '國泰世華 CUBE JCB 卡「JCB冬日遊」',
    // The rate without this plan depends on the plan picked that day, so it is not counted.
    base: 0,
    bonuses: [{ name: 'JCB冬日遊 日本實體 3.5%', rate: 3.5, period: 'campaign' }],
    requires: {
      kind: 'once',
      label: '已切換「JCB冬日遊」',
      how: '12/1 12:00 起在 CUBE App 切換方案；每天只能換一次，以授權日的方案計算。切到「固定回饋」就到 12/31 都不能再換',
    },
    unit: '小樹點',
    scope: '日本實體店面（面對面交易，商店國別日本或日圓計價）；飯店櫃台官方沒排除也沒明說',
    wallet: 'Apple Pay 也算；官方沒寫 Google Pay',
    conditions: [
      '只限 CUBE JCB 卡，活動 12/1–12/31，沒有每月回饋上限；沒切換時依當天方案，這頁算 0%',
      '不算：百貨專櫃、期間限定快閃店、禮品卡、第三方支付、網購、儲值',
      '部分指定店家最高 5%；愛電王領券再加 6.7%（上限 400 點）、MITSUI 商場領券再加 1.7%（上限 500 點），這頁沒算進去',
    ],
    link: 'https://www.cathaybk.com.tw/cathaybk/promo/event/credit-card/product/jcbjprewards/index.html',
  },
  {
    id: 'ubot-jiho',
    name: '聯邦吉鶴卡',
    base: 2.5,
    // Leaves out the NT$100 minimum, so the 1.5% counts in the rate shown before an amount is typed.
    bonuses: [{ name: '日本實體感應加碼 1.5%（單筆滿 NT$100）', rate: 1.5, cap: 600, period: 'calendar' }],
    requires: { kind: 'once', label: '已登錄', how: '登錄名額不限，登錄一次即可，但不補算登錄前的月份' },
    unit: '回饋金',
    scope: '日圓消費 2.5% 不限實體；加碼限日本實體店面感應付款',
    wallet: '一定要用 Google Pay、Apple Pay 感應才有 1.5% 加碼',
    conditions: [
      '活動 7/1–12/31，依每月 1 日到月底「入帳」的消費計算，次月 15 日回饋',
      'QUICPay 和交通類交易不算加碼',
      '前月帳單滿 NT$30,000 再加碼 1%（每月上限 200），這頁沒算進去',
      '7-11、全家、LAWSON、迪士尼、AEON、三越、高島屋、BicCamera、Yodobashi、唐吉訶德再加 3%（整個活動上限 600），這頁沒算進去',
      '「海外滿 15,000 元超過部分加碼 3%」7–11 月每月都額滿，12 月狀況未確認',
    ],
    link: 'https://activity.ubot.com.tw/2026JiHoCard/japan.htm',
  },
  {
    id: 'richart',
    name: '台新 Richart 卡「玩旅刷」',
    // The rate without this plan depends on the plan picked, so it is not counted.
    base: 0,
    bonuses: [{ name: '玩旅刷 海外 3.3%', rate: 3.3, period: 'campaign' }],
    requires: {
      kind: 'once',
      label: '已切換「玩旅刷」',
      how: '在 Richart Life App 切換方案，每天 23:59 前可換一次',
    },
    unit: '台新 Point',
    scope: '海外消費，實體與線上都算',
    conditions: ['要設定台新帳戶自動扣繳才有 3.3%，否則最高 1.3%', '官方頁面沒寫上限', '沒切換玩旅刷時依當天方案，這頁算 0%'],
    link: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg047/card001/',
  },
]

export const tokyo: CardTrip = {
  storageKey: 'tokyo-cards-v1',
  checkedOn: '2026-12-01',
  campaignSpan: '10/1–12/31',
  cards,
  // No Tokyo lodging is recorded yet.
  counterHotels: [],
}

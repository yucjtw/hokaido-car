<script lang="ts">
  import { CHECKED_ON, ROUNDING_NOTE, campaigns, periodLabel, tripPeriods, unavailable } from './campaigns'
  import { exportJson, importJson, save, store } from './store.svelte'

  // Campaigns whose total budget can run out, once each (fee waivers have no budget).
  const limited = Object.values(campaigns).filter((c) => c.fullPeriod !== null)
  // Group by where the notice is posted, so one trip to the app or site covers a whole group.
  const noticeGroups = [...new Set(limited.map((c) => c.fullNotice))].map((notice) => ({
    notice,
    campaigns: limited.filter((c) => c.fullNotice === notice),
  }))
  // One row per step; campaigns that share a step share its ticks.
  const steps = [
    ...new Map(Object.values(campaigns).flatMap((c) => (c.register ? [[c.register.key, c.register]] : []))).values(),
  ]

  let backup = $state('')
  let backupMessage = $state('')

  function toggle(flags: Record<string, boolean>, key: string, checked: boolean) {
    if (checked) flags[key] = true
    else delete flags[key]
    save()
  }

  async function copyBackup() {
    backup = exportJson()
    try {
      await navigator.clipboard.writeText(backup)
      backupMessage = '已複製，貼到備忘錄保存'
    } catch {
      backupMessage = '無法自動複製，請手動全選下方文字'
    }
  }

  function restore() {
    try {
      importJson(backup)
      backupMessage = `已還原 ${store.entries.length} 筆紀錄`
    } catch {
      backupMessage = '還原失敗：貼上的內容不是這個頁面匯出的資料'
    }
  }
</script>

<section>
  <h2>匯率</h2>
  <label class="row">
    <span>1 日圓 = NT$</span>
    <input type="number" inputmode="decimal" step="0.0001" min="0.01" bind:value={store.settings.rate} onchange={save} />
  </label>
  <p class="hint">用來把日幣換成台幣計算上限，改成錢包付款時顯示的匯率。</p>
</section>

<section>
  <h2>個人條件</h2>
  <div class="box" role="group">
    <p class="box-title">台新 Pay+｜Pay著刷</p>
    <p class="hint">有台新帳戶自動扣繳是 3.8%，沒有只有 1.3%</p>
    <label class="period">
      <input type="checkbox" bind:checked={store.settings.taishinAutoDebit} onchange={save} />
      已設定台新帳戶自動扣繳
    </label>
  </div>
  {#each steps as r (r.key)}
    <div class="box" role="group">
      <p class="box-title">{r.title}</p>
      <p class="hint">{r.how}</p>
      <div class="periods">
        {#each tripPeriods('month') as month (month)}
          {@const id = `${r.key}:${month}`}
          <label class="period">
            <input
              type="checkbox"
              checked={!!store.settings.registered[id]}
              onchange={(e) => toggle(store.settings.registered, id, e.currentTarget.checked)}
            />
            {periodLabel('month', month)}{r.done}
          </label>
        {/each}
      </div>
    </div>
  {/each}
</section>

<section>
  <h2>活動額滿</h2>
  <p class="hint">期別以台灣時間計，日本時間 01:00 換期。勾選總預算已用完的期別。額滿的活動不再計回饋；方案內所有回饋活動都額滿時，方案會從列表隱藏。</p>
  {#each noticeGroups as g (g.notice?.place ?? 'none')}
    <div class="where">
      {#if !g.notice}
        <b>找不到官方額滿公告位置</b>
      {:else}
        <b>
          到{#if g.notice.url}<a href={g.notice.url} target="_blank" rel="noreferrer">{g.notice.place}</a
            >{:else}{g.notice.place}{/if}看
        </b>
        <span>{g.notice.how}</span>
      {/if}
    </div>
    {#each g.campaigns as c (c.id)}
      {@const kind = c.fullPeriod!}
      <div class="box" role="group">
        <p class="box-title">
          {#if c.label}{c.label.wallet}<span class="sep">｜</span>{c.label.source}<span class="sep">｜</span
            >{c.label.offer}{:else}{c.name}{/if}
        </p>
        {#if c.sourceNote}<p class="hint">{c.sourceNote}</p>{/if}
        {#if c.noticeKeywords}<p class="notice">公告裡找：{c.noticeKeywords}</p>{/if}
        <p class="hint">
          {c.budget}{#if c.link}（<a href={c.link} target="_blank" rel="noreferrer">活動辦法</a>）{/if}
        </p>
        <div class="periods">
          {#each tripPeriods(kind) as key (key)}
            {@const id = `${c.id}:${key}`}
            <label class="period">
              <input
                type="checkbox"
                checked={!!store.settings.full[id]}
                onchange={(e) => toggle(store.settings.full, id, e.currentTarget.checked)}
              />
              {periodLabel(kind, key)}
            </label>
          {/each}
        </div>
      </div>
    {/each}
  {/each}
</section>

<section>
  <h2>備份</h2>
  <p class="hint">紀錄只存在這支手機的瀏覽器。清除網站資料或換手機前，先複製備份。</p>
  <div class="buttons">
    <button type="button" onclick={copyBackup}>複製備份</button>
    <button type="button" onclick={restore} disabled={!backup.trim()}>用下方內容還原</button>
  </div>
  <textarea bind:value={backup} rows="3" placeholder="貼上備份內容後按「還原」" aria-label="備份內容"></textarea>
  {#if backupMessage}<p class="hint">{backupMessage}</p>{/if}
</section>

<section>
  <h2>不可用</h2>
  <ul>
    {#each unavailable as u (u.name)}
      <li><b>{u.name}</b>：{u.reason}</li>
    {/each}
  </ul>
  <p class="hint">
    活動條件查詢於 {CHECKED_ON}。全點、台新 Point 官方都是 1 點 = NT$1。{ROUNDING_NOTE}；實際以各錢包為準。
  </p>
</section>

<style>
  section {
    display: grid;
    gap: 8px;
    margin-bottom: 24px;
  }
  h2 {
    margin: 0;
    font-size: 0.9375rem;
    color: var(--accent);
  }
  p {
    margin: 0;
  }
  .hint {
    color: var(--muted);
    font-size: 0.8125rem;
  }
  .notice {
    font-size: 0.8125rem;
  }
  .sep {
    color: var(--muted);
    font-weight: 400;
  }
  .where {
    display: grid;
    gap: 2px;
    margin-top: 8px;
    font-size: 0.875rem;
  }
  .where span {
    color: var(--muted);
    font-size: 0.8125rem;
  }
  .row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  input[type='number'],
  textarea {
    font: inherit;
    font-size: 1rem;
    padding: 8px 10px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--card);
    color: var(--text);
  }
  input[type='number'] {
    width: 7rem;
    font-family: var(--mono);
  }
  input[type='checkbox'] {
    width: 20px;
    height: 20px;
    flex: none;
    accent-color: var(--accent);
  }
  /* Plain boxes, not fieldset + legend: Safari draws a legend across the top border of a grid fieldset. */
  .box {
    padding: 10px 12px;
    border: 1px solid var(--line);
    border-radius: 10px;
    background: var(--card);
    display: grid;
    gap: 6px;
  }
  .box-title {
    font-weight: 600;
  }
  a {
    color: var(--code);
  }
  .periods {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 16px;
  }
  .period {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .buttons {
    display: flex;
    gap: 8px;
  }
  button {
    font: inherit;
    padding: 8px 12px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--card);
    color: var(--text);
    cursor: pointer;
  }
  button:disabled {
    opacity: 0.5;
  }
  textarea {
    width: 100%;
    font-family: var(--mono);
    font-size: 0.75rem;
  }
  ul {
    margin: 0;
    padding-left: 20px;
    font-size: 0.875rem;
  }
</style>

const byId = id => document.getElementById(id)
const video = byId('film')
const params = new URLSearchParams(location.search)
let chinese = params.get('lang') === 'zh'
const chapters = [
  [0, 'Inquiry to order', '询盘转单'],
  [5.4, 'Production & QC', '生产与质检'],
  [14.8, 'Payment hold', '收款与放行'],
  [26, 'One carton', '跨单合箱'],
  [31.2, 'Packing list', '核对与签发'],
  [39.6, 'Tracking & totals', '物流与月度汇总']
]
const buttons = chapters.map(([start, en, zh]) => {
  const button = document.createElement('button')
  const time = document.createElement('time')
  time.textContent = '00:' + String(Math.round(start)).padStart(2, '0')
  const title = document.createElement('span')
  title.dataset.zh = zh
  title.textContent = en
  button.append(time, title)
  button.onclick = () => {
    video.currentTime = start
    play()
  }
  byId('chapters').append(button)
  return button
})

function play() {
  video.play().catch(() => { byId('resume').hidden = !video.paused })
}
byId('resume').onclick = play
video.onplaying = () => { byId('resume').hidden = true }
function highlight() {
  buttons.forEach((button, i) => {
    const now = video.currentTime
    button.setAttribute('aria-current', String(now >= chapters[i][0] && now < (chapters[i+1]?.[0] ?? Infinity)))
  })
}
video.ontimeupdate = highlight
video.onseeked = highlight
highlight()
play()

const paid = byId('paid'), qty = byId('qty')
function refresh() {
  const plan = previewBatch(paid.valueAsNumber, qty.valueAsNumber)
  byId('money').textContent = '$' + paid.value + ' / $100'
  byId('pieces').textContent = qty.value + ' / 3'
  byId('first').textContent = qty.value
  byId('total').textContent = plan.firstBatch
  byId('state').classList.toggle('ready',plan.canDispatch)
  byId('state').textContent = plan.canDispatch ? (chinese ? '可发运' : 'Ready') : (chinese ? '暂缓发运' : 'On hold')
  const n = plan.secondBatch
  const balance = chinese ? '还需核销 ' + plan.shortfall + ' 美元。' : 'Apply the remaining $' + plan.shortfall + ' before dispatch. '
  const next = n ? (chinese ? '第二批还剩 ' + n + ' 件。' : 'Batch 2 will contain ' + n + (n === 1 ? ' panel.' : ' panels.')) :
    (chinese ? '本批已包含全部 6 件。' : 'All six panels fit in this batch.')
  byId('result').textContent = (plan.canDispatch ? '' : balance) + next
}
paid.oninput = qty.oninput = refresh
byId('clear').onclick = () => { paid.value = paid.max; refresh() }
byId('reset').onclick = () => { paid.value = '40'; qty.value = '1'; refresh() }
const words = [...document.querySelectorAll('[data-zh]')].map(el => [el,el.textContent])
function translate() {
  document.documentElement.lang = chinese ? 'zh-CN' : 'en'
  document.title = chinese ? 'ERP Workbench · 两张订单，一个纸箱' : 'ERP Workbench · Two orders in one carton'
  for (const [el,en] of words) el.textContent = chinese ? el.dataset.zh : en
  refresh()
}
byId('lang').onclick = () => {
  chinese = !chinese
  const url = new URL(location.href)
  url.searchParams.set('lang',chinese ? 'zh' : 'en')
  history.replaceState(null,'',url)
  translate()
}
translate()

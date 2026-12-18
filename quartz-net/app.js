const $ = selector => document.querySelector(selector)
const byPath = new Map(docs.map(doc => [doc[0], doc]))
const article = $('article')
let current, english = false, sequence = []
const bodies = new Map()
const pending = new Map()
function registerDocument(url, body) {
  bodies.set(url, body)
}
// 일반 스크립트로 불러와 file://에서도 개별 문서를 열 수 있게 한다.
function loadDocument(url) {
  if (bodies.has(url)) return Promise.resolve(bodies.get(url))
  if (!pending.has(url)) {
    const script = document.createElement('script')
    script.src = 'docs' + url + (url.endsWith('/') ? 'index.js' : '.js')
    const request = new Promise((resolve, reject) => {
      script.onload = () => bodies.has(url) ? resolve(bodies.get(url)) : reject(new Error(url))
      script.onerror = () => reject(new Error(url))
      document.head.append(script)
    }).finally(() => {
      pending.delete(url)
      script.remove()
    })
    pending.set(url, request)
  }
  return pending.get(url)
}
function link(url, label) {
  const a = document.createElement('a')
  a.href = '#' + url
  a.textContent = label
  if (url === current) a.setAttribute('aria-current', 'page')
  return a
}
function navigation() {
  const tree = $('#tree')
  tree.replaceChildren()
  const major = $('#version').value
  sequence = docs.filter(doc => doc[4] === '0' || doc[4] === major)
  const groups = new Map()
  for (const [url,title,,section] of sequence) {
    if (!groups.has(section)) groups.set(section, [])
    groups.get(section).push([url,title])
  }
  for (const [section,items] of groups) {
    if (items.length===1) {
      tree.append(link(...items[0]))
      continue
    }
    const group = document.createElement('details')
    const summary = document.createElement('summary')
    summary.textContent = section
    group.append(summary)
    group.open = items.some(([url]) => url===current) || (current==='/' && section==='시작하기')
    for (const item of items) group.append(link(...item))
    tree.append(group)
  }
  const api = document.createElement('a')
  api.href = {
    4: 'https://www.quartz-scheduler.net/apidoc/4.x/',
    3: 'https://docs.quartz-scheduler.net/apidoc/3.0',
    2: 'https://docs.quartz-scheduler.net/apidoc/2.0/html',
    1: 'https://docs.quartz-scheduler.net/apidoc/1.0/html'
  }[major]
  api.textContent = 'API 레퍼런스 ↗'
  api.target = '_blank'
  api.rel = 'noopener'
  tree.append(api)
  const active = tree.querySelector('[aria-current]')
  if (active) $('nav').scrollTop = Math.max(0,active.offsetTop - 190)
}
function addExample() {
  const ex = examples[current]
  if (!ex || english) return
  const [id,name,intro,code] = ex
  const box = document.createElement('section')
  box.className = 'demo'
  box.innerHTML = '<small>추가 실습</small><h3 id="practice"></h3><p></p><pre data-lang="csharp"><code></code></pre>'
  box.querySelector('h3').textContent = name
  box.querySelector('p').textContent = intro
  box.querySelector('code').textContent = code
  let next = document.getElementById(id)?.nextElementSibling
  while (next && !next.matches('h2,h3')) next = next.nextElementSibling
  article.insertBefore(box, next || null)
}
function styleCode(pre, bar) {
  const meta = pre.dataset.lang || ''
  const lang = meta.split(/\s/)[0] || 'text'
  const title = meta.match(/title="([^"]+)"/)?.[1]
  const badge = document.createElement('span')
  badge.className = 'code-lang'
  badge.textContent = ({ csharp:'C#', fsharp:'F#' })[lang] || lang.toUpperCase()
  bar.append(badge)
  if (title) {
    const filename = document.createElement('span')
    filename.className = 'code-file'
    filename.textContent = title
    bar.append(filename)
  }
  const code = pre.querySelector('code')
  if (!code) return
  const source = code.textContent
  const grammar = window.Prism?.languages[lang === 'shell' ? 'bash' : lang]
  if (grammar) {
    code.innerHTML = Prism.highlight(source, grammar, lang)
    if (code.textContent !== source) code.textContent = source
  }
  const count = source.split('\n').length
  const marks = meta.match(/\{([\d, -]+)\}/)?.[1]
  if (count === 1 && !marks) return
  const ranges = marks ? marks.split(',').map(s => s.split('-').map(Number)) : []
  const gutter = document.createElement('span')
  gutter.className = 'line-numbers'
  gutter.setAttribute('aria-hidden','true')
  for (let n = 1; n <= count; n++) {
    const line = document.createElement('span')
    line.dataset.line = n
    if (ranges.some(([start,end=start]) => n >= start && n <= end)) line.className = 'marked'
    gutter.append(line)
  }
  code.prepend(gutter)
}
function decorate() {
  for (const pre of article.querySelectorAll('pre')) {
    const bar = document.createElement('div')
    bar.className = 'codebar'
    styleCode(pre, bar)
    const copy = document.createElement('button')
    copy.textContent = '복사'
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent)
        copy.textContent = '복사 완료'
      } catch {
        const selection = getSelection()
        selection.selectAllChildren(pre)
        copy.textContent = 'Ctrl+C로 복사'
      }
      setTimeout(() => copy.textContent = '복사', 1800)
    }
    bar.append(copy)
    pre.before(bar)
  }
  for (const table of article.querySelectorAll('table')) {
    const wrap = document.createElement('div')
    wrap.className = 'scroll'
    table.before(wrap)
    wrap.append(table)
  }
  $('#toc').replaceChildren()
  for (const el of article.querySelectorAll('h2,h3')) {
    const a = link(current+'#'+el.id,el.textContent)
    if (el.tagName==='H3') a.className = 'sub'
    $('#toc').append(a)
  }
  $('aside').hidden = !$('#toc').children.length
}
let renderId = 0
async function render(force=false) {
  const id = ++renderId
  const [,path,anchor] = location.hash.split('#')
  const doc = byPath.get(path) || byPath.get('/')
  menu(false)
  if (current!==doc[0] || force===true || article.dataset.path!==doc[0]) {
    current = doc[0]
    if (doc[4] !== '0') $('#version').value = doc[4]
    navigation()
    const title = doc[english?2:1]
    $('#title').textContent = title
    document.title = title+' · Quartz.NET 학습 노트'
    $('#section').textContent = (doc[4]==='0' ? 'Quartz.NET' : 'Quartz '+doc[4]+'.x')+' / '+doc[3]
    $('#source').href = 'https://www.quartz-scheduler.net/documentation'+current+(current.endsWith('/')?'':'.html')
    $('#lang').textContent = english ? '한국어로 보기' : '영어로 보기'
    $('#lead').innerHTML = current==='/' ? '<a href="#/quartz-4.x/quick-start">4.x 빠른 시작 →</a><a href="#/quartz-4.x/cron-expressions">Cron 표현식 찾기</a>' : ''
    article.lang = english ? 'en' : 'ko'
    delete article.dataset.path
    article.textContent = '문서를 불러오는 중입니다.'
    $('#toc').replaceChildren()
    $('#pager').replaceChildren()
    let body
    try {
      body = await loadDocument(current)
    } catch {
      if (id !== renderId) return
      article.innerHTML = '문서를 불러오지 못했습니다. <button>다시 시도</button>'
      article.querySelector('button').onclick = () => render(true)
      return
    }
    if (id !== renderId) return
    article.dataset.path = current
    article.innerHTML = body[article.lang]
    if (current === '/') {
      const first = article.querySelector('ul')
      if (first) first.classList.add('quick-links')
    }
    addExample()
    decorate()
    const i = sequence.indexOf(doc)
    $('#pager').replaceChildren()
    if (i>0) $('#pager').append(link(sequence[i-1][0],'← '+sequence[i-1][1]))
    if (sequence[i+1]) $('#pager').append(link(sequence[i+1][0],sequence[i+1][1]+' →'))
  }
  let target = anchor && document.getElementById(anchor)
  if (anchor && !target) {
    try { target = document.getElementById(decodeURIComponent(anchor)) } catch {}
  }
  if (target) target.scrollIntoView()
  else window.scrollTo(0,0)
}
function menu(open) {
  $('nav').classList.toggle('open',open)
  $('#menu').setAttribute('aria-expanded',String(open))
}
$('#menu').onclick = () => menu(!$('nav').classList.contains('open'))
$('nav').onclick = e => { if (e.target.closest('a')) menu(false) }
$('#version').onchange = e => {
  location.hash = '/quartz-'+e.target.value+'.x/'
}
$('#lang').onclick = () => {english = !english;render(true)}
const dialog = $('dialog')
const input = $('input')
const index = docs.map(([url,ko,en]) => [url,ko,(ko+' '+en+' '+url).toLowerCase(),''])
let indexing = false
async function indexBodies() {
  indexing = true
  const queue = index.filter(row => !row[3])
  async function worker() {
    while (queue.length) {
      const row = queue.shift()
      try {
        const {ko,en} = await loadDocument(row[0])
        row[3] = (ko+en).replace(/<[^>]*>/g,' ').toLowerCase()
      } catch {
        // 읽지 못한 파일은 다음 검색에서 재시도한다.
      }
    }
  }
  await Promise.all(Array.from({length:8},worker))
  indexing = false
  if (dialog.open) showResults()
}
function search() {
  if (input.value.trim() && !indexing && index.some(row => !row[3])) indexBodies()
  showResults()
}
function showResults() {
  const q = input.value.trim().toLowerCase()
  const list = index.filter(d => d[2].includes(q)).concat(index.filter(d => !d[2].includes(q) && d[3].includes(q)))
  $('#results').replaceChildren(...list.map(d => link(d[0],d[1]+'  ·  '+d[0])))
  if (q && index.some(row => !row[3])) {
    const notice = document.createElement('p')
    notice.textContent = indexing ? '전체 본문을 검색할 준비를 하고 있습니다.' : '일부 문서의 본문을 불러오지 못했습니다.'
    $('#results').append(notice)
  } else if (!list.length) $('#results').textContent='검색 결과가 없습니다.'
  $('#results').scrollTop=0
}
input.oninput = search
input.onkeydown = e => {
  if (e.key === 'Enter' && !e.isComposing) {
    e.preventDefault()
    $('#results a')?.click()
  }
}
$('#search').onclick = () => {dialog.showModal();input.focus();input.select();search()}
$('#close').onclick = () => dialog.close()
$('#results').onclick = e => {if(e.target.closest('a')) dialog.close()}
document.addEventListener('keydown', e => {
  if (e.key==='Escape') {
    if (dialog.open) {
      e.preventDefault()
      dialog.close()
    } else menu(false)
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='k') {
    e.preventDefault()
    $('#search').click()
  }
})
window.addEventListener('hashchange',render)
render()

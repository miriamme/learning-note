registerDocument("/docs/app/api-reference/functions/connection", {
  ko: `<p><code>connection()</code> 함수는 렌더링을 나타내는 것이 계속되기 전에 들어오는 사용자 요청을 기다리는 것을 허용합니다.</p>
<p>컴포넌트가 <code>cookies</code> 또는 <code>headers</code>와 같은 요청 시간 API를 사용하지 않을 때 유용합니다. 그러나 <code>Math.random()</code> 또는 <code>new Date()</code>와 같은 요청에 따라 다른 출력을 생산해야 할 수도 있습니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { connection } from 'next/server'

export default async function Page() {
  const rand = await getRandomValue()
  return &lt;span&gt;{rand}&lt;/span&gt;
}

async function getRandomValue() {
  await connection() // prerendering stops here
  return Math.random()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { connection } from 'next/server'

export default async function Page() {
  const rand = await getRandomValue()
  return &lt;span&gt;{rand}&lt;/span&gt;
}

async function getRandomValue() {
  await connection() // prerendering stops here
  return Math.random()
}</code></pre>
<h2 id="examples">예제</h2>
<h3 id="synchronous-database-drivers">동기화 데이터베이스 드라이버</h3>
<p><code>better-sqlite3</code>과 같은 동기 데이터베이스 드라이버에서 쿼리는 사전 렌더링 중에 완료됩니다. <code>connection()</code>를 호출하여 수신 요청을 실행하기 전에 수신 요청을 기다립니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/data.ts"'><code>import { connection } from 'next/server'
import Database from 'better-sqlite3'

const db = new Database('app.db')

export async function getVisitorCount() {
  await connection()
  return db.prepare('SELECT value FROM counters WHERE name = ?').get('visitors')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/data.js"'><code>import { connection } from 'next/server'
import Database from 'better-sqlite3'

const db = new Database('app.db')

export async function getVisitorCount() {
  await connection()
  return db.prepare('SELECT value FROM counters WHERE name = ?').get('visitors')
}</code></pre>
<p>이제 <code>getVisitorCount()</code> 호출의 컴포넌트는 출력의 나머지와 함께 사전 렌더링에서 제외됩니다.</p>
<h2 id="reference">레퍼런스</h2>
<h3 id="type">타입</h3>
<pre data-lang="ts"><code>function connection(): Promise&lt;void&gt;</code></pre>
<h3 id="parameters">매개변수</h3>
<ul>
<li>함수는 어떤 매개변수를 받아들이지 않습니다.</li>
</ul>
<h3 id="returns">반환값</h3>
<ul>
<li>함수는 <code>void</code> Promise를 반환합니다. 그것은 소모되지 않습니다.</li>
</ul>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li><code>connection</code>은 <a href="#/docs/app/api-reference/functions/unstable_noStore">unstable_noStore</a>를 대체하여 다음의 미래와 더 나은 정렬을 하게 됩니다.</li>
<li>동적 렌더링이 필요한 경우만 필요한 경우, 일반적인 요청 시간 API는 사용하지 않습니다.</li>
<li>Cache 컴포넌트로, <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a> 경계의 내부에 연결()을 호출하는 컴포넌트를 직접 또는 load.js 파일과 같은 조상으로 설정합니다. 가장 가까운 경계의 낙하는 정적 쉘으로 미리 렌더링되며, 연결 후 코드()는 요청 시간에 실행됩니다. 경계없이, 즉시 대신 경로 블록에 탐색. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a> <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.js</a> <a href="#/docs/app/glossary#static-shell">↗ static shell</a> <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic">↗ block instead of being instant</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a>로 <a href="#/docs/app/api-reference/functions/io">io()</a>을 정적 쉘에서 콘텐츠를 제외합니다. 그것은 같은 방법을 작동, 그리고 그것은 또한 <a href="#/docs/app/api-reference/directives/use-cache">"use cache"</a> 범위 내부 호출 할 수, 그것은 즉시 해결. 렌더링이 실제 사용자 요청을 기다릴 때 <code>connection()</code>에 도달하십시오.</li>
</ul>
<h3 id="version-history">버전 기록</h3>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td><code>connection</code> 안정.</td>
</tr>
<tr>
<td><code>v15.0.0-RC</code></td>
<td><code>connection</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>connection()</code> function allows you to indicate rendering should wait for an incoming user request before continuing.</p>
<p>It's useful when a component doesn't use <a href="#/docs/app/glossary#request-time-apis">Request-time APIs</a> like <code>cookies</code> or <code>headers</code>, but still needs to produce different output per request, such as <code>Math.random()</code> or <code>new Date()</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { connection } from 'next/server'

export default async function Page() {
  const rand = await getRandomValue()
  return &lt;span&gt;{rand}&lt;/span&gt;
}

async function getRandomValue() {
  await connection() // prerendering stops here
  return Math.random()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { connection } from 'next/server'

export default async function Page() {
  const rand = await getRandomValue()
  return &lt;span&gt;{rand}&lt;/span&gt;
}

async function getRandomValue() {
  await connection() // prerendering stops here
  return Math.random()
}</code></pre>
<h2 id="examples">Examples</h2>
<h3 id="synchronous-database-drivers">Synchronous database drivers</h3>
<p>Queries from synchronous database drivers like <code>better-sqlite3</code> complete during prerendering. Call <code>connection()</code> before your query to wait for an incoming request before running it:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/lib/data.ts"'><code>import { connection } from 'next/server'
import Database from 'better-sqlite3'

const db = new Database('app.db')

export async function getVisitorCount() {
  await connection()
  return db.prepare('SELECT value FROM counters WHERE name = ?').get('visitors')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/lib/data.js"'><code>import { connection } from 'next/server'
import Database from 'better-sqlite3'

const db = new Database('app.db')

export async function getVisitorCount() {
  await connection()
  return db.prepare('SELECT value FROM counters WHERE name = ?').get('visitors')
}</code></pre>
<p>Now any component that calls <code>getVisitorCount()</code> will be excluded from prerendering, along with the rest of its output.</p>
<h2 id="reference">Reference</h2>
<h3 id="type">Type</h3>
<pre data-lang="ts"><code>function connection(): Promise&lt;void&gt;</code></pre>
<h3 id="parameters">Parameters</h3>
<ul>
<li>The function does not accept any parameters.</li>
</ul>
<h3 id="returns">Returns</h3>
<ul>
<li>The function returns a <code>void</code> Promise. It is not meant to be consumed.</li>
</ul>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li><code>connection</code> replaces <a href="#/docs/app/api-reference/functions/unstable_noStore"><code>unstable_noStore</code></a> to better align with the future of Next.js.</li>
<li>The function is only necessary when dynamic rendering is required and common Request-time APIs are not used.</li>
<li>With <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, place the component that calls <code>connection()</code> inside a <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> boundary, either directly or through an ancestor such as a <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code></a> file. The nearest boundary's fallback is prerendered into the <a href="#/docs/app/glossary#static-shell">static shell</a>, and the code after <code>connection()</code> runs at request time. Without a boundary, navigations to the route <a href="https://nextjs.org/docs/messages/blocking-prerender-dynamic">block instead of being instant</a>.</li>
<li>With <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, prefer <a href="#/docs/app/api-reference/functions/io"><code>io()</code></a> for excluding content from the static shell. It works the same way, and it can also be called inside a <a href="#/docs/app/api-reference/directives/use-cache"><code>"use cache"</code></a> scope, where it resolves immediately. Reach for <code>connection()</code> only when rendering should wait for a real user request.</li>
</ul>
<h3 id="version-history">Version History</h3>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v15.0.0</code></td>
<td><code>connection</code> stabilized.</td>
</tr>
<tr>
<td><code>v15.0.0-RC</code></td>
<td><code>connection</code> introduced.</td>
</tr>
</tbody></table>
`
})

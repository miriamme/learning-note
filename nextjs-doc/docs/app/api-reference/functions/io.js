registerDocument("/docs/app/api-reference/functions/io", {
  ko: `<p>Cache 컴포넌트가 활성화되면, Next.js는 <code>new Date()</code> 또는 <code>Math.random()</code>과 같은 동기 값을 캡처하고 모든 방문자를 위해 재사용하거나 각 요청에 대해 신선한 생성 할 수 있는지 결정해야 합니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
<p>정적 쉘의 값을 캡처하려면 <a href="#/docs/app/api-reference/directives/use-cache">"use cache"</a>에 포장하십시오. 정적 쉘에서 유지하려면 <code>await io()</code>를 사용하십시오. 미리 렌더링 중 suspends. <a href="#/docs/app/glossary#static-shell">↗ static shell</a></p>
<p>요청시, 브라우저에서 캐시된 범위 내에서, 캐시 컴포넌트 없이 앱(페이지 라우터 포함), <code>io()</code>를 호출하면 즉시 해결합니다.</p>
<h2 id="usage">사용법</h2>
<p>다음에 대한 <code>io()</code> 호출을 알리는 Next.js는 IO 작업이 다음과 같습니다.</p>
<p>서버 컴포넌트에서 <code>new Date()</code>, <code>Math.random()</code>, <code>crypto.randomUUID()</code>, 또는 <a href="https://nodejs.org/api/sqlite.html">node:sqlite</a>와 같은 동기 데이터베이스 드라이버와 같은 값을 읽기 전에 <code>await io()</code>을 호출하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={13} title="app/page.tsx"'><code>import { Suspense } from 'react'
import { io } from 'next/cache'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;CurrentTime /&gt;
    &lt;/Suspense&gt;
  )
}

async function CurrentTime() {
  await io()
  return &lt;p&gt;{new Date().toISOString()}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={13} title="app/page.js"'><code>import { Suspense } from 'react'
import { io } from 'next/cache'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;CurrentTime /&gt;
    &lt;/Suspense&gt;
  )
}

async function CurrentTime() {
  await io()
  return &lt;p&gt;{new Date().toISOString()}&lt;/p&gt;
}</code></pre>
<p>이 루트 <code>CurrentTime</code>은 <code>&lt;Suspense&gt;</code> 경계에 감싸고, 미리 렌더링하는 동안, <code>await io()</code> suspends와 정적 쉘의 미백 배. <code>CurrentTime</code>이 <a href="#/docs/app/api-reference/directives/use-cache">"use cache"</a> 범위 내에서 렌더링 된 경우 <code>io()</code>는 no-op이 될 것입니다. 이 값은 정적 쉘과 <code>&lt;Suspense&gt;</code> 경계가 필요하지 않습니다.</p>
<p>클라이언트 컴포넌트에서 React의 사용 후크를 호출하여 <code>Date.now()</code>와 같은 동기 소스를 읽으십시오. 클라이언트 컴포넌트는 SSR 동안 서버에서 미리 렌더링되며, 읽을 때 읽을 때 정상적인 쉘에 포함될 것입니다. <a href="https://react.dev/reference/react/use">↗ use</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={6} title="app/components.tsx"'><code>'use client'
import { use } from 'react'
import { io } from 'next/cache'

export function CurrentTime() {
  use(io())
  // Runs at request time after \`io()\`
  // eslint-disable-next-line react-hooks/purity
  return &lt;div&gt;{Date.now()}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={6} title="app/components.js"'><code>'use client'
import { use } from 'react'
import { io } from 'next/cache'

export function CurrentTime() {
  use(io())
  // Runs at request time after \`io()\`
  // eslint-disable-next-line react-hooks/purity
  return &lt;div&gt;{Date.now()}&lt;/div&gt;
}</code></pre>
<h2 id="when-you-dont-need-io"><code>io()</code>을 필요로 하지 않을 때</h2>
<p>이미 작동이 중단된 <code>fetch</code>나 async database 쿼리와 같은 prerendering을 중단하면 <code>&lt;Suspense&gt;</code> 안에 추가 <code>io()</code> 호출이 필요하지 않습니다.</p>
<h3 id="synchronous-io-after-request-data">요청 데이터 후 동기화 IO</h3>
<p>빌드 타임 사전 렌더링 중, <a href="#/docs/app/api-reference/functions/cookies">cookies()</a> 또는 <a href="#/docs/app/api-reference/functions/headers">headers()</a> 스윕을 기다리는 다음 코드가 실행되기 전에. <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>을 통해, 이 API는 런타임 사전 렌더링 중에 해결할 수 있습니다. 이 APIs가 여전히 <code>&lt;Suspense&gt;</code> 내부에서 오류를 유발할 수 있는 후 시간 또는 임의의의 읽기를 읽을 수 있습니다.</p>
<p>동기 읽기 전에 <code>await io()</code>을 호출하거나, 수행하는 돕는 사람을 호출하기 전에. 런타임을 위한 런타임을 유지하기 위해, <code>use cache</code> 범위 밖에 필요한 요청 값을 읽고 인수로 전달합니다. 시동된 범위에서 동시 읽기를 포함 합니다. <a href="#/docs/app/getting-started/caching#passing-runtime-values-to-cached-functions">↗ read the required request values outside a use cache scope and pass them as arguments</a></p>
<h2 id="how-io-differs-from-connection"><code>io()</code>이 <code>connection()</code>와 다릅니다.</h2>
<p><a href="#/docs/app/api-reference/functions/connection">connection()</a>과 달리 <code>io()</code>는 <a href="#/docs/app/api-reference/directives/use-cache">"use cache"</a> 범위 내에서도 작동하므로 즉시 해결하는 기능을 사용하여 캐시 및 깨지지 않는 코드와 같은 기능을 사용합니다. 캐시 범위 내에서 <code>connection()</code> 호출 오류를 발생. 캐시 범위 밖에서 두 가지 행동 : 한 번의 코드는 모든 사전 렌더링에서 제외되며, 사전 렌더링이 빌드 시간 또는 사전 표를 실행하는지 여부. <code>connection()</code> 이상의 Prefer <code>io()</code>, 실제 사용자 요청을 기다릴 때 <code>connection()</code>에 도달합니다. <a href="#/docs/app/guides/prefetching">↗ prefetch</a></p>
<h2 id="reference">레퍼런스</h2>
<h3 id="type">타입</h3>
<pre data-lang="ts"><code>function io(): Promise&lt;void&gt;</code></pre>
<h3 id="parameters">매개변수</h3>
<ul>
<li>함수는 어떤 매개변수를 받아들이지 않습니다.</li>
</ul>
<h3 id="returns">반환값</h3>
<p><code>Promise&lt;void&gt;</code>. 의 Cache 컴포넌트가 활성화되어, 이 약속은 다음과 같은 코드를 미리 렌더링하는 것을 중지합니다. 다른 모든 상황에서 (실제 요청, 캐시 범위, <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>, 브라우저, 그리고 캐시 컴포넌트없이 경로), 그것은 즉시 해결.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td><code>io</code> 추가.</td>
</tr>
</tbody></table>
`,
  en: `<p>When <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> is enabled, Next.js needs you to decide whether to capture a synchronous value like <code>new Date()</code> or <code>Math.random()</code> once and reuse it for every visitor, or produce it fresh for each request.</p>
<p>To capture the value in the <a href="#/docs/app/glossary#static-shell">static shell</a>, wrap it in <a href="#/docs/app/api-reference/directives/use-cache"><code>"use cache"</code></a>. To keep it out of the static shell, use <code>await io()</code>, which suspends during prerendering.</p>
<p>During a request, inside cached scopes, in the browser, and apps without Cache Components (including the Pages Router), calling <code>io()</code> resolves immediately.</p>
<h2 id="usage">Usage</h2>
<p>Call <code>io()</code> to inform Next.js that an IO operation follows.</p>
<p>In a Server Component, call <code>await io()</code> before reading a value like <code>new Date()</code>, <code>Math.random()</code>, <code>crypto.randomUUID()</code>, or a synchronous database driver such as <a href="https://nodejs.org/api/sqlite.html"><code>node:sqlite</code></a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={13} title="app/page.tsx"'><code>import { Suspense } from 'react'
import { io } from 'next/cache'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;CurrentTime /&gt;
    &lt;/Suspense&gt;
  )
}

async function CurrentTime() {
  await io()
  return &lt;p&gt;{new Date().toISOString()}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={13} title="app/page.js"'><code>import { Suspense } from 'react'
import { io } from 'next/cache'

export default function Page() {
  return (
    &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
      &lt;CurrentTime /&gt;
    &lt;/Suspense&gt;
  )
}

async function CurrentTime() {
  await io()
  return &lt;p&gt;{new Date().toISOString()}&lt;/p&gt;
}</code></pre>
<p>In this route <code>CurrentTime</code> is wrapped in a <code>&lt;Suspense&gt;</code> boundary, during prerender, the <code>await io()</code> suspends and the fallback ships in the static shell. If <code>CurrentTime</code> were rendered inside a <a href="#/docs/app/api-reference/directives/use-cache"><code>"use cache"</code></a> scope instead, <code>io()</code> would be a no-op, the value is captured into the static shell and no <code>&lt;Suspense&gt;</code> boundary is required.</p>
<p>In a Client Component, call <code>io()</code> with React's <a href="https://react.dev/reference/react/use"><code>use</code></a> hook before reading a synchronous source like <code>Date.now()</code>. Client Components prerender on the server during SSR, where the read would otherwise be included in the static shell:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={6} title="app/components.tsx"'><code>'use client'
import { use } from 'react'
import { io } from 'next/cache'

export function CurrentTime() {
  use(io())
  // Runs at request time after \`io()\`
  // eslint-disable-next-line react-hooks/purity
  return &lt;div&gt;{Date.now()}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={6} title="app/components.js"'><code>'use client'
import { use } from 'react'
import { io } from 'next/cache'

export function CurrentTime() {
  use(io())
  // Runs at request time after \`io()\`
  // eslint-disable-next-line react-hooks/purity
  return &lt;div&gt;{Date.now()}&lt;/div&gt;
}</code></pre>
<h2 id="when-you-dont-need-io">When you don't need <code>io()</code></h2>
<p>If an operation already suspends prerendering, such as an uncached <code>fetch</code> or async database query inside <code>&lt;Suspense&gt;</code>, you don't need an additional <code>io()</code> call before it.</p>
<h3 id="synchronous-io-after-request-data">Synchronous IO after request data</h3>
<p>During build-time prerendering, awaiting <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a> or <a href="#/docs/app/api-reference/functions/headers"><code>headers()</code></a> suspends before the following code executes. With <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>, these APIs can resolve during runtime prerendering. An uncached read of time or randomness after these APIs can still trigger a prerender error, even inside <code>&lt;Suspense&gt;</code>.</p>
<p>Call <code>await io()</code> before the synchronous read, or before calling a helper that performs it. To keep the helper eligible for runtime prefetching instead, <a href="#/docs/app/getting-started/caching#passing-runtime-values-to-cached-functions">read the required request values outside a <code>use cache</code> scope and pass them as arguments</a>. Include the synchronous read in the cached scope.</p>
<h2 id="how-io-differs-from-connection">How <code>io()</code> differs from <code>connection()</code></h2>
<p>Unlike <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a>, <code>io()</code> also works inside a <a href="#/docs/app/api-reference/directives/use-cache"><code>"use cache"</code></a> scope, where it resolves immediately, so a function that calls it can run in cached and uncached code alike. Calling <code>connection()</code> inside a cache scope throws an error. Outside a cache scope, the two behave the same: the code after either one is excluded from every prerender, whether the prerender runs at build time or for a <a href="#/docs/app/guides/prefetching">prefetch</a>. Prefer <code>io()</code> over <code>connection()</code>, and reach for <code>connection()</code> only when you need to wait for a real user request.</p>
<h2 id="reference">Reference</h2>
<h3 id="type">Type</h3>
<pre data-lang="ts"><code>function io(): Promise&lt;void&gt;</code></pre>
<h3 id="parameters">Parameters</h3>
<ul>
<li>The function does not accept any parameters.</li>
</ul>
<h3 id="returns">Returns</h3>
<p>A <code>Promise&lt;void&gt;</code>. With Cache Components enabled, awaiting this promise stops prerendering so the code that follows is excluded from the prerender output. In every other context (real requests, cache scopes, <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a>, the browser, and routes without Cache Components), it resolves immediately.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.3.0</code></td>
<td><code>io</code> added.</td>
</tr>
</tbody></table>
`
})

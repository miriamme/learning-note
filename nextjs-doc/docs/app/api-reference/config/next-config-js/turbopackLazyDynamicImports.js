registerDocument("/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImports", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>experimental.turbopackLazyDynamicImports</code> 옵션은 <code>next dev</code> 중 먼저 브라우저가 요청할 때까지 클라이언트 측 동적 <code>import()</code> 대상을 컴파일합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackLazyDynamicImports: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackLazyDynamicImports: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<p><code>turbopackLazyDynamicImports</code> 활성화를 통해 Turbopack은 브라우저가 펑크를 요청할 때까지 클라이언트 측 동적 <code>import()</code>의 목표를 컴파일 할 수 있습니다. 애플리케이션이 개발 세션 동안 절대로 가져 오기가 실패한 코드.</p>
<p>예를 들어, 이 클라이언트 컴포넌트의 모듈은 방문자가 버튼을 선택할 때 컴파일됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/greeting-button.tsx"'><code>'use client'

import { useState } from 'react'

export function GreetingButton() {
  const [message, setMessage] = useState('')

  async function showGreeting() {
    const { getGreeting } = await import('./get-greeting')
    setMessage(getGreeting('Ada'))
  }

  return (
    &lt;&gt;
      &lt;button onClick={showGreeting}&gt;Show greeting&lt;/button&gt;
      &lt;p&gt;{message}&lt;/p&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/greeting-button.js"'><code>'use client'

import { useState } from 'react'

export function GreetingButton() {
  const [message, setMessage] = useState('')

  async function showGreeting() {
    const { getGreeting } = await import('./get-greeting')
    setMessage(getGreeting('Ada'))
  }

  return (
    &lt;&gt;
      &lt;button onClick={showGreeting}&gt;Show greeting&lt;/button&gt;
      &lt;p&gt;{message}&lt;/p&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>false</code> 옵션은 기본적으로 <code>next dev</code> 중 Turbopack에만 영향을 미칩니다. 생산 빌드를 변경하지 않습니다.</li>
<li>deferred 모듈의 오류는 Turbopack이 모듈을 컴파일할 때 나타납니다.</li>
<li><a href="#/docs/app/guides/lazy-loading#nextdynamic">next/dynamic</a> 대상은 여전히 eagerly 컴파일됩니다.</li>
<li>서버에서 Client Components를 렌더링하는 동안 동적인 가져오기을 끊기 위해 <a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImportsSSR">turbopackLazyDynamicImportsSSR</a>을 사용합니다.</li>
</ul>
</blockquote>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td><code>experimental.turbopackLazyDynamicImports</code> 구성 옵션 추가.</td>
</tr>
</tbody></table>
<ul>
<li>TurbopackLazyDynamicImportsSSR: 서버 렌더링이 개발 중에 처음 도달 할 때 동적 가져오기을 컴파일합니다. <a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImportsSSR">↗ turbopackLazyDynamicImportsSSR</a></li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>experimental.turbopackLazyDynamicImports</code> option defers compiling client-side dynamic <code>import()</code> targets until the browser first requests them during <code>next dev</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackLazyDynamicImports: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackLazyDynamicImports: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="how-it-works">How it works</h2>
<p>With <code>turbopackLazyDynamicImports</code> enabled, Turbopack waits to compile the target of a client-side dynamic <code>import()</code> until the browser requests its chunk. Code that the application never imports remains uncompiled during the development session.</p>
<p>For example, the module in this Client Component is compiled when the visitor selects the button:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/greeting-button.tsx"'><code>'use client'

import { useState } from 'react'

export function GreetingButton() {
  const [message, setMessage] = useState('')

  async function showGreeting() {
    const { getGreeting } = await import('./get-greeting')
    setMessage(getGreeting('Ada'))
  }

  return (
    &lt;&gt;
      &lt;button onClick={showGreeting}&gt;Show greeting&lt;/button&gt;
      &lt;p&gt;{message}&lt;/p&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/greeting-button.js"'><code>'use client'

import { useState } from 'react'

export function GreetingButton() {
  const [message, setMessage] = useState('')

  async function showGreeting() {
    const { getGreeting } = await import('./get-greeting')
    setMessage(getGreeting('Ada'))
  }

  return (
    &lt;&gt;
      &lt;button onClick={showGreeting}&gt;Show greeting&lt;/button&gt;
      &lt;p&gt;{message}&lt;/p&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The option defaults to <code>false</code> and only affects Turbopack during <code>next dev</code>. It does not change production builds.</li>
<li>Errors in a deferred module appear when Turbopack first compiles that module.</li>
<li>Some <a href="#/docs/app/guides/lazy-loading#nextdynamic"><code>next/dynamic</code></a> targets are still compiled eagerly.</li>
<li>To defer dynamic imports reached while rendering Client Components on the server, use <a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImportsSSR"><code>turbopackLazyDynamicImportsSSR</code></a>.</li>
</ul>
</blockquote>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.4.0</code></td>
<td><code>experimental.turbopackLazyDynamicImports</code> configuration option added.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImportsSSR">turbopackLazyDynamicImportsSSR</a>: Compile dynamic imports when server rendering first reaches them during development.</li>
</ul>
`
})

registerDocument("/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImportsSSR", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>experimental.turbopackLazyDynamicImportsSSR</code> 옵션 defers는 서버 렌더링이 <code>next dev</code> 중 첫 번째 도달 할 때까지 동적 가져오기을 컴파일합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackLazyDynamicImportsSSR: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackLazyDynamicImportsSSR: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="how-it-works">어떻게 작동 하는지</h2>
<p>클라이언트 컴포넌트는 <a href="https://react.dev/reference/react/lazy">lazy</a>을 동적으로로드 할 수 있습니다. <code>turbopackLazyDynamicImportsSSR</code> 활성화를 통해 Turbopack은 먼저 서버가 도달 할 때 가져오기 된 컴포넌트를 컴파일합니다. 렌더링되지 않은 대상은 uncompiled 남아 있습니다.</p>
<p>다음 예에서, Turbopack은 <code>showPreview</code>가 서버 렌더링 중 <code>true</code> 인 경우 <code>Preview</code>을 컴파일합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/preview.tsx"'><code>'use client'

import { lazy } from 'react'

const Preview = lazy(() =&gt; import('./preview-panel'))

export function MaybePreview({ showPreview }: { showPreview: boolean }) {
  return showPreview ? &lt;Preview /&gt; : null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/preview.js"'><code>'use client'

import { lazy } from 'react'

const Preview = lazy(() =&gt; import('./preview-panel'))

export function MaybePreview({ showPreview }) {
  return showPreview ? &lt;Preview /&gt; : null
}</code></pre>
<p>옵션은 Server 컴포넌트, Route Handlers 및 Pages Router 페이지 및 API Routes의 <code>import()</code> 통화에 적용됩니다. <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a> 및 계측 파일의 동적 가져오기은 시작시 컴파일됩니다. <a href="#/docs/app/api-reference/file-conventions/instrumentation">↗ instrumentation</a></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>false</code>에 기본 옵션은 <code>next dev</code> 중 Turbopack과 Node.js 런타임에만 영향을 줍니다. 생산 빌드를 변경하지 않습니다.</li>
<li>브라우저 요청을 할 때까지 클라이언트 측 동적 가져오기을 무시하려면 <a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImports">turbopackLazyDynamicImports</a>을 사용하십시오.</li>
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
<td><code>experimental.turbopackLazyDynamicImportsSSR</code> 구성 옵션 추가.</td>
</tr>
</tbody></table>
<ul>
<li>TurbopackLazyDynamicImports: 개발 중 처음 요청된 경우 클라이언트 측 동적 가져오기을 컴파일합니다. <a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImports">↗ turbopackLazyDynamicImports</a></li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>experimental.turbopackLazyDynamicImportsSSR</code> option defers compiling dynamic imports until server rendering first reaches them during <code>next dev</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={5} title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackLazyDynamicImportsSSR: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={4} title="next.config.js"'><code>/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackLazyDynamicImportsSSR: true,
  },
}

module.exports = nextConfig</code></pre>
<h2 id="how-it-works">How it works</h2>
<p>Client Components can use <a href="https://react.dev/reference/react/lazy"><code>lazy</code></a> to load a component dynamically. With <code>turbopackLazyDynamicImportsSSR</code> enabled, Turbopack compiles the imported component when a server render first reaches it. A target that is not rendered remains uncompiled.</p>
<p>In the following example, Turbopack compiles <code>Preview</code> when <code>showPreview</code> is <code>true</code> during server rendering:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/preview.tsx"'><code>'use client'

import { lazy } from 'react'

const Preview = lazy(() =&gt; import('./preview-panel'))

export function MaybePreview({ showPreview }: { showPreview: boolean }) {
  return showPreview ? &lt;Preview /&gt; : null
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/preview.js"'><code>'use client'

import { lazy } from 'react'

const Preview = lazy(() =&gt; import('./preview-panel'))

export function MaybePreview({ showPreview }) {
  return showPreview ? &lt;Preview /&gt; : null
}</code></pre>
<p>The option also applies to <code>import()</code> calls in Server Components, Route Handlers, and Pages Router pages and API Routes. Dynamic imports in <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> and <a href="#/docs/app/api-reference/file-conventions/instrumentation">instrumentation</a> files are compiled at startup.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The option defaults to <code>false</code> and only affects the Node.js runtime with Turbopack during <code>next dev</code>. It does not change production builds.</li>
<li>To defer client-side dynamic imports until the browser requests them, use <a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImports"><code>turbopackLazyDynamicImports</code></a>.</li>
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
<td><code>experimental.turbopackLazyDynamicImportsSSR</code> configuration option added.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/turbopackLazyDynamicImports">turbopackLazyDynamicImports</a>: Compile client-side dynamic imports when they are first requested during development.</li>
</ul>
`
})

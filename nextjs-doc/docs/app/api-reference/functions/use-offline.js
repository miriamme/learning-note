registerDocument("/docs/app/api-reference/functions/use-offline", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>useOffline</code> Hook은 현재 오프라인 상태인지 나타내는 불린을 반환합니다. 사용자가 네트워크 연결을 잃을 때 배너와 같은 연결 인식 UI를 렌더링하거나 오프라인 인식 스펜스 떨어뜨리기로 사용합니다.</p>
<p>걸이는 더 큰 특징의 한 조각입니다. <a href="#/docs/app/api-reference/config/next-config-js/useOffline">experimental.useOffline</a> 구성 옵션을 비활성화하여 차단된 네비게이션, 프리피치 및 Server Action 요청의 오프라인 연결 탐지 및 자동 리트리에 전환하고, 이 후크를 노출하므로 클라이언트 컴포넌트는 상태를 읽을 수 있습니다.</p>
<p>플래그가 없다면, 이 후크는 항상 <code>false</code>을 반환합니다.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    useOffline: true,
  },
}</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/offline-status.tsx"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineStatus() {
  const isOffline = useOffline()
  return &lt;div&gt;{isOffline ? 'Offline' : 'Online'}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/offline-status.js"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineStatus() {
  const isOffline = useOffline()
  return &lt;div&gt;{isOffline ? 'Offline' : 'Online'}&lt;/div&gt;
}</code></pre>
<p>연결이 감지되고 요청이 검색되는 방법에 대한 자세한 내용은 재시행 작업을 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/useOffline#how-retry-works">↗ 재량 작업</a></p>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>const isOffline = useOffline()</code></pre>
<p><code>useOffline</code>은 어떤 매개 변수를 가지고 있지 않습니다.</p>
<h2 id="returns">반환값</h2>
<p><code>useOffline</code>는 <code>boolean</code>를 반환합니다:</p>
<table>
<thead>
<tr>
<th>값</th>
<th>의미</th>
</tr>
</thead>
<tbody><tr>
<td><code>true</code></td>
<td>앱은 <code>offline</code>입니다. 네트워크 요청은 실패하거나 브라우저는 <code>offline</code> 이벤트를 불화했습니다.</td>
</tr>
<tr>
<td><code>false</code></td>
<td>앱은 온라인이며 서버에 렌더링됩니다. 이는 하이드레이션 완료 전에 초기값입니다.</td>
</tr>
</tbody></table>
<h2 id="examples">예제</h2>
<h3 id="show-an-offline-banner">오프라인 배너보기</h3>
<p>사용자가 연결 잃을 때마다 지속적 배너를 렌더링합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/offline-banner.tsx"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineBanner() {
  const isOffline = useOffline()

  if (!isOffline) {
    return null
  }

  return (
    &lt;div role="status" className="offline-banner"&gt;
      You are offline. Some content may be unavailable.
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/offline-banner.js"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineBanner() {
  const isOffline = useOffline()

  if (!isOffline) {
    return null
  }

  return (
    &lt;div role="status" className="offline-banner"&gt;
      You are offline. Some content may be unavailable.
    &lt;/div&gt;
  )
}</code></pre>
<p>루트 레이아웃에서 렌더링 그래서 모든 경로에 배너 쇼:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { OfflineBanner } from './components/offline-banner'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;OfflineBanner /&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { OfflineBanner } from './components/offline-banner'

export default function RootLayout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;OfflineBanner /&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h3 id="offline-aware-suspense-fallback">Offline-aware Suspense fallback</h3>
<p>사용자가 오프라인으로 경로를 탐색하면 미리 흠집된 정적 쉘이 즉시 렌더링되지만 네트워크의 <code>&lt;Suspense&gt;</code> 경계 블록 뒤에 동적 콘텐츠가 있습니다. 예를 들어 <code>useOffline</code> 내부 <a href="#/docs/app/api-reference/file-conventions/loading">loading.tsx</a> 파일을 사용하여 내용이 예상보다 더 길어지는 이유를 설명합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/destination/loading.tsx"'><code>'use client'

import { useOffline } from 'next/offline'

export default function Loading() {
  const isOffline = useOffline()

  return (
    &lt;div&gt;
      {isOffline ? 'Waiting for connection to load this page...' : 'Loading...'}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/destination/loading.js"'><code>'use client'

import { useOffline } from 'next/offline'

export default function Loading() {
  const isOffline = useOffline()

  return (
    &lt;div&gt;
      {isOffline ? 'Waiting for connection to load this page...' : 'Loading...'}
    &lt;/div&gt;
  )
}</code></pre>
<p>연결이 복원되면 Next.js가 차단된 요청과 동적 콘텐츠 스트림을 자동으로 추적합니다.</p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.x.0</code></td>
<td><code>useOffline</code> 후크 소개.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/useOffline">useOffline</a>: 자동적으로 연결 및 재시행 실패한 요구를 검출하기 위하여 실험적인 \`useOffline\` 윤곽 선택권을 가능하게 하는 방법을 알아내십시오.</li>
<li><a href="#/docs/app/guides/progressive-web-apps">PWAs</a>: Next.js와 Progressive Web Application (PWA) 구축 방법을 알아보세요.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>useOffline</code> hook returns a boolean indicating whether the app is currently offline. Use it to render connectivity-aware UI, such as a banner when the user loses their network connection, or an offline-aware Suspense fallback.</p>
<p>The hook is one piece of a larger feature. Enabling the <a href="#/docs/app/api-reference/config/next-config-js/useOffline"><code>experimental.useOffline</code></a> config option turns on offline connectivity detection and automatic retry of blocked navigation, prefetch, and Server Action requests, and exposes this hook so Client Components can read the state.</p>
<p>Without the flag, this hook always returns <code>false</code>.</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    useOffline: true,
  },
}</code></pre>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/offline-status.tsx"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineStatus() {
  const isOffline = useOffline()
  return &lt;div&gt;{isOffline ? 'Offline' : 'Online'}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/offline-status.js"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineStatus() {
  const isOffline = useOffline()
  return &lt;div&gt;{isOffline ? 'Offline' : 'Online'}&lt;/div&gt;
}</code></pre>
<p>For details on how connectivity is detected and requests retried, see <a href="#/docs/app/api-reference/config/next-config-js/useOffline#how-retry-works">How retry works</a>.</p>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>const isOffline = useOffline()</code></pre>
<p><code>useOffline</code> does not take any parameters.</p>
<h2 id="returns">Returns</h2>
<p><code>useOffline</code> returns a <code>boolean</code>:</p>
<table>
<thead>
<tr>
<th>Value</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>true</code></td>
<td>The app is offline. A network request has failed, or the browser has fired an <code>offline</code> event.</td>
</tr>
<tr>
<td><code>false</code></td>
<td>The app is online, or rendering on the server. This is also the initial value before hydration completes.</td>
</tr>
</tbody></table>
<h2 id="examples">Examples</h2>
<h3 id="show-an-offline-banner">Show an offline banner</h3>
<p>Render a persistent banner whenever the user loses connectivity.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/components/offline-banner.tsx"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineBanner() {
  const isOffline = useOffline()

  if (!isOffline) {
    return null
  }

  return (
    &lt;div role="status" className="offline-banner"&gt;
      You are offline. Some content may be unavailable.
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/components/offline-banner.js"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineBanner() {
  const isOffline = useOffline()

  if (!isOffline) {
    return null
  }

  return (
    &lt;div role="status" className="offline-banner"&gt;
      You are offline. Some content may be unavailable.
    &lt;/div&gt;
  )
}</code></pre>
<p>Render it in the root layout so the banner shows on every route:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { OfflineBanner } from './components/offline-banner'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;OfflineBanner /&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import { OfflineBanner } from './components/offline-banner'

export default function RootLayout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;OfflineBanner /&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h3 id="offline-aware-suspense-fallback">Offline-aware Suspense fallback</h3>
<p>When a user navigates to a route while offline, the prefetched static shell renders immediately but the dynamic content behind a <code>&lt;Suspense&gt;</code> boundary blocks on the network. For example, use <code>useOffline</code> inside a <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.tsx</code></a> file to explain why the content is taking longer than expected.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/destination/loading.tsx"'><code>'use client'

import { useOffline } from 'next/offline'

export default function Loading() {
  const isOffline = useOffline()

  return (
    &lt;div&gt;
      {isOffline ? 'Waiting for connection to load this page...' : 'Loading...'}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/destination/loading.js"'><code>'use client'

import { useOffline } from 'next/offline'

export default function Loading() {
  const isOffline = useOffline()

  return (
    &lt;div&gt;
      {isOffline ? 'Waiting for connection to load this page...' : 'Loading...'}
    &lt;/div&gt;
  )
}</code></pre>
<p>When connectivity is restored, Next.js retries the blocked request and the dynamic content streams in automatically.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v16.x.0</code></td>
<td><code>useOffline</code> hook introduced.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/useOffline">useOffline</a>: Learn how to enable the experimental \`useOffline\` configuration option to detect connectivity and retry failed requests automatically.</li>
<li><a href="#/docs/app/guides/progressive-web-apps">PWAs</a>: Learn how to build a Progressive Web Application (PWA) with Next.js.</li>
</ul>
`
})

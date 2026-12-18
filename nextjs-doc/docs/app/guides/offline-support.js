registerDocument("/docs/app/guides/offline-support", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p>네트워크는 소프트 네비게이션, 데이터 fetch, 또는 클라이언트의 mutation throw 오류. 명시적 취급 없이, UI는 틈 또는 사용자가 재부탁할 수 있도록 미끄러운 UI를 구축해야 합니다.</p>
<p><a href="#/docs/app/api-reference/config/next-config-js/useOffline">experimental.useOffline</a> 활성화, 실패 탐색, RSC 데이터 fetch, prefetch, 또는 서버 동작은 네트워크가 다운되면 더 이상 던져. Next.js는 연결이 반환되면 종료 및 retries을 유지.</p>
<p>요청이 종료된 동안 UI는 로딩 상태(Sspense fallback, 또는 Server Action의 Pending transition)에 앉아서 느린 서버와 동일하게 보입니다. <a href="#/docs/app/api-reference/functions/use-offline">useOffline</a> Hook을 사용하여 앱이 오프라인 때 사용자 피드백을 제공합니다.</p>
<p>클라이언트 컴포넌트 내부 <code>fetch()</code>에 직접 문제가 있거나 React Query 또는 SWR와 같은 클라이언트 측 데이터 라이브러리를 통해 라이브러리의 자체 복원 정책에 따라 유지하십시오. 프레임워크의 탐지 및 오염 행동을 위해 어떻게 재시동할 수 있는지 알아보십시오. <a href="#/docs/app/api-reference/config/next-config-js/useOffline#how-retry-works">↗ 재량 작업</a></p>
<h2 id="example">예제</h2>
<p>우리는 모든 요청에 신선한 데이터를 태깅하는 실시간 페이지 구축, Server Action을 호출하는 핑 양식.</p>
<ul>
<li>출처: <a href="https://github.com/nextjs/use-offline">github.com/nextjs/use-offline</a></li>
<li>라이브 데모: <a href="https://use-offline.labs.vercel.dev">use-offline.labs.vercel.dev</a></li>
</ul>
<p>동반자 데모에는 이 대시보드의 두 가지 버전이 있습니다. <code>/without-feedback</code>은 일반 로딩 낙하를 사용하며 <code>/with-feedback</code>는 연결 인식을 사용합니다. 이 가이드의 다음 섹션은 각 건물을 통해 걸어갑니다.</p>
<h2 id="enable-offline-detection-and-see-the-default-behavior">오프라인 탐지를 활성화하고 기본 동작을 볼 수 있습니다.</h2>
<p><code>experimental.useOffline</code>을 켜십시오. 이 가이드는 또한 <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">캐시 컴포넌트</a> 및 <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>을 가능하게합니다. Cache 컴포넌트는 앱 쉘이 주변에서 렌더링 된 데이터를 uncached 데이터로 가능한 한 가까운 Suspense 경계를 배치 할 수 있습니다. Partial Prefetching은 <a href="#/docs/app/glossary#app-shell">App Shell</a>이 <code>&lt;Link&gt;</code> prefetches를 갖는 것을 만들어서, 항법이 오프라인으로 일어날 때 렌더링할 준비가 되어 있습니다.</p>
<p>Cache 컴포넌트가 없다면, route-level <a href="#/docs/app/api-reference/file-conventions/loading">loading.tsx</a>은 세그먼트 레벨에서 동일한 오프라인 동작을 제공합니다. 아래 캐시 컴포넌트가 없는 것을 참조하십시오. <a href="#/docs/app/guides/offline-support#without-cache-components">↗ 캐시 컴포넌트없이</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    useOffline: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    useOffline: true,
  },
}</code></pre>
<p><code>&lt;Link&gt;</code>을 대시보드에 소스 페이지가 필요합니다. Next.js는 뷰포트를 입력하는 <code>&lt;Link&gt;</code>의 앱 쉘을 미리 움직여, 사전 흠집은 쉘을 오프라인으로 사용할 수 있는 것 입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;nav&gt;
      &lt;Link href="/dashboard"&gt;Dashboard&lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;nav&gt;
      &lt;Link href="/dashboard"&gt;Dashboard&lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p>그런 다음 대시보드 자체를 구축하십시오. 정적 쉘과 <code>&lt;Suspense&gt;</code> 경계 내부의 uncached 데이터 섹션. <code>getLiveMetrics</code>는 엔드포인트에 fetch 요청을 만드는 uncached 함가져오기니다. 모든 통화는 네트워크에 표시됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { getLiveMetrics } from '../lib/data'

export default function Dashboard() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Live metrics&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;MetricsTable /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}

async function MetricsTable() {
  const { services } = await getLiveMetrics()
  // render services
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { getLiveMetrics } from '../lib/data'

export default function Dashboard() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Live metrics&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;MetricsTable /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}

async function MetricsTable() {
  const { services } = await getLiveMetrics()
  // render services
}</code></pre>
<p>홈 페이지를로드합니다. 뷰포트에서 <code>&lt;Link&gt;</code>을 사용하면 대쉬보드의 정적 쉘이 미리 덮어 집니다. 오프라인으로 이동하고 <code>/dashboard</code>로 클릭하십시오. <a href="#/docs/app/guides/offline-support#testing">↗ 테스트</a></p>
<p>static shell에서 제목과 컨테이너 렌더링. <code>Loading...</code>의 fallback은 uncached <code>getLiveMetrics()</code> 호출이 완료 될 수 없기 때문에 무한하게 화면에 유지됩니다. 사용자는 느린 서버에서 동일한 스피너를 볼 수 있습니다.</p>
<p>온라인으로 돌아가기. 메트릭 테이블은 자동으로 스트림합니다. Next.js는 자체에 대한 요청을 검색하고, 클라이언트 코드가 포함되지 않습니다.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>이 기능은 현재 페이지의 사전표시 경로 및 서버 동작 호출에 부드러운 탐색에만 적용됩니다. 브라우저가 HTML을 전달하기 위해 네트워크가 필요하기 때문에 오프라인으로 여전히 실패하면서 전체 페이지 재로드가 필요합니다. 전체 오프라인로드는 서비스 작업자가 필요합니다 (<a href="#/docs/app/guides/progressive-web-apps">Progressive Web Apps</a> Guide 참조).</p>
</blockquote>
<p>다음, 연결 상태를 읽는 한 가지와 함께 일반 fallback UI를 대체합니다.</p>
<h2 id="report-connectivity-inside-the-suspense-fallback">Suspense fallback 내부의 연결성을 보고하십시오.</h2>
<p><code>useOffline</code>는 <code>true</code>를 반환합니다. 브라우저가 <code>offline</code> 이벤트를 불이 켜거나 탐색, 프리피치 또는 서버 액션 fetch가 실패합니다. 배경 연결 체크가 성공할 때 <code>false</code>로 돌아갑니다. 이것은 <code>navigator.onLine</code>보다 더 신뢰할 수 있으며 OS 네트워크 인터페이스를 반영하고 여전히 업스트림 인터넷을 가진 WiFi에 대한 <code>true</code>를보고합니다.</p>
<p>Hook에 기반한 메시지를 선택하는 클라이언트 컴포넌트를 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/connectivity-fallback.tsx"'><code>'use client'

import { useOffline } from 'next/offline'

export function ConnectivityFallback() {
  const isOffline = useOffline()

  return (
    &lt;p&gt;
      {isOffline
        ? 'Waiting for connection to load this section...'
        : 'Loading...'}
    &lt;/p&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/connectivity-fallback.js"'><code>'use client'

import { useOffline } from 'next/offline'

export function ConnectivityFallback() {
  const isOffline = useOffline()

  return (
    &lt;p&gt;
      {isOffline
        ? 'Waiting for connection to load this section...'
        : 'Loading...'}
    &lt;/p&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>useOffline</code>는 서버 측 렌더링 및 초기 하이드레이션 중 <code>false</code>를 반환합니다. 첫 번째 정확한 값은 앱 마운트 후 브라우저 보고서가 있는지 여부입니다.</p>
</blockquote>
<p>수스펜스 fallback로 전달합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={3,9} title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { getLiveMetrics } from '../lib/data'
import { ConnectivityFallback } from './connectivity-fallback'

export default function Dashboard() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Live metrics&lt;/h1&gt;
      &lt;Suspense fallback={&lt;ConnectivityFallback /&gt;}&gt;
        &lt;MetricsTable /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={3,9} title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { getLiveMetrics } from '../lib/data'
import { ConnectivityFallback } from './connectivity-fallback'

export default function Dashboard() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Live metrics&lt;/h1&gt;
      &lt;Suspense fallback={&lt;ConnectivityFallback /&gt;}&gt;
        &lt;MetricsTable /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p>오프라인으로 대시보드에 탐색하면, 가을백은 이제 "이 섹션을로드하는 연결을위한 경고 ..." 연결과 미사일이 사라지기 때문에 미터 스트림을 복원합니다.</p>
<p>이 페이지에만 표시하고, 스스펜스 경계가 대기 중입니다. 이 애플리케이션에서, 우리는 루트 레이아웃에 배너를 추가하므로 연결 상태는 어디에나 볼 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/offline-banner.tsx"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineBanner() {
  const isOffline = useOffline()

  if (!isOffline) {
    return null
  }

  return (
    &lt;div role="status"&gt;
      Offline. Pending requests will retry once you are back online.
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/offline-banner.js"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineBanner() {
  const isOffline = useOffline()

  if (!isOffline) {
    return null
  }

  return (
    &lt;div role="status"&gt;
      Offline. Pending requests will retry once you are back online.
    &lt;/div&gt;
  )
}</code></pre>
<p>루트 레이아웃에 추가.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,7} title="app/layout.tsx"'><code>import { OfflineBanner } from './offline-banner'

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
<pre data-lang='jsx highlight={1,7} title="app/layout.js"'><code>import { OfflineBanner } from './offline-banner'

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
<p>연결이 반환될 때, 모든 경로에 배너가 표시되고 숨겨집니다.</p>
<p>대부분의 앱을 위해, 보류 선적 상태는 충분합니다. root layout에 배너를 추가하여 앱의 연결 상태를 통신합니다. 콘텐츠가 로딩되는 상태에, <code>useOffline</code>을 사용하여 경로를 떨어뜨리고 오프라인 인식을 하게 합니다.</p>
<p>동일한 패턴은 매개 변하이드레이션 경로로 확장됩니다. <code>/chats/[id]</code> 같은 경로는 <code>/chats/42</code> 오프라인으로 탐색 할 때 공유 앱 쉘을 렌더링하고 <code>&lt;Suspense&gt;</code> 경계 하중 뒤에 동적 메시지가 연결이 반환 될 때. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></p>
<p>경로가 클릭을 앞서 퍼 링크 URL 데이터를 미리 태핑하면 <code>/chats/42</code>은 즉시 사전 태핑, 오프라인으로, 대신 연결이 반환됩니다. 더 많은 것을 배우기 위해 최적화된 prefetching를 보십시오. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></p>
<h2 id="retry-server-actions-after-the-network-returns">Retry Server Actions 네트워크가 반환된 후</h2>
<p>플래그가 없다면 네트워크가 fetch 오류를 발생시키지 않고, 기다리는 약속 거부를 겪지 않는 서버 동작. 귀하의 양식은 거부를 잡고 무엇을 결정해야 할지: 오류, 재시동 또는 어딘가에 큐를 표시하십시오.</p>
<p><code>experimental.useOffline</code> 활성화로, 실패는 코드를 도달하지 못합니다. 연결이 반환될 때까지 호출은, 요청이 다시 실행되고, 기다리는 약속은 서버의 응답으로 해결합니다. 시도 / 캐치 없음, 재시 루프 없음, 컴포넌트에 재연결 핸들러 없음.</p>
<p>단추는 아직도 얼고, 앉을 것입니다. <code>useOffline</code>를 가진 <code>useTransition</code>를 결합하여 오프라인 인식 상표를 줍니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/ping/actions.ts"'><code>'use server'

export async function ping(): Promise&lt;string&gt; {
  return new Date().toISOString()
}</code></pre>
<pre data-lang='tsx title="app/ping/ping-form.tsx"'><code>'use client'

import { useState, useTransition } from 'react'
import { useOffline } from 'next/offline'
import { ping } from './actions'

export function PingForm() {
  const [pongs, setPongs] = useState&lt;string[]&gt;([])
  const [pending, startTransition] = useTransition()
  const isOffline = useOffline()

  function handleSubmit() {
    startTransition(async () =&gt; {
      const pong = await ping()
      setPongs((prev) =&gt; [pong, ...prev])
    })
  }

  const label = pending
    ? isOffline
      ? 'Pinging (offline, will retry)...'
      : 'Pinging...'
    : 'Ping'

  return (
    &lt;form action={handleSubmit}&gt;
      &lt;button type="submit" disabled={pending}&gt;
        {label}
      &lt;/button&gt;
      &lt;ul&gt;
        {pongs.map((t) =&gt; (
          &lt;li key={t}&gt;{t}&lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/ping/actions.js"'><code>'use server'

export async function ping() {
  return new Date().toISOString()
}</code></pre>
<pre data-lang='jsx title="app/ping/ping-form.js"'><code>'use client'

import { useState, useTransition } from 'react'
import { useOffline } from 'next/offline'
import { ping } from './actions'

export function PingForm() {
  const [pongs, setPongs] = useState([])
  const [pending, startTransition] = useTransition()
  const isOffline = useOffline()

  function handleSubmit() {
    startTransition(async () =&gt; {
      const pong = await ping()
      setPongs((prev) =&gt; [pong, ...prev])
    })
  }

  const label = pending
    ? isOffline
      ? 'Pinging (offline, will retry)...'
      : 'Pinging...'
    : 'Ping'

  return (
    &lt;form action={handleSubmit}&gt;
      &lt;button type="submit" disabled={pending}&gt;
        {label}
      &lt;/button&gt;
      &lt;ul&gt;
        {pongs.map((t) =&gt; (
          &lt;li key={t}&gt;{t}&lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>버튼을 비활성화하고 "Pinging (offline, will retry)"에 라벨을 변경하는 동안 Ping을 클릭합니다. 연결이 중단되면 <code>ping()</code> 통화가 대기되고, 목록으로 타임 스탬프를 추가하고 "Ping"에 라벨을 반전합니다. 두번째 클릭 없음, 클라이언트 측 재량 부호 없음.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>오프라인에서는 서버 동작 중에 링크를 클릭하면 아무것도 할 수 없습니다. 링크의 탐색은 네트워크와 같은 연결 신호 뒤에 같은 쿼리를 작업. 연결이 반환될 때 두 가지 해결.</p>
</blockquote>
<h2 id="testing">테스트</h2>
<p><code>next build &amp;&amp; next start</code>로 이 기능을 테스트합니다. Dev 모드는 오프라인 동작에 대한 신뢰할 수 있는 참조가 아닙니다.</p>
<p>Chrome에서 <a href="https://developer.chrome.com/docs/devtools/network/reference#offline">DevTools &gt; Network &gt; Offline</a>을 사용하십시오. Firefox에서 네트워크 모니터의 스로틀링 메뉴를 사용하십시오. 실제 테스트의 경우 노트북 또는 전화의 토글 비행기 모드, WiFi를 분리하거나 네트워크 케이블을 끊지 마십시오. <a href="https://firefox-source-docs.mozilla.org/devtools-user/network_monitor/throttling/index.html">↗ Network Monitor's throttling menu</a></p>
<h2 id="without-cache-components">캐시 컴포넌트없이</h2>
<p><a href="#/docs/app/api-reference/file-conventions/loading">loading.tsx</a> 의 경로 수준은 같은 일을합니다. 그것은 다음에 제공합니다.js 경로의 쉘으로 prefetch에 경계, 그래서 쉘은 오프라인 렌더링 및 페이지는 한 번 네트워크 반환을 다시 시작합니다. <code>loading.tsx</code>의 사전 표를 하는 일은 어떻게 작동하나요? <code>useOffline</code> 후크, 배너 및 Server Action 리트리는 모두 같은 방식으로 동작합니다. <a href="#/docs/app/guides/prefetching">↗ 프리페치</a></p>
<h2 id="next-steps">다음 단계</h2>
<ul>
<li><code>useOffline</code> 걸이 참고 <a href="#/docs/app/api-reference/functions/use-offline">↗ useOffline Hook 참고</a></li>
<li><code>experimental.useOffline</code> 설정 참조 <a href="#/docs/app/api-reference/config/next-config-js/useOffline">↗ experimental.useoffline 설정 참조</a></li>
<li><code>loading.tsx</code> 파일 컨벤션 <a href="#/docs/app/api-reference/file-conventions/loading">↗ load.tsx 파일 컨벤션</a></li>
<li>Progressive Web Apps 서비스 기반 오프라인 캐싱 가이드 <a href="#/docs/app/guides/progressive-web-apps">↗ Progressive Web Apps guide</a></li>
</ul>
<h2 id="learn-more">더 알아보기</h2>
<p>이 가이드에서 사용되는 Hook 및 config 플래그.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/use-offline">useOffline</a>: useOffline 걸이를 위한 API 참고.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/useOffline">useOffline</a>: 자동적으로 연결 및 재시행 실패한 요구를 검출하기 위하여 실험적인 \`useOffline\` 윤곽 선택권을 가능하게 하는 방법을 알아내십시오.</li>
<li><a href="#/docs/app/guides/progressive-web-apps">PWAs</a>: Next.js와 Progressive Web Application (PWA) 구축 방법을 알아보세요.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>Network failures during a soft navigation, a data fetch, or a mutation throw errors in the client. Without explicit handling, the UI either breaks or you have to build a fallback UI that asks the user to retry.</p>
<p>With <a href="#/docs/app/api-reference/config/next-config-js/useOffline"><code>experimental.useOffline</code></a> enabled, a failed navigation, RSC data fetch, prefetch, or Server Action no longer throws when the network is down. Next.js keeps it pending and retries it once the connection returns.</p>
<p>While the request is pending, the UI sits in its loading state (a Suspense fallback, or a pending transition for a Server Action), which looks the same as a slow server. Use the <a href="#/docs/app/api-reference/functions/use-offline"><code>useOffline</code></a> hook to give users feedback when the app is offline.</p>
<p>Requests you issue directly with <code>fetch()</code> inside a Client Component, or through a client-side data library like React Query or SWR, stay under that library's own retry policy. See <a href="#/docs/app/api-reference/config/next-config-js/useOffline#how-retry-works">How retry works</a> for the framework's detection and polling behavior.</p>
<h2 id="example">Example</h2>
<p>We will build a live-metrics page that fetches fresh data on every request, plus a ping form that calls a Server Action.</p>
<ul>
<li>Source: <a href="https://github.com/nextjs/use-offline">github.com/nextjs/use-offline</a></li>
<li>Live demo: <a href="https://use-offline.labs.vercel.dev">use-offline.labs.vercel.dev</a></li>
</ul>
<p>The companion demo has two versions of this dashboard: <code>/without-feedback</code> uses a generic loading fallback, <code>/with-feedback</code> uses a connectivity-aware one. The next sections of this guide walk through building each.</p>
<h2 id="enable-offline-detection-and-see-the-default-behavior">Enable offline detection and see the default behavior</h2>
<p>Turn on <code>experimental.useOffline</code>. This guide also enables <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a> and <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>. Cache Components lets you place the Suspense boundary as close as possible to the uncached data, with the <a href="#/docs/app/glossary#app-shell">App Shell</a> rendered around it. Partial Prefetching makes that App Shell the unit a <code>&lt;Link&gt;</code> prefetches, so it is ready to render when a navigation happens offline.</p>
<p>Without Cache Components, a route-level <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.tsx</code></a> gives you the same offline behavior at the segment level. See <a href="#/docs/app/guides/offline-support#without-cache-components">Without Cache Components</a> below.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    useOffline: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    useOffline: true,
  },
}</code></pre>
<p>You also need a source page with a <code>&lt;Link&gt;</code> to the dashboard. Next.js prefetches the App Shell of any <code>&lt;Link&gt;</code> that enters the viewport, and that prefetch is what makes the shell available offline.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;nav&gt;
      &lt;Link href="/dashboard"&gt;Dashboard&lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import Link from 'next/link'

export default function Home() {
  return (
    &lt;nav&gt;
      &lt;Link href="/dashboard"&gt;Dashboard&lt;/Link&gt;
    &lt;/nav&gt;
  )
}</code></pre>
<p>Then build the dashboard itself: a static shell and an uncached data section inside a <code>&lt;Suspense&gt;</code> boundary. <code>getLiveMetrics</code> is an uncached function that makes a fetch request to an endpoint; every call hits the network.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { getLiveMetrics } from '../lib/data'

export default function Dashboard() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Live metrics&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;MetricsTable /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}

async function MetricsTable() {
  const { services } = await getLiveMetrics()
  // render services
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { getLiveMetrics } from '../lib/data'

export default function Dashboard() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Live metrics&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;MetricsTable /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}

async function MetricsTable() {
  const { services } = await getLiveMetrics()
  // render services
}</code></pre>
<p>Load the home page. With the <code>&lt;Link&gt;</code> in the viewport, the dashboard's static shell is prefetched. Go offline (see <a href="#/docs/app/guides/offline-support#testing">Testing</a> below) and click through to <code>/dashboard</code>.</p>
<p>The title and container render from the static shell. The <code>Loading...</code> fallback stays on screen indefinitely because the uncached <code>getLiveMetrics()</code> call cannot complete. The user sees the same spinner they would see for a slow server.</p>
<p>Toggle back to <strong>Online</strong>. The metrics table streams in automatically. Next.js retried the request on its own, no client code involved.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>This feature only applies to soft navigations into prefetched routes and Server Action calls from the current page. A full page reload while offline still fails because the browser needs the network to deliver the HTML; full offline loads would need a service worker (see the <a href="#/docs/app/guides/progressive-web-apps">Progressive Web Apps</a> guide).</p>
</blockquote>
<p>Next, replace the generic fallback UI with one that reads the connectivity state.</p>
<h2 id="report-connectivity-inside-the-suspense-fallback">Report connectivity inside the Suspense fallback</h2>
<p><code>useOffline</code> returns <code>true</code> when the browser fires an <code>offline</code> event <strong>or</strong> when a navigation, prefetch, or Server Action fetch fails. It flips back to <code>false</code> when a background connectivity check succeeds. This is more reliable than <code>navigator.onLine</code>, which only reflects the OS network interface and still reports <code>true</code> for a device on WiFi with no upstream internet.</p>
<p>Create a client component that picks its message based on the hook.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/connectivity-fallback.tsx"'><code>'use client'

import { useOffline } from 'next/offline'

export function ConnectivityFallback() {
  const isOffline = useOffline()

  return (
    &lt;p&gt;
      {isOffline
        ? 'Waiting for connection to load this section...'
        : 'Loading...'}
    &lt;/p&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/connectivity-fallback.js"'><code>'use client'

import { useOffline } from 'next/offline'

export function ConnectivityFallback() {
  const isOffline = useOffline()

  return (
    &lt;p&gt;
      {isOffline
        ? 'Waiting for connection to load this section...'
        : 'Loading...'}
    &lt;/p&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>useOffline</code> returns <code>false</code> during server-side rendering and initial hydration. The first accurate value is whatever the browser reports after the app mounts.</p>
</blockquote>
<p>Pass it as the Suspense fallback.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={3,9} title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import { getLiveMetrics } from '../lib/data'
import { ConnectivityFallback } from './connectivity-fallback'

export default function Dashboard() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Live metrics&lt;/h1&gt;
      &lt;Suspense fallback={&lt;ConnectivityFallback /&gt;}&gt;
        &lt;MetricsTable /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={3,9} title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import { getLiveMetrics } from '../lib/data'
import { ConnectivityFallback } from './connectivity-fallback'

export default function Dashboard() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Live metrics&lt;/h1&gt;
      &lt;Suspense fallback={&lt;ConnectivityFallback /&gt;}&gt;
        &lt;MetricsTable /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p>Navigating to the dashboard while offline, the fallback now reads "Waiting for connection to load this section..." Restore connectivity and the metrics stream in as the fallback disappears.</p>
<p>The fallback only shows on this page, and only while its Suspense boundary is waiting. In this app, we add a banner in the root layout so connectivity state is visible everywhere.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/offline-banner.tsx"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineBanner() {
  const isOffline = useOffline()

  if (!isOffline) {
    return null
  }

  return (
    &lt;div role="status"&gt;
      Offline. Pending requests will retry once you are back online.
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/offline-banner.js"'><code>'use client'

import { useOffline } from 'next/offline'

export function OfflineBanner() {
  const isOffline = useOffline()

  if (!isOffline) {
    return null
  }

  return (
    &lt;div role="status"&gt;
      Offline. Pending requests will retry once you are back online.
    &lt;/div&gt;
  )
}</code></pre>
<p>Add it to the root layout.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1,7} title="app/layout.tsx"'><code>import { OfflineBanner } from './offline-banner'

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
<pre data-lang='jsx highlight={1,7} title="app/layout.js"'><code>import { OfflineBanner } from './offline-banner'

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
<p>The banner shows on every route while offline, and hides when connectivity returns.</p>
<p>For most apps, the pending loading state is enough. Add a banner in the root layout to communicate the connectivity state across the app. To surface that state right where the content is loading, make the route's Suspense fallback itself offline-aware with <code>useOffline</code>.</p>
<p>The same pattern extends to parameterized routes. A route like <code>/chats/[id]</code> renders its shared <a href="#/docs/app/glossary#app-shell">App Shell</a> when you navigate to <code>/chats/42</code> offline, and the dynamic messages behind its <code>&lt;Suspense&gt;</code> boundary load when the connection returns.</p>
<p>If the route also prefetches its per-link URL data ahead of the click, <code>/chats/42</code> renders its messages from that prefetch immediately, even offline, instead of waiting for the connection to return. See <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a> to learn more.</p>
<h2 id="retry-server-actions-after-the-network-returns">Retry Server Actions after the network returns</h2>
<p>Without the flag, a Server Action called with no network throws a fetch error and the awaited promise rejects. Your form has to catch the rejection and decide what to do: show an error, retry, or queue it somewhere.</p>
<p>With <code>experimental.useOffline</code> enabled, that failure never reaches your code. The call stays pending until the connection returns, the request runs again, and the awaited promise resolves with the server's response. No try/catch, no retry loop, no reconnection handler in the component.</p>
<p>The button is still going to sit there looking frozen, though. Combine <code>useTransition</code> with <code>useOffline</code> to give it an offline-aware label.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/ping/actions.ts"'><code>'use server'

export async function ping(): Promise&lt;string&gt; {
  return new Date().toISOString()
}</code></pre>
<pre data-lang='tsx title="app/ping/ping-form.tsx"'><code>'use client'

import { useState, useTransition } from 'react'
import { useOffline } from 'next/offline'
import { ping } from './actions'

export function PingForm() {
  const [pongs, setPongs] = useState&lt;string[]&gt;([])
  const [pending, startTransition] = useTransition()
  const isOffline = useOffline()

  function handleSubmit() {
    startTransition(async () =&gt; {
      const pong = await ping()
      setPongs((prev) =&gt; [pong, ...prev])
    })
  }

  const label = pending
    ? isOffline
      ? 'Pinging (offline, will retry)...'
      : 'Pinging...'
    : 'Ping'

  return (
    &lt;form action={handleSubmit}&gt;
      &lt;button type="submit" disabled={pending}&gt;
        {label}
      &lt;/button&gt;
      &lt;ul&gt;
        {pongs.map((t) =&gt; (
          &lt;li key={t}&gt;{t}&lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/ping/actions.js"'><code>'use server'

export async function ping() {
  return new Date().toISOString()
}</code></pre>
<pre data-lang='jsx title="app/ping/ping-form.js"'><code>'use client'

import { useState, useTransition } from 'react'
import { useOffline } from 'next/offline'
import { ping } from './actions'

export function PingForm() {
  const [pongs, setPongs] = useState([])
  const [pending, startTransition] = useTransition()
  const isOffline = useOffline()

  function handleSubmit() {
    startTransition(async () =&gt; {
      const pong = await ping()
      setPongs((prev) =&gt; [pong, ...prev])
    })
  }

  const label = pending
    ? isOffline
      ? 'Pinging (offline, will retry)...'
      : 'Pinging...'
    : 'Ping'

  return (
    &lt;form action={handleSubmit}&gt;
      &lt;button type="submit" disabled={pending}&gt;
        {label}
      &lt;/button&gt;
      &lt;ul&gt;
        {pongs.map((t) =&gt; (
          &lt;li key={t}&gt;{t}&lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p>Clicking <strong>Ping</strong> while offline disables the button and changes its label to "Pinging (offline, will retry)...". Restoring connectivity resolves the awaited <code>ping()</code> call, appends the timestamp to the list, and reverts the label to "Ping". No second click, no client-side retry code.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p>While offline, clicking a link during a pending Server Action may appear to do nothing. The link's navigation also needs the network and queues behind the same connectivity signal as the action. Both resolve when the connection returns.</p>
</blockquote>
<h2 id="testing">Testing</h2>
<p>Test this feature with <code>next build &amp;&amp; next start</code>. Dev mode is not a reliable reference for offline behavior.</p>
<p>In Chrome, use <a href="https://developer.chrome.com/docs/devtools/network/reference#offline">DevTools &gt; Network &gt; <strong>Offline</strong></a>; in Firefox, use the <a href="https://firefox-source-docs.mozilla.org/devtools-user/network_monitor/throttling/index.html">Network Monitor's throttling menu</a>. For a real-world test, toggle airplane mode on your laptop or phone, disconnect WiFi, or unplug the network cable.</p>
<h2 id="without-cache-components">Without Cache Components</h2>
<p>A route-level <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.tsx</code></a> does the same job. It gives Next.js a boundary to prefetch as the route's shell, so the shell renders offline and the page resumes once the network returns. For how <code>loading.tsx</code> prefetching works, see <a href="#/docs/app/guides/prefetching">Prefetching</a>. The <code>useOffline</code> hook, banner, and Server Action retry all behave the same way.</p>
<h2 id="next-steps">Next steps</h2>
<ul>
<li><a href="#/docs/app/api-reference/functions/use-offline"><code>useOffline</code> hook reference</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/useOffline"><code>experimental.useOffline</code> config reference</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.tsx</code> file convention</a></li>
<li><a href="#/docs/app/guides/progressive-web-apps">Progressive Web Apps guide</a> for service-worker-based offline caching</li>
</ul>
<h2 id="learn-more">Learn more</h2>
<p>The hook and config flag used in this guide.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/use-offline">useOffline</a>: API Reference for the useOffline hook.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/useOffline">useOffline</a>: Learn how to enable the experimental \`useOffline\` configuration option to detect connectivity and retry failed requests automatically.</li>
<li><a href="#/docs/app/guides/progressive-web-apps">PWAs</a>: Learn how to build a Progressive Web Application (PWA) with Next.js.</li>
</ul>
`
})

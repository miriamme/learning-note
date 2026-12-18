registerDocument("/docs/app/guides/prefetching", {
  ko: `<p>Prefetching은 경로가 즉시 느낄 수 있는 네비게이션을 만듭니다. 기본적으로, Next.js prefetches routes는 애플리케이션 코드의 링크에 기반합니다.</p>
<p>이 가이드는 prefetching 작품, what Next.js prefetches for you, 그리고 그것을 제어하는 방법 설명:</p>
<ul>
<li><a href="#/docs/app/guides/prefetching#how-does-prefetching-work">어떻게 사전 작업을 수행합니까?</a></li>
<li><a href="#/docs/app/guides/prefetching#what-nextjs-prefetches-automatically">Next.js의 prefetches가 자동으로 작동</a></li>
<li><a href="#/docs/app/guides/prefetching#controlling-prefetching">통제 prefetching</a></li>
<li><a href="#/docs/app/guides/prefetching#troubleshooting">Troubleshooting</a></li>
</ul>
<blockquote>
<p><a href="#/docs/app/guides/prefetching#partial-prefetching">Partial Prefetching</a>을 사용하나요? <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a> 활성화를 통해 <code>&lt;Link&gt;</code> 기본은 풀 페이지보다는 per-route <a href="#/docs/app/glossary#app-shell">App Shell</a>을 미리 태핑합니다. 아래의 부분적인 Prefetching을 확인하고 채택 경로에 대한 Partial Prefetching을 채택하십시오. <a href="#/docs/app/guides/adopting-partial-prefetching">↗ 부분 프리페치 도입</a></p>
</blockquote>
<h2 id="how-does-prefetching-work">어떻게 사전 작업을 수행합니까?</h2>
<p>경로의 탐색을 할 때, HTML 및 JavaScript 파일과 같은 페이지의 브라우저 요청 자산. Prefetching은 새로운 경로로 이동하기 전에이 리소스를 미리 끌어내는 과정입니다.</p>
<p>Next.js는 경로를 기반으로 한 작은 JavaScript 펑크로 애플리케이션을 자동으로 분할합니다. 대신 전통적인 SPA와 같은 모든 코드를로드하는 대신, 현재 경로에 필요한 코드만로드됩니다. 이 앱의 다른 부분이 배경에로드되는 동안 초기 로드 시간을 감소시킵니다. 링크 클릭시, 새로운 경로의 리소스는 이미 브라우저 캐시에로드되었습니다.</p>
<p>새 페이지로 탐색 할 때, 전체 페이지 재로드 또는 브라우저 로딩 스피너가 없습니다. 대신 Next.js는 클라이언트 측 전환을 수행하고 페이지를 탐색하는 즉시 느낌을줍니다. <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ client-side transition</a></p>
<h2 id="what-nextjs-prefetches-automatically">Next.js의 prefetches가 자동으로 작동</h2>
<p>Next.js prefetches는 생산에서 자동으로. 각 <code>&lt;Link&gt;</code>은 뷰포트를 입력하고, Next.js는 그 뒤에 경로를 미리 보며, 링크를 전체 페이지가 네트워크에 홍수하지 않도록 설정한다. 각 경로의 얼마나 prefetches는 경로가 정적 또는 동적인지 여부에 따라 달라집니다, 부분적인 Prefetching이 활성화 될 때 변경. <a href="#/docs/app/guides/prefetching#partial-prefetching">↗ Partial Prefetching</a></p>
<h3 id="prefetching-static-vs-dynamic-routes">Prefetching static vs. 역동적 인 경로</h3>
<p>Cache 컴포넌트가 없다면, 정적 경로는 전체에서 미리 계산되며, 동적 경로는 <a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a> 경계를 가지고 있지 않는 한 건너 뛰는 것입니다.</p>
<table>
<thead>
<tr>
<th></th>
<th>Static 페이지</th>
<th><strong>Dynamic page</strong></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Prefetched</strong></td>
<td>예, 전체 경로</td>
<td><a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a>이 아닌</td>
</tr>
<tr>
<td><a href="#/docs/app/glossary#client-cache"><strong>Client Cache TTL</strong></a></td>
<td>5 분 (기본값)</td>
<td>활성화하지 않는 한, 떨어져 <a href="#/docs/app/api-reference/config/next-config-js/staleTimes">↗ enabled</a></td>
</tr>
<tr>
<td>클릭에 Server Roundtrip</td>
<td>이름 *</td>
<td>예, 쉘 후 스트림 <a href="#/docs/app/getting-started/caching">↗ shell</a></td>
</tr>
</tbody></table>
<blockquote>
<p>알아 두기</p>
<p>초기 탐색 중에 브라우저는 HTML, JavaScript 및 React Server 컴포넌트(RSC) 페이로드를 fetches합니다. 이후의 탐색을 위해 브라우저는 서버 컴포넌트 및 JS 번들을 위한 RSC Payload를 fetch합니다.</p>
</blockquote>
<h3 id="automatic-prefetch">자동 prefetch</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/nav-link.tsx"'><code>import Link from 'next/link'

export default function NavLink() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/nav-link.js"'><code>import Link from 'next/link'

export default function NavLink() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<table>
<thead>
<tr>
<th>Context에</th>
<th>Prefetched 페이로드</th>
<th><strong>Client Cache TTL</strong></th>
</tr>
</thead>
<tbody><tr>
<td><code>loading.js</code>의</td>
<td>전체 페이지</td>
<td>5분(<a href="#/docs/app/api-reference/config/next-config-js/staleTimes">staleTimes.static</a>)</td>
</tr>
<tr>
<td><code>loading.js</code>로</td>
<td>첫 번째 로딩 경계에 레이아웃</td>
<td>기본값으로 해제 (<a href="#/docs/app/api-reference/config/next-config-js/staleTimes">staleTimes.dynamic</a>)</td>
</tr>
</tbody></table>
<p>자동적인 prefetching는 생산에서 단지 뛰기. <code>prefetch={false}</code>로 무능한 Prefetch에 있는 래퍼를 사용하. <a href="#/docs/app/guides/prefetching#disabled-prefetch">↗ Disabled Prefetch</a></p>
<h3 id="prefetch-scheduling">Prefetch 스케줄링</h3>
<p>Next.js는 다음 순서에 prefetches를 수행하는 작은 작업 큐를 유지합니다.</p>
<ol>
<li>viewport의 링크</li>
<li>사용자 의도를 보여주는 링크 (hover or touch)</li>
<li>더 많은 링크 대체 이전 ones</li>
<li>링크 스크롤 오프 스크린은 discarded</li>
</ol>
<p>스케줄러는 사용되지 않은 다운로드를 최소화하면서도 놀라운 탐색을 전합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>실험 <a href="#/docs/app/guides/offline-support">useOffline</a> 구성을 활성화한 상태에서, 앱이 연결 드롭에서 복구 할 때 이 큐를 통해 prefetches 이력서를 종료합니다.</p>
</blockquote>
<h3 id="client-cache">클라이언트 캐시</h3>
<p>Next.js는 React Server Component payloads를 메모리에 저장하고, 경로 세그먼트에 의해 키워집니다. sibling 경로 (예 : <code>/dashboard/settings</code> → <code>/dashboard/analytics</code>) 사이에 탐색 할 때, Next.js는 부모 레이아웃을 재사용하고 업데이트 된 잎 페이지를 fetches합니다.</p>
<h3 id="partial-prefetching">Partial Prefetching</h3>
<p><a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">partialPrefetching</a> 구성을 통해 <a href="#/docs/app/glossary#partial-prefetching">Partial Prefetching</a> 활성화 (Cache 컴포넌트가 필요), per-route <a href="#/docs/app/glossary#app-shell">App Shell</a>에 위의 모든 또는 노스팅 모델에서 prefetching 스위치를 : <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<ul>
<li>경로 당 한 쉘, 링크 건너 공유. <code>&lt;Link&gt;</code>은 분기별 앱 쉘을 준비하고 정적 및 세션 출력을 보유하고 있습니다. 동일한 경로에 대한 링크의 모든 수는 하나의 쉘을 재사용, 첫 번째 링크가 시청 포트에 입력 한 후, 그래서 많은 링크가 가진 페이지는 전체에서 각 경로에 미리 표를 붙일 수 있습니다.</li>
<li>나머지 스트림. 탐색 후 Uncached 데이터 스트림, 쉘의 <code>&lt;Suspense&gt;</code> 경계 뒤에. 링크는 <a href="#/docs/app/guides/optimizing-prefetching">prefetch={true}</a>와 사전 표를 통해 URL 데이터 (<code>searchParams</code>, <code>params</code>)을 해결할 수 있습니다.</li>
<li>즉각적인 불완전한 불완전한. 서버 행동 (<code>updateTag</code>, <code>revalidatePath</code>, 또는 즉시 폭발 <code>revalidateTag</code>) 명확한 prefetched 경로에서 자료의 유효성. revalidation APIs의 차이를 위한 클라이언트 캐시 행동을 보십시오. <a href="#/docs/app/api-reference/functions/cacheLife#client-cache-behavior">↗ client cache behavior</a></li>
</ul>
<p>행동 변화와 권장 채택 경로에 대한 부분적인 준비를 참조하십시오. <code>prefetch={true}</code> 탐색 전에 캐시 된 URL 별 콘텐츠를 해결하기 위해 최적화 된 사전 태핑을 참조하십시오. <a href="#/docs/app/guides/adopting-partial-prefetching">↗ 부분 프리페치 도입</a> <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></p>
<h2 id="controlling-prefetching">통제 prefetching</h2>
<p>Next.js prefetches는 기본적으로 리소스 예산이나 탐색 패턴에 맞는 경우 링크 당 튜닝 할 수 있습니다.</p>
<h3 id="manual-prefetch">수동 prefetch</h3>
<p>수동으로 Prefetch하려면 <code>next/navigation</code>에서 <code>useRouter</code> 후크를 가져 오고 <code>router.prefetch()</code>를 호출하여 Viewport 또는 분석, hover 또는 스크롤에 대한 응답으로 따뜻한 경로로 이동합니다.</p>
<p><a href="#/docs/app/guides/prefetching#partial-prefetching">Partial Prefetching</a>을 통해 <code>router.prefetch(href)</code>은 기본 <code>&lt;Link&gt;</code>로 동일한 앱 쉘을 요청합니다. <code>{ kind: 'full' }</code>를 <code>&lt;Link prefetch={true}&gt;</code>와 일치하여, 각 링크 단계에 맞게 전달합니다. per-link 단계는 <a href="#/docs/app/api-reference/functions/prefetch">await prefetch()</a>의 밑에 캐시할 수 있는 내용을 포함할 수 있습니다. <code>{ kind: 'navigation' }</code>을 <a href="#/docs/app/api-reference/functions/navigation">await navigation()</a> 아래에서 요청하는 콘텐츠를 <a href="#/docs/app/api-reference/components/link#prefetch">&lt;Link prefetch="navigation"&gt;</a>에 전달합니다.</p>
<pre data-lang="tsx"><code>'use client'

import { useRouter } from 'next/navigation'
import { CustomLink } from '@components/link'

export function PricingCard() {
  const router = useRouter()

  return (
    &lt;div onMouseEnter={() =&gt; router.prefetch('/pricing', { kind: 'full' })}&gt;
      {/* other UI elements */}
      &lt;CustomLink href="/pricing"&gt;View Pricing&lt;/CustomLink&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>컴포넌트 부하가 멈출 때 URL을 미리 넣기 위해 확장 또는 거부 링크를 참조하십시오. <a href="#/docs/app/guides/prefetching#extending-or-ejecting-link">↗ 확장 또는 방출 링크</a></p>
<h3 id="hover-triggered-prefetch">Hover-triggered prefetch</h3>
<blockquote>
<p>주의와 시험:</p>
<p><code>Link</code> 확장은 미리 표를 유지하고 캐시 유효성, 접근성 문제를 유지하도록 선택합니다. 기본값이 충분할 때만 이 작업을 수행하십시오.</p>
</blockquote>
<p>기본적으로 <code>&lt;Link&gt;</code> prefetches는 뷰포트를 입력할 때입니다. 사용자가 방문할 가능성이 큽니다. 링크가 링크를 통해 hover가 링크를 통해 읽을 때까지 테이너 prefetching:</p>
<pre data-lang="tsx"><code>'use client'

import Link from 'next/link'
import { useState } from 'react'

export function HoverPrefetchLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const [active, setActive] = useState(false)

  return (
    &lt;Link
      href={href}
      prefetch={active ? null : false}
      onMouseEnter={() =&gt; setActive(true)}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<p><code>prefetch={null}</code>은 사용자가 의도 한 번 기본 prefetching을 복원합니다.</p>
<p><a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>으로 <code>prefetch={active ? true : 'auto'}</code>을 대신 사용합니다. <code>'auto'</code> 값은 사용자가 의도적으로 표시하기 전에 공유 된 앱 쉘을 유지하면서 <code>true</code>는 탐색 전에 URL 별 콘텐츠를 캐시 한 후 해결합니다. <code>false</code>를 사용해서 앱 쉘을 사용하지 않도록 합니다.</p>
<p><a href="#/docs/app/api-reference/functions/navigation">navigation()</a>로 경로가 적어지면 <code>'navigation'</code>를 <code>true</code>의 위치에 사용하여 사용자가 의도 한 콘텐츠를로드합니다. 이 콘텐츠는 쿠키와 같은 요청 데이터를 읽을 때, 이 prefetches의 각 서버는 사용자와 하나의 링크에 대한 렌더링입니다.</p>
<h3 id="extending-or-ejecting-link">확장 또는 방출 링크</h3>
<p><code>&lt;Link&gt;</code> 컴포넌트를 확장하여 사용자 정의 Prefetching 전략을 만들 수 있습니다. 예를 들어, 사용자의 커서의 방향을 예측하여 <a href="https://foresightjs.com/docs/integrations/nextjs">ForesightJS</a> 라이브러리를 사용하여.</p>
<p>또는 <a href="#/docs/app/api-reference/functions/use-router">useRouter</a>을 사용하여 기본 <code>&lt;Link&gt;</code> 동작의 일부를 재구성 할 수 있습니다. 그러나 미리 표를 유지하고 캐시 유효성을 유지하도록이 선택해야 합니다.</p>
<pre data-lang="tsx"><code>'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

function ManualPrefetchLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const router = useRouter()

  useEffect(() =&gt; {
    let cancelled = false
    const poll = () =&gt; {
      if (!cancelled) router.prefetch(href, { onInvalidate: poll })
    }
    poll()
    return () =&gt; {
      cancelled = true
    }
  }, [href, router])

  return (
    &lt;a
      href={href}
      onClick={(event) =&gt; {
        event.preventDefault()
        router.push(href)
      }}
    &gt;
      {children}
    &lt;/a&gt;
  )
}</code></pre>
<p>Next.js는 캐시 된 데이터가 stale이 의심 할 때 <a href="#/docs/app/api-reference/functions/use-router#userouter">onInvalidate</a>를 호출하므로 미리 표를 새로 고침 할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>a</code> 태그 트리거 <code>a</code> 전체 페이지 탐색. <code>onClick</code>를 사용하여 그것을 방지하고 <code>router.push</code>를 호출하여 클라이언트를 탐색합니다.</p>
</blockquote>
<h3 id="disabled-prefetch">Disabled prefetch</h3>
<p>자원 소비에 대한 더 미세 곡물 제어를위한 특정 경로에 대한 완전히 분산 할 수 있습니다.</p>
<pre data-lang="tsx"><code>'use client'

import Link, { LinkProps } from 'next/link'

function NoPrefetchLink({
  prefetch,
  ...rest
}: LinkProps &amp; { children: React.ReactNode }) {
  return &lt;Link {...rest} prefetch={false} /&gt;
}</code></pre>
<p>예를 들어, 여전히 <code>&lt;Link&gt;</code>의 일관된 사용이 필요하지만, 발터의 링크는 볼포트에 들어가면 미리 볼 필요가 없습니다.</p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="triggering-unwanted-side-effects-during-prefetching">Prefetching 도중 원치 않는 부작용</h3>
<p>레이아웃이나 페이지가 순수하지 않은 경우 부작용이 있습니다 (예 : 추적 분석), Next.js는 경로가 prefetched 때 실행할 수 있습니다. 사용자가 페이지를 방문 할 때. <a href="https://react.dev/learn/keeping-components-pure#purity-components-as-formulas">↗ pure</a></p>
<p>이를 피하기 위해 <code>useEffect</code> 후크 또는 클라이언트 컴포넌트에서 트리거 된 서버 동작에 부작용을 이동합니다.</p>
<p><strong>Before</strong>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { trackPageView } from '@/lib/analytics'

export default function Layout({ children }: { children: React.ReactNode }) {
  // This runs during prefetch
  trackPageView()

  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import { trackPageView } from '@/lib/analytics'

export default function Layout({ children }) {
  // This runs during prefetch
  trackPageView()

  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>After</strong>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/analytics-tracker.tsx"'><code>'use client'

import { useEffect } from 'react'
import { trackPageView } from '@/lib/analytics'

export function AnalyticsTracker() {
  useEffect(() =&gt; {
    trackPageView()
  }, [])

  return null
}</code></pre>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { AnalyticsTracker } from '@/app/ui/analytics-tracker'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;div&gt;
      &lt;AnalyticsTracker /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/analytics-tracker.js"'><code>'use client'

import { useEffect } from 'react'
import { trackPageView } from '@/lib/analytics'

export function AnalyticsTracker() {
  useEffect(() =&gt; {
    trackPageView()
  }, [])

  return null
}</code></pre>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import { AnalyticsTracker } from '@/app/ui/analytics-tracker'

export default function Layout({ children }) {
  return (
    &lt;div&gt;
      &lt;AnalyticsTracker /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="preventing-prefetches-of-route-handlers">Route Handlers의 prefetches 방지</h3>
<p><code>&lt;Link&gt;</code>은 <code>href</code>를 페이지로 취급합니다. <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에 포인트가 있다면 URL을 미리 표시하고 핸들러를 실행할 수 있습니다. 핸들러를 위한 부작용, <code>GET</code> 핸들러와 같은 사용자를 로그, 이 트리거는 부작용 초기.</p>
<p>를 사용하여 일반 <code>&lt;a&gt;</code> 요소는 Route Handlers, 파일 다운로드 및 페이지가 아닌 다른 URL에 연결하고 로그 아웃과 같은 작업에 대한 <code>POST</code> 요청을 사용합니다. 를 참조 루트 Handlers 및 다운로드. <a href="#/docs/app/api-reference/components/link#linking-to-route-handlers-and-downloads">↗ Route Handlers 및 다운로드 링크</a></p>
<h3 id="preventing-too-many-prefetches">너무 많은 prefetches를 방지하는</h3>
<p>Next.js는 <code>&lt;Link&gt;</code> 컴포넌트을 사용할 때 viewport에 자동으로 prefetches 링크입니다.</p>
<p>링크의 큰 목록 렌더링 할 때 불필요한 리소스 사용을 방지하기 위해이를 방지 할 수 있습니다 (예 : 무한 스크롤 테이블).</p>
<p><code>&lt;Link&gt;</code> 컴포넌트의 <code>prefetch</code> prop을 <code>false</code>로 설정하여 미리 떼어낼 수 있습니다.</p>
<pre data-lang='tsx title="app/ui/no-prefetch-link.tsx"'><code>&lt;Link prefetch={false} href={\`/blog/\${post.id}\`}&gt;
  {post.title}
&lt;/Link&gt;</code></pre>
<p>그러나, 이것은 정적 경로는 클릭에 흠뻑 빠질 것, 동적 경로는 navigating 전에 렌더링 할 서버를 기다릴 것이다.</p>
<p>자원을 완전히 제거하지 않고 사용량을 줄이기 위해, 당신은 링크 위에 사용자를 횡단까지 미리 핑 할 수 있습니다. 이 대상은 사용자가 방문 할 가능성이 링크 만.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/hover-prefetch-link.tsx"'><code>'use client'

import Link from 'next/link'
import { useState } from 'react'

export function HoverPrefetchLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const [active, setActive] = useState(false)

  return (
    &lt;Link
      href={href}
      prefetch={active ? null : false}
      onMouseEnter={() =&gt; setActive(true)}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/hover-prefetch-link.js"'><code>'use client'

import Link from 'next/link'
import { useState } from 'react'

export function HoverPrefetchLink({ href, children }) {
  const [active, setActive] = useState(false)

  return (
    &lt;Link
      href={href}
      prefetch={active ? null : false}
      onMouseEnter={() =&gt; setActive(true)}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
`,
  en: `<p>Prefetching makes navigating between routes feel instant. By default, Next.js prefetches routes based on the links in your application code.</p>
<p>This guide explains how prefetching works, what Next.js prefetches for you, and how to control it:</p>
<ul>
<li><a href="#/docs/app/guides/prefetching#how-does-prefetching-work">How does prefetching work?</a></li>
<li><a href="#/docs/app/guides/prefetching#what-nextjs-prefetches-automatically">What Next.js prefetches automatically</a></li>
<li><a href="#/docs/app/guides/prefetching#controlling-prefetching">Controlling prefetching</a></li>
<li><a href="#/docs/app/guides/prefetching#troubleshooting">Troubleshooting</a></li>
</ul>
<blockquote>
<p><strong>Using Partial Prefetching?</strong> With <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching</code></a> enabled, <code>&lt;Link&gt;</code> defaults to prefetching a per-route <a href="#/docs/app/glossary#app-shell">App Shell</a> rather than the full page. See <a href="#/docs/app/guides/prefetching#partial-prefetching">Partial Prefetching</a> below and <a href="#/docs/app/guides/adopting-partial-prefetching">Adopting Partial Prefetching</a> for the adoption path.</p>
</blockquote>
<h2 id="how-does-prefetching-work">How does prefetching work?</h2>
<p>When navigating between routes, the browser requests assets for the page like HTML and JavaScript files. Prefetching is the process of fetching these resources <em>ahead</em> of time, before you navigate to a new route.</p>
<p>Next.js automatically splits your application into smaller JavaScript chunks based on routes. Instead of loading all the code upfront like traditional SPAs, only the code needed for the current route is loaded. This reduces the initial load time while other parts of the app are loaded in the background. By the time you click the link, the resources for the new route have already been loaded into the browser cache.</p>
<p>When navigating to the new page, there's no full page reload or browser loading spinner. Instead, Next.js performs a <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">client-side transition</a>, making the page navigation feel instant.</p>
<h2 id="what-nextjs-prefetches-automatically">What Next.js prefetches automatically</h2>
<p>Next.js prefetches automatically in production. As each <code>&lt;Link&gt;</code> enters the viewport, Next.js prefetches the route behind it and schedules the work so a page full of links doesn't flood the network. How much of each route it prefetches depends on whether the route is static or dynamic, and changes when <a href="#/docs/app/guides/prefetching#partial-prefetching">Partial Prefetching</a> is enabled.</p>
<h3 id="prefetching-static-vs-dynamic-routes">Prefetching static vs. dynamic routes</h3>
<p>Without Cache Components, a static route is prefetched in full, while a dynamic route is skipped unless it has a <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code></a> boundary.</p>
<table>
<thead>
<tr>
<th></th>
<th><strong>Static page</strong></th>
<th><strong>Dynamic page</strong></th>
</tr>
</thead>
<tbody><tr>
<td><strong>Prefetched</strong></td>
<td>Yes, full route</td>
<td>No, unless <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code></a></td>
</tr>
<tr>
<td><a href="#/docs/app/glossary#client-cache"><strong>Client Cache TTL</strong></a></td>
<td>5 min (default)</td>
<td>Off, unless <a href="#/docs/app/api-reference/config/next-config-js/staleTimes">enabled</a></td>
</tr>
<tr>
<td><strong>Server roundtrip on click</strong></td>
<td>No</td>
<td>Yes, streamed after <a href="#/docs/app/getting-started/caching">shell</a></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>During the initial navigation, the browser fetches the HTML, JavaScript, and React Server Components (RSC) Payload. For subsequent navigations, the browser will fetch the RSC Payload for Server Components and JS bundle for Client Components.</p>
</blockquote>
<h3 id="automatic-prefetch">Automatic prefetch</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/nav-link.tsx"'><code>import Link from 'next/link'

export default function NavLink() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/nav-link.js"'><code>import Link from 'next/link'

export default function NavLink() {
  return &lt;Link href="/about"&gt;About&lt;/Link&gt;
}</code></pre>
<table>
<thead>
<tr>
<th><strong>Context</strong></th>
<th><strong>Prefetched payload</strong></th>
<th><strong>Client Cache TTL</strong></th>
</tr>
</thead>
<tbody><tr>
<td>No <code>loading.js</code></td>
<td>Entire page</td>
<td>5 min (<a href="#/docs/app/api-reference/config/next-config-js/staleTimes"><code>staleTimes.static</code></a>)</td>
</tr>
<tr>
<td>With <code>loading.js</code></td>
<td>Layout to first loading boundary</td>
<td>Off by default (<a href="#/docs/app/api-reference/config/next-config-js/staleTimes"><code>staleTimes.dynamic</code></a>)</td>
</tr>
</tbody></table>
<p>Automatic prefetching runs only in production. Disable with <code>prefetch={false}</code> or use the wrapper in <a href="#/docs/app/guides/prefetching#disabled-prefetch">Disabled Prefetch</a>.</p>
<h3 id="prefetch-scheduling">Prefetch scheduling</h3>
<p>Next.js maintains a small task queue, which prefetches in the following order:</p>
<ol>
<li>Links in the viewport</li>
<li>Links showing user intent (hover or touch)</li>
<li>Newer links replace older ones</li>
<li>Links scrolled off-screen are discarded</li>
</ol>
<p>The scheduler prioritizes likely navigations while minimizing unused downloads.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>With the <strong>experimental</strong> <a href="#/docs/app/guides/offline-support"><code>useOffline</code></a> config enabled, pending prefetches resume through this queue when the app recovers from a connectivity drop.</p>
</blockquote>
<h3 id="client-cache">Client cache</h3>
<p>Next.js stores prefetched React Server Component payloads in memory, keyed by route segments. When navigating between sibling routes (e.g. <code>/dashboard/settings</code> → <code>/dashboard/analytics</code>), Next.js reuses the parent layout and only fetches the updated leaf page.</p>
<h3 id="partial-prefetching">Partial Prefetching</h3>
<p>With <a href="#/docs/app/glossary#partial-prefetching">Partial Prefetching</a> enabled via the <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching"><code>partialPrefetching</code></a> config (which requires <a href="#/docs/app/getting-started/caching">Cache Components</a>), prefetching switches from the all-or-nothing model above to a per-route <a href="#/docs/app/glossary#app-shell">App Shell</a>:</p>
<ul>
<li><strong>One shell per route, shared across links.</strong> <code>&lt;Link&gt;</code> prefetches the route's App Shell, which holds its static and session output. Any number of links to the same route reuse that one shell, fetched once as the first link enters the viewport, so a page with many links makes fewer prefetch requests than prefetching each route in full.</li>
<li><strong>The rest streams in.</strong> Uncached data streams in after navigation, behind the shell's <code>&lt;Suspense&gt;</code> boundaries. A link can also resolve its URL data (<code>searchParams</code>, <code>params</code>) at prefetch time with <a href="#/docs/app/guides/optimizing-prefetching"><code>prefetch={true}</code></a>.</li>
<li><strong>Immediate invalidations clear prefetches.</strong> Data invalidations from Server Actions (<code>updateTag</code>, <code>revalidatePath</code>, or immediate-expiry <code>revalidateTag</code>) clear prefetched routes. See <a href="#/docs/app/api-reference/functions/cacheLife#client-cache-behavior">client cache behavior</a> for the differences between revalidation APIs.</li>
</ul>
<p>See <a href="#/docs/app/guides/adopting-partial-prefetching">Adopting Partial Prefetching</a> for the behavior change and the recommended adoption path. See <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a> to resolve cached URL-specific content before navigation with <code>prefetch={true}</code>.</p>
<h2 id="controlling-prefetching">Controlling prefetching</h2>
<p>Next.js prefetches with defaults you can tune per link when they don't fit your resource budget or navigation patterns.</p>
<h3 id="manual-prefetch">Manual prefetch</h3>
<p>To prefetch manually, import the <code>useRouter</code> hook from <code>next/navigation</code>, then call <code>router.prefetch()</code> to warm routes outside the viewport or in response to analytics, hover, or scroll.</p>
<p>With <a href="#/docs/app/guides/prefetching#partial-prefetching">Partial Prefetching</a>, <code>router.prefetch(href)</code> requests the same App Shell as a default <code>&lt;Link&gt;</code>. Pass <code>{ kind: 'full' }</code> to also request the per-link stage, matching <code>&lt;Link prefetch={true}&gt;</code>. The per-link stage can include cacheable content below <a href="#/docs/app/api-reference/functions/prefetch"><code>await prefetch()</code></a>. Pass <code>{ kind: 'navigation' }</code> to also request content below <a href="#/docs/app/api-reference/functions/navigation"><code>await navigation()</code></a>, matching <a href="#/docs/app/api-reference/components/link#prefetch"><code>&lt;Link prefetch="navigation"&gt;</code></a>.</p>
<pre data-lang="tsx"><code>'use client'

import { useRouter } from 'next/navigation'
import { CustomLink } from '@components/link'

export function PricingCard() {
  const router = useRouter()

  return (
    &lt;div onMouseEnter={() =&gt; router.prefetch('/pricing', { kind: 'full' })}&gt;
      {/* other UI elements */}
      &lt;CustomLink href="/pricing"&gt;View Pricing&lt;/CustomLink&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>To prefetch a URL when a component loads, see <a href="#/docs/app/guides/prefetching#extending-or-ejecting-link">Extending or ejecting link</a>.</p>
<h3 id="hover-triggered-prefetch">Hover-triggered prefetch</h3>
<blockquote>
<p><strong>Proceed with caution:</strong></p>
<p>Extending <code>Link</code> opts you into maintaining prefetching, cache invalidation, and accessibility concerns. Do this only when the defaults are insufficient.</p>
</blockquote>
<p>By default, <code>&lt;Link&gt;</code> prefetches when it enters the viewport. To prefetch only the links a user is likely to visit, defer prefetching until they hover over a link:</p>
<pre data-lang="tsx"><code>'use client'

import Link from 'next/link'
import { useState } from 'react'

export function HoverPrefetchLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const [active, setActive] = useState(false)

  return (
    &lt;Link
      href={href}
      prefetch={active ? null : false}
      onMouseEnter={() =&gt; setActive(true)}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<p><code>prefetch={null}</code> restores default prefetching once the user shows intent.</p>
<p>With <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>, use <code>prefetch={active ? true : 'auto'}</code> instead. The <code>'auto'</code> value keeps the shared App Shell prefetched before the user shows intent, while <code>true</code> resolves cached URL-specific content before navigation after they do. Using <code>false</code> before intent disables the App Shell prefetch.</p>
<p>If the route defers content with <a href="#/docs/app/api-reference/functions/navigation"><code>navigation()</code></a>, use <code>'navigation'</code> in place of <code>true</code> to also load that content once the user shows intent. When that content reads request data, such as cookies, each of these prefetches is a server render for one user and one link.</p>
<h3 id="extending-or-ejecting-link">Extending or ejecting link</h3>
<p>You can extend the <code>&lt;Link&gt;</code> component to create your own custom prefetching strategy. For example, using the <a href="https://foresightjs.com/docs/integrations/nextjs">ForesightJS</a> library which prefetches links by predicting the direction of the user's cursor.</p>
<p>Alternatively, you can use <a href="#/docs/app/api-reference/functions/use-router"><code>useRouter</code></a> to recreate some of the native <code>&lt;Link&gt;</code> behavior. However, be aware this opts you into maintaining prefetching and cache invalidation.</p>
<pre data-lang="tsx"><code>'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

function ManualPrefetchLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const router = useRouter()

  useEffect(() =&gt; {
    let cancelled = false
    const poll = () =&gt; {
      if (!cancelled) router.prefetch(href, { onInvalidate: poll })
    }
    poll()
    return () =&gt; {
      cancelled = true
    }
  }, [href, router])

  return (
    &lt;a
      href={href}
      onClick={(event) =&gt; {
        event.preventDefault()
        router.push(href)
      }}
    &gt;
      {children}
    &lt;/a&gt;
  )
}</code></pre>
<p>Next.js invokes <a href="#/docs/app/api-reference/functions/use-router#userouter"><code>onInvalidate</code></a> when it suspects cached data is stale, so you can refresh the prefetch.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>An <code>a</code> tag triggers a full page navigation. Use <code>onClick</code> to prevent it, then call <code>router.push</code> to navigate on the client.</p>
</blockquote>
<h3 id="disabled-prefetch">Disabled prefetch</h3>
<p>You can fully disable prefetching for certain routes for more fine-grained control over resource consumption.</p>
<pre data-lang="tsx"><code>'use client'

import Link, { LinkProps } from 'next/link'

function NoPrefetchLink({
  prefetch,
  ...rest
}: LinkProps &amp; { children: React.ReactNode }) {
  return &lt;Link {...rest} prefetch={false} /&gt;
}</code></pre>
<p>For example, you may still want to have consistent usage of <code>&lt;Link&gt;</code> in your application, but links in your footer might not need to be prefetched when entering the viewport.</p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="triggering-unwanted-side-effects-during-prefetching">Triggering unwanted side-effects during prefetching</h3>
<p>If your layouts or pages are not <a href="https://react.dev/learn/keeping-components-pure#purity-components-as-formulas">pure</a> and have side-effects (e.g. tracking analytics), Next.js might run them when the route is prefetched, not when the user visits the page.</p>
<p>To avoid this, move side-effects to a <code>useEffect</code> hook or a Server Action triggered from a Client Component.</p>
<p><strong>Before</strong>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { trackPageView } from '@/lib/analytics'

export default function Layout({ children }: { children: React.ReactNode }) {
  // This runs during prefetch
  trackPageView()

  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import { trackPageView } from '@/lib/analytics'

export default function Layout({ children }) {
  // This runs during prefetch
  trackPageView()

  return &lt;div&gt;{children}&lt;/div&gt;
}</code></pre>
<p><strong>After</strong>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/analytics-tracker.tsx"'><code>'use client'

import { useEffect } from 'react'
import { trackPageView } from '@/lib/analytics'

export function AnalyticsTracker() {
  useEffect(() =&gt; {
    trackPageView()
  }, [])

  return null
}</code></pre>
<pre data-lang='tsx title="app/dashboard/layout.tsx"'><code>import { AnalyticsTracker } from '@/app/ui/analytics-tracker'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;div&gt;
      &lt;AnalyticsTracker /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/analytics-tracker.js"'><code>'use client'

import { useEffect } from 'react'
import { trackPageView } from '@/lib/analytics'

export function AnalyticsTracker() {
  useEffect(() =&gt; {
    trackPageView()
  }, [])

  return null
}</code></pre>
<pre data-lang='jsx title="app/dashboard/layout.js"'><code>import { AnalyticsTracker } from '@/app/ui/analytics-tracker'

export default function Layout({ children }) {
  return (
    &lt;div&gt;
      &lt;AnalyticsTracker /&gt;
      {children}
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="preventing-prefetches-of-route-handlers">Preventing prefetches of Route Handlers</h3>
<p><code>&lt;Link&gt;</code> treats its <code>href</code> as a page. If it points to a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>, prefetching requests that URL and runs the handler, even if the user never clicks the link. For handlers with side-effects, such as a <code>GET</code> handler that logs the user out, this triggers the side-effect early.</p>
<p>Use a plain <code>&lt;a&gt;</code> element to link to Route Handlers, file downloads, and other URLs that aren't pages, and use <code>POST</code> requests for actions like logging out. See <a href="#/docs/app/api-reference/components/link#linking-to-route-handlers-and-downloads">Linking to Route Handlers and downloads</a>.</p>
<h3 id="preventing-too-many-prefetches">Preventing too many prefetches</h3>
<p>Next.js automatically prefetches links in the viewport when using the <code>&lt;Link&gt;</code> component.</p>
<p>You might want to prevent this to avoid unnecessary resource usage, such as when rendering a large list of links (e.g. an infinite scroll table).</p>
<p>You can disable prefetching by setting the <code>prefetch</code> prop of the <code>&lt;Link&gt;</code> component to <code>false</code>.</p>
<pre data-lang='tsx title="app/ui/no-prefetch-link.tsx"'><code>&lt;Link prefetch={false} href={\`/blog/\${post.id}\`}&gt;
  {post.title}
&lt;/Link&gt;</code></pre>
<p>However, this means static routes will only be fetched on click, and dynamic routes will wait for the server to render before navigating.</p>
<p>To reduce resource usage without disabling prefetch entirely, you can defer prefetching until the user hovers over a link. This targets only links the user is likely to visit.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/hover-prefetch-link.tsx"'><code>'use client'

import Link from 'next/link'
import { useState } from 'react'

export function HoverPrefetchLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const [active, setActive] = useState(false)

  return (
    &lt;Link
      href={href}
      prefetch={active ? null : false}
      onMouseEnter={() =&gt; setActive(true)}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/hover-prefetch-link.js"'><code>'use client'

import Link from 'next/link'
import { useState } from 'react'

export function HoverPrefetchLink({ href, children }) {
  const [active, setActive] = useState(false)

  return (
    &lt;Link
      href={href}
      prefetch={active ? null : false}
      onMouseEnter={() =&gt; setActive(true)}
    &gt;
      {children}
    &lt;/Link&gt;
  )
}</code></pre>
`
})

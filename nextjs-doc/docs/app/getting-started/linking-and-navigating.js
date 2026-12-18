registerDocument("/docs/app/getting-started/linking-and-navigating", {
  ko: `<p>Next.js에서, 경로는 기본적으로 서버에서 렌더링됩니다. 이 자주 클라이언트는 새로운 경로가 표시되기 전에 서버 응답을 기다릴 수 있습니다. Next.js는 내장된 프리피칭, 스트리밍 및 클라이언트 측 전환으로 탐색이 빠르고 반응합니다. <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">↗ prefetching</a> <a href="#/docs/app/getting-started/linking-and-navigating#streaming">↗ streaming</a> <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ client-side transitions</a></p>
<p>이 가이드는 Next.js에서 탐색 작업하는 방법을 설명하고 동적 경로와 느린 네트워크에 최적화 할 수 있는 방법. <a href="#/docs/app/getting-started/linking-and-navigating#dynamic-routes-without-loadingtsx">↗ dynamic routes</a> <a href="#/docs/app/getting-started/linking-and-navigating#slow-networks">↗ slow networks</a></p>
<h2 id="how-navigation-works">탐색 작업</h2>
<p>다음에 어떻게 탐색이 작동했는지 이해하려면 다음 개념과 익숙해지기 위해:</p>
<ul>
<li><a href="#/docs/app/getting-started/linking-and-navigating#server-rendering">Server Rendering</a></li>
<li><a href="#/docs/app/getting-started/linking-and-navigating#prefetching">프리페치</a></li>
<li><a href="#/docs/app/getting-started/linking-and-navigating#streaming">스트리밍</a></li>
<li><a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">Client-side transitions</a></li>
</ul>
<h3 id="server-rendering">Server Rendering</h3>
<p>Next.js에서 레이아웃 및 페이지는 <a href="https://react.dev/reference/rsc/server-components">React Server 컴포넌트</a>입니다. 초기 및 이후 탐색에서 <a href="#/docs/app/getting-started/server-and-client-components#how-do-server-and-client-components-work-in-nextjs">Server Component Payload</a>는 클라이언트로 전송되기 전에 서버에서 생성됩니다. <a href="#/docs/app/getting-started/layouts-and-pages">↗ 레이아웃과 페이지</a></p>
<p>두 가지 유형의 서버 렌더링이있을 때에 따라:</p>
<ul>
<li>Prerendering은 빌드 시간 또는 재발효 기간 동안 발생하며 결과가 캐시됩니다. <a href="#/docs/app/getting-started/revalidating">↗ revalidation</a></li>
<li>Dynamic Rendering은 클라이언트 요청에 응답하여 요청 시간에 발생합니다.</li>
</ul>
<p>서버 렌더링의 거래는 클라이언트가 새로운 경로가 표시되기 전에 응답하기 위해 서버를 기다릴 수 있다는 것입니다. Next.js는 사용자가 방문하고 클라이언트 측 전환을 수행 할 가능성이있는 경로로 이 지연을 해결합니다. <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">↗ prefetching</a> <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ client-side transitions</a></p>
<blockquote>
<p>알아 두기</p>
<p>HTML은 초기 방문에 대해 생성됩니다.</p>
</blockquote>
<h3 id="prefetching">프리페치</h3>
<p>Prefetching은 사용자가 그것을 탐색하기 전에 배경에 경로를로드하는 과정입니다. 이 애플리케이션의 경로 사이의 탐색은 즉시 느낌, 링크를 클릭 한 시간, 다음 경로 렌더링 데이터는 이미 사용할 수 클라이언트 측.</p>
<p>Next.js는 사용자의 뷰포트를 입력할 때 <code>&lt;Link&gt;</code> 컴포넌트와 연결된 자동적으로 prefetches 경로입니다. <a href="#/docs/app/api-reference/components/link">↗ &lt;Link&gt; component</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import Link from 'next/link'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;nav&gt;
          {/* Prefetched when the link is hovered or enters the viewport */}
          &lt;Link href="/blog"&gt;Blog&lt;/Link&gt;
          {/* No prefetching */}
          &lt;a href="/contact"&gt;Contact&lt;/a&gt;
        &lt;/nav&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import Link from 'next/link'

export default function Layout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;nav&gt;
          {/* Prefetched when the link is hovered or enters the viewport */}
          &lt;Link href="/blog"&gt;Blog&lt;/Link&gt;
          {/* No prefetching */}
          &lt;a href="/contact"&gt;Contact&lt;/a&gt;
        &lt;/nav&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>경로의 얼마나 prefetched는 정적이든 동적지 여부에 따라 달라집니다.</p>
<ul>
<li>정적 루트: 전체 경로는 prefetched.</li>
<li>동적인 경로: prefetching는 건너뛰고, 또는 경로은 부분적으로 prefetched 경우에 로드.tsx가 현재 있습니다. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.tsx</a></li>
</ul>
<p>동적인 경로를 건너 뛰거나 부분적으로 움직여서 Next.js는 사용자가 방문하지 못할 수 있는 경로를 위한 서버에 불필요한 작업을 피합니다. 그러나, 탐색 전에 서버 응답을 기다리는 사용자가 앱이 응답하지 않는 노출을 줄 수 있습니다.</p>
<p><img alt="Server Rendering without Streaming" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/server-rendering-without-streaming.png"/></p>
<blockquote>
<p>알아 두기</p>
<p>전체 행동에 대한 Prefetching 가이드를 참조, 링크 당 사전 표를 제어하는 방법을 포함하여, 당신은 <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>을 채택 할 때 변경하는 방법. 링크의 prefetch에 URL 의존 콘텐츠를 포함하려면, prefetching 최적화를 참조하십시오. <a href="#/docs/app/guides/prefetching">↗ Prefetching guide</a> <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></p>
</blockquote>
<p>역동적인 경로에 대한 탐색 경험을 향상시키기 위해, 스트리밍을 사용할 수 있습니다. <a href="#/docs/app/getting-started/linking-and-navigating#streaming">↗ streaming</a></p>
<h3 id="streaming">스트리밍</h3>
<p>스트리밍은 서버가 전체 경로가 렌더링되기 때문에 클라이언트에 동적 경로의 부분을 보낼 수 있습니다. 이 수단은 사용자가 페이지의 부분이 여전히 로딩되는 경우에도 더 빨리 무언가를 볼 수 있습니다. 딥 다이빙을 위한 스트리밍 가이드를 Next.js에서 스트리밍하는 방법 <a href="#/docs/app/guides/streaming">↗ Streaming guide</a></p>
<p>역동적 인 경로에 대해 부분적으로 미리 볼 수 있습니다. 즉, 공유 레이아웃 및 로딩 스켈레톤은 시간 앞서 요청할 수 있습니다.</p>
<p><img alt="How Server Rendering with Streaming Works" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/server-rendering-with-streaming.png"/></p>
<p>스트리밍을 사용하려면, <code>loading.tsx</code>을 루트 폴더에 생성합니다:</p>
<p><img alt="loading.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/loading.tsx"'><code>export default function Loading() {
  // Add fallback UI that will be shown while the route is loading.
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/loading.js"'><code>export default function Loading() {
  // Add fallback UI that will be shown while the route is loading.
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<p>다음 장면 뒤에, Next.js는 <code>&lt;Suspense&gt;</code> 경계에 <code>page.tsx</code> 내용을 자동으로 감싸게 됩니다. 사전 덮음 fallback UI는 경로가 로딩되고, 실제 콘텐츠에 한 번 교환됩니다.</p>
<blockquote>
<p>알아 두기</p>
<p><a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>을 사용하여 배열 된 컴포넌트에 대한 로딩 UI를 만들 수 있습니다.</p>
</blockquote>
<p><code>loading.tsx</code>의 이점:</p>
<ul>
<li>사용자를 위한 즉각적인 탐색 및 시각 피드백.</li>
<li>공유 레이아웃은 대화 형 및 탐색이 중단 될 수 있습니다.</li>
<li>향상된 핵심 웹 비틀림 : <a href="https://web.dev/articles/ttfb">TTFB</a>, <a href="https://web.dev/articles/fcp">FCP</a> 및 <a href="https://web.dev/articles/tti">TTI</a>.</li>
</ul>
<p>더 많은 탐색 경험을 향상하려면 Next.js는 <code>&lt;Link&gt;</code> 컴포넌트와 클라이언트 측 전환을 수행합니다. <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ client-side transition</a></p>
<h3 id="client-side-transitions">Client-side transitions</h3>
<p>서버 렌더링 페이지에 대한 전통적으로, 탐색은 전체 페이지로드를 트리거합니다. 이 명확 상태, 스크롤 위치 재설정, 상호 작용을 차단합니다.</p>
<p>Next.js는 <code>&lt;Link&gt;</code> 컴포넌트를 사용하여 클라이언트 측 전환으로 이것을 피합니다. 페이지 재로드 대신 동적으로 콘텐츠를 업데이트합니다.</p>
<ul>
<li>공유 레이아웃 및 UI를 유지.</li>
<li>현재 페이지를 미리 읽은 로드 상태 또는 새로운 페이지로 대체 할 수 있습니다.</li>
</ul>
<p>클라이언트 측 전환은 서버 렌더링 앱이 클라이언트 렌더링 앱처럼 느껴집니다. 그리고 미리 핑 및 스트리밍과 페어링 할 때, 동적 경로에도 빠른 전환을 가능하게합니다. <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">↗ prefetching</a> <a href="#/docs/app/getting-started/linking-and-navigating#streaming">↗ streaming</a></p>
<p>Next.js는 클라이언트 측 전환 중에 페이지 상단으로 스크롤을 처리합니다. 탐색 후 끈적한 또는 고정 헤더 뒤에 콘텐츠 스크롤하면 CSS <a href="#/docs/app/api-reference/components/link#scroll-offset-with-sticky-headers">scroll-padding-top</a>로이 수정할 수 있습니다. <a href="#/docs/app/api-reference/components/link#scroll">↗ scrolling to the top of the page</a></p>
<h2 id="what-can-make-transitions-slow">전환이 느리게 될 수 있습니까?</h2>
<p>이 Next.js 최적화는 빠른 탐색과 반응을 만듭니다. 그러나 특정 조건 하에서 전환은 여전히 느리게 느낄 수 있습니다. 여기에는 일반적인 원인과 사용자 경험을 개선하는 방법 :</p>
<h3 id="dynamic-routes-without-loadingtsx"><code>loading.tsx</code>없이 동적 경로</h3>
<p>동적 경로로 탐색 할 때 클라이언트는 결과를 보여주기 전에 서버 응답을 기다릴 필요가있다. 이 애플리케이션은 응답하지 않는 노출을 줄 수 있습니다.</p>
<p><code>loading.tsx</code>을 동적 경로로 추가하여 부분적으로 미리 덮어 놓고 즉시 탐색을 트리거하고, 경로 렌더링을 통해 로딩 UI를 표시합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/loading.tsx"'><code>export default function Loading() {
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/loading.js"'><code>export default function Loading() {
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>개발 모드에서는, 경로를 정적 또는 동적인지 식별하기 위해 Next.js Devtools를 사용할 수 있습니다. 자세한 내용은 <a href="#/docs/app/api-reference/config/next-config-js/devIndicators">devIndicators</a> 참조.</p>
</blockquote>
<h3 id="dynamic-segments-without-generatestaticparams"><code>generateStaticParams</code>없이 동적 세그먼트</h3>
<p>동적 세그먼트가 우선적으로 될 수 있다면, <a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>이 누락 된 때문에, 경로는 요청 시간에 동적 렌더링으로 떨어지게됩니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic segment</a></p>
<p>경로가 <code>generateStaticParams</code>을 추가하여 빌드 시간에 statically 생성됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}

export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}

export default async function Page({ params }) {
  const { slug } = await params
  // ...
}</code></pre>
<h3 id="slow-networks">느린 네트워크</h3>
<p>느린 또는 불안정한 네트워크에서, prefetching은 사용자의 앞에 끝낼지도 모릅니다 연결. 이것은 정적 및 동적 경로에 영향을 줄 수 있습니다. 이 경우 <code>loading.js</code>의 fallback은 아직 미리 흠뻑 빠지지 않았기 때문에 즉시 나타나지 않을 수 있습니다.</p>
<p>감지 성능 향상을 위해 <code>useLinkStatus</code> 후크를 사용하여 즉각적인 피드백을 표시 할 수 있으며 전환이 진행 중입니다. <a href="#/docs/app/api-reference/functions/use-link-status">↗ useLinkStatus hook</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/loading-indicator.tsx"'><code>'use client'

import { useLinkStatus } from 'next/link'

export default function LoadingIndicator() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/loading-indicator.js"'><code>'use client'

import { useLinkStatus } from 'next/link'

export default function LoadingIndicator() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}</code></pre>
<p>초기 애니메이션 지연 (예 : 100ms)을 추가하여 "debounce"힌트를 할 수 있으며 보이지 않는 (예 : <code>opacity: 0</code>). 이 경우 로딩 표시는 지정된 지연보다 더 길게 이동하면 표시됩니다. CSS 예제에 대한 <code>useLinkStatus</code> 참조를 참조하십시오. <a href="#/docs/app/api-reference/functions/use-link-status#gracefully-handling-fast-navigation">↗ useLinkStatus reference</a></p>
<blockquote>
<p>알아 두기</p>
<p>실험적인 <a href="#/docs/app/api-reference/config/next-config-js/useOffline">useOffline</a> 걸이는 연결 하락 도중 prefetched 경로 탐색할 수 있습니다. 따로따로 지원 가이드를 보십시오. <a href="#/docs/app/guides/offline-support">↗ offline support guide</a></p>
</blockquote>
<blockquote>
<p>알아 두기</p>
<p>진행 표시줄과 같은 다른 시각 피드백 패턴을 사용할 수 있습니다. 예제를 여기에서 볼 수 있습니다. <a href="https://github.com/vercel/react-transition-progress">↗ here</a></p>
</blockquote>
<h3 id="disabling-prefetching">사전 표를 해제</h3>
<p><code>&lt;Link&gt;</code> 컴포넌트에 대한 <code>prefetch</code> prop을 설정하여 미리 표를 설정하여 선택할 수 있습니다. 링크 (예 : 무한 스크롤 테이블)의 큰 목록 렌더링 할 때 리소스의 불필요한 사용 방지가 유용합니다.</p>
<pre data-lang="tsx"><code>&lt;Link prefetch={false} href="/blog"&gt;
  Blog
&lt;/Link&gt;</code></pre>
<p>그러나, prefetching 을 해제는 거래 오프와 함께 온다:</p>
<ul>
<li>정적 경로는 사용자가 링크를 클릭 할 때만 fetched됩니다.</li>
<li>동적 경로는 클라이언트가 그것을 탐색하기 전에 먼저 서버에 렌더링해야 합니다.</li>
</ul>
<p>자원 사용을 완전히 해제하지 않고 사전 표를 읽을 수 있도록, 당신은 호버에서만 미리 표를 할 수 있습니다. 이 제한은 사용자가 방문 할 가능성이 더 높다, 오히려 뷰 포트에 모든 링크보다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/hover-prefetch-link.tsx"'><code>'use client'

import Link from 'next/link'
import { useState } from 'react'

function HoverPrefetchLink({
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

function HoverPrefetchLink({ href, children }) {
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
<h3 id="hydration-not-completed">Hydration 완료되지 않음</h3>
<p><code>&lt;Link&gt;</code>은 클라이언트 컴포넌트이며, 사전 표를 할 수 있기 전에 하이드레이션해야 합니다. 처음 방문시 큰 JavaScript 번들은 하이드레이션 지연을 지연시킬 수 있으며 즉시 시작에서 미리 표를 방지 할 수 있습니다.</p>
<p>React는 Selective Hydration과 함께 이것을 mitigates하고, 이를 더 향상시킬 수 있습니다:</p>
<ul>
<li><a href="#/docs/app/guides/package-bundling#nextbundle-analyzer-for-webpack">@next/bundle-analyzer</a> 플러그인을 사용하여 큰 의존성을 제거하여 번들 크기를 식별하고 줄일 수 있습니다.</li>
<li>클라이언트에서 서버로 이동 논리를 가능. 가이드에 대한 Server 및 Client Components docs를 참조하십시오. <a href="#/docs/app/getting-started/server-and-client-components">↗ 서버 컴포넌트와 클라이언트 컴포넌트</a></li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="native-history-api">Native History API</h3>
<p>Next.js는 기본 <a href="https://developer.mozilla.org/en-US/docs/Web/API/History/pushState">window.history.pushState</a> 및 <a href="https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState">window.history.replaceState</a> 방법을 사용하여 페이지의 재로드없이 브라우저의 역사 스택을 업데이트 할 수 있습니다.</p>
<p>Next.js는 <code>pushState</code>과 <code>replaceState</code> 통화를 라우터에 통합하므로 <a href="#/docs/app/api-reference/functions/use-pathname">usePathname</a> 또는 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams</a> 업데이트로 URL 변경이 변경 될 때 컴포넌트를 렌더링합니다. 이벤트 핸들러가 단지 컴포넌트가 URL을 필요로 할 때, <code>usePathname</code> 또는 <code>useSearchParams</code>를 호출 대신 핸들러에서 <code>window.location</code>를 읽으십시오. 두 걸이는 <a href="#/docs/app/api-reference/functions/use-search-params#prerendering">prerendering</a>에 영향을 미칩니다.</p>
<blockquote>
<p>알아 두기</p>
<p><code>pushState</code> 및 <code>replaceState</code> 업데이트 <code>window.location</code> 동시, Next.js는 <a href="https://react.dev/reference/react/startTransition">React Transition</a>에서 <code>usePathname</code> 및 <code>useSearchParams</code>로 업데이트됩니다. 동일한 이벤트 핸들러의 로컬 상태 업데이트는이 후크가 새로운 URL을 반영하기 전에 화면에 나타납니다.</p>
</blockquote>
<h4 id="windowhistorypushstate"><code>window.history.pushState</code></h4>
<p>브라우저의 역사 스택에 새로운 항목을 추가하는 데 사용. 사용자는 이전 상태로 돌아갈 수 있습니다. 예를 들어, 제품의 목록을 정렬하려면:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/sort-products.tsx"'><code>'use client'

export default function SortProducts() {
  function updateSorting(sortOrder: string) {
    const params = new URLSearchParams(window.location.search)
    params.set('sort', sortOrder)
    window.history.pushState(null, '', \`?\${params.toString()}\`)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; updateSorting('asc')}&gt;Sort Ascending&lt;/button&gt;
      &lt;button onClick={() =&gt; updateSorting('desc')}&gt;Sort Descending&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/sort-products.js"'><code>'use client'

export default function SortProducts() {
  function updateSorting(sortOrder) {
    const params = new URLSearchParams(window.location.search)
    params.set('sort', sortOrder)
    window.history.pushState(null, '', \`?\${params.toString()}\`)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; updateSorting('asc')}&gt;Sort Ascending&lt;/button&gt;
      &lt;button onClick={() =&gt; updateSorting('desc')}&gt;Sort Descending&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<h4 id="windowhistoryreplacestate"><code>window.history.replaceState</code></h4>
<p>브라우저의 역사 스택에 현재 항목을 대체하는 데 사용. 사용자는 이전 상태로 돌아갈 수 없습니다. 예를 들어, 애플리케이션의 로컬을 전환하려면:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/locale-switcher.tsx"'><code>'use client'

export function LocaleSwitcher() {
  function switchLocale(locale: string) {
    // e.g. '/en/about' or '/fr/contact'
    const newPath = \`/\${locale}\${window.location.pathname}\`
    window.history.replaceState(null, '', newPath)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; switchLocale('en')}&gt;English&lt;/button&gt;
      &lt;button onClick={() =&gt; switchLocale('fr')}&gt;French&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/locale-switcher.js"'><code>'use client'

export function LocaleSwitcher() {
  function switchLocale(locale) {
    // e.g. '/en/about' or '/fr/contact'
    const newPath = \`/\${locale}\${window.location.pathname}\`
    window.history.replaceState(null, '', newPath)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; switchLocale('en')}&gt;English&lt;/button&gt;
      &lt;button onClick={() =&gt; switchLocale('fr')}&gt;French&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<ul>
<li>링크 컴포넌트: 내장된 \`next/link\` 컴포넌트와 빠른 클라이언트 측 내비게이션을 활성화합니다. <a href="#/docs/app/api-reference/components/link">↗ Link 컴포넌트</a></li>
<li>Load.js: load.js 파일에 대한 API 참조. <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading.js</a></li>
<li>최적화된 prefetching: URL 데이터를 다시 녹아, App Shell에서 세션 데이터를 포함하거나, 나중에 탐색 단계로 비싼 작업을 방어. <a href="#/docs/app/guides/optimizing-prefetching">↗ 프리페치 최적화</a></li>
<li><a href="#/docs/app/guides/prefetching">Prefetching</a>: Next.js에서 prefetching을 구성하는 방법을 알아보세요.</li>
</ul>
`,
  en: `<p>In Next.js, routes are rendered on the server by default. This often means the client has to wait for a server response before a new route can be shown. Next.js comes with built-in <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">prefetching</a>, <a href="#/docs/app/getting-started/linking-and-navigating#streaming">streaming</a>, and <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">client-side transitions</a> ensuring navigation stays fast and responsive.</p>
<p>This guide explains how navigation works in Next.js and how you can optimize it for <a href="#/docs/app/getting-started/linking-and-navigating#dynamic-routes-without-loadingtsx">dynamic routes</a> and <a href="#/docs/app/getting-started/linking-and-navigating#slow-networks">slow networks</a>.</p>
<h2 id="how-navigation-works">How navigation works</h2>
<p>To understand how navigation works in Next.js, it helps to be familiar with the following concepts:</p>
<ul>
<li><a href="#/docs/app/getting-started/linking-and-navigating#server-rendering">Server Rendering</a></li>
<li><a href="#/docs/app/getting-started/linking-and-navigating#prefetching">Prefetching</a></li>
<li><a href="#/docs/app/getting-started/linking-and-navigating#streaming">Streaming</a></li>
<li><a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">Client-side transitions</a></li>
</ul>
<h3 id="server-rendering">Server Rendering</h3>
<p>In Next.js, <a href="#/docs/app/getting-started/layouts-and-pages">Layouts and Pages</a> are <a href="https://react.dev/reference/rsc/server-components">React Server Components</a> by default. On initial and subsequent navigations, the <a href="#/docs/app/getting-started/server-and-client-components#how-do-server-and-client-components-work-in-nextjs">Server Component Payload</a> is generated on the server before being sent to the client.</p>
<p>There are two types of server rendering, based on <em>when</em> it happens:</p>
<ul>
<li><strong>Prerendering</strong> happens at build time or during <a href="#/docs/app/getting-started/revalidating">revalidation</a> and the result is cached.</li>
<li><strong>Dynamic Rendering</strong> happens at request time in response to a client request.</li>
</ul>
<p>The trade-off of server rendering is that the client must wait for the server to respond before the new route can be shown. Next.js addresses this delay by <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">prefetching</a> routes the user is likely to visit and performing <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">client-side transitions</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>HTML is also generated for the initial visit.</p>
</blockquote>
<h3 id="prefetching">Prefetching</h3>
<p>Prefetching is the process of loading a route in the background before the user navigates to it. This makes navigation between routes in your application feel instant, because by the time a user clicks on a link, the data to render the next route is already available client side.</p>
<p>Next.js automatically prefetches routes linked with the <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code> component</a> when they enter the user's viewport.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import Link from 'next/link'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;nav&gt;
          {/* Prefetched when the link is hovered or enters the viewport */}
          &lt;Link href="/blog"&gt;Blog&lt;/Link&gt;
          {/* No prefetching */}
          &lt;a href="/contact"&gt;Contact&lt;/a&gt;
        &lt;/nav&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.js"'><code>import Link from 'next/link'

export default function Layout({ children }) {
  return (
    &lt;html&gt;
      &lt;body&gt;
        &lt;nav&gt;
          {/* Prefetched when the link is hovered or enters the viewport */}
          &lt;Link href="/blog"&gt;Blog&lt;/Link&gt;
          {/* No prefetching */}
          &lt;a href="/contact"&gt;Contact&lt;/a&gt;
        &lt;/nav&gt;
        {children}
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p>How much of the route is prefetched depends on whether it's static or dynamic:</p>
<ul>
<li><strong>Static Route</strong>: the full route is prefetched.</li>
<li><strong>Dynamic Route</strong>: prefetching is skipped, or the route is partially prefetched if <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.tsx</code></a> is present.</li>
</ul>
<p>By skipping or partially prefetching dynamic routes, Next.js avoids unnecessary work on the server for routes the users may never visit. However, waiting for a server response before navigation can give the users the impression that the app is not responding.</p>
<p><img alt="Server Rendering without Streaming" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/server-rendering-without-streaming.png"/></p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>See the <a href="#/docs/app/guides/prefetching">Prefetching guide</a> for the full behavior, including how to control prefetching per link and how it changes when you adopt <a href="#/docs/app/guides/adopting-partial-prefetching">Partial Prefetching</a>. To include URL-dependent content in a link's prefetch, see <a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>.</p>
</blockquote>
<p>To improve the navigation experience to dynamic routes, you can use <a href="#/docs/app/getting-started/linking-and-navigating#streaming">streaming</a>.</p>
<h3 id="streaming">Streaming</h3>
<p>Streaming allows the server to send parts of a dynamic route to the client as soon as they're ready, rather than waiting for the entire route to be rendered. This means users see something sooner, even if parts of the page are still loading. See the <a href="#/docs/app/guides/streaming">Streaming guide</a> for a deep dive into how streaming works in Next.js.</p>
<p>For dynamic routes, it means they can be <strong>partially prefetched</strong>. That is, shared layouts and loading skeletons can be requested ahead of time.</p>
<p><img alt="How Server Rendering with Streaming Works" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/server-rendering-with-streaming.png"/></p>
<p>To use streaming, create a <code>loading.tsx</code> in your route folder:</p>
<p><img alt="loading.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/loading-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/loading.tsx"'><code>export default function Loading() {
  // Add fallback UI that will be shown while the route is loading.
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/loading.js"'><code>export default function Loading() {
  // Add fallback UI that will be shown while the route is loading.
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<p>Behind the scenes, Next.js will automatically wrap the <code>page.tsx</code> contents in a <code>&lt;Suspense&gt;</code> boundary. The prefetched fallback UI will be shown while the route is loading, and swapped for the actual content once ready.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can also use <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> to create loading UI for nested components.</p>
</blockquote>
<p>Benefits of <code>loading.tsx</code>:</p>
<ul>
<li>Immediate navigation and visual feedback for the user.</li>
<li>Shared layouts remain interactive and navigation is interruptible.</li>
<li>Improved Core Web Vitals: <a href="https://web.dev/articles/ttfb">TTFB</a>, <a href="https://web.dev/articles/fcp">FCP</a>, and <a href="https://web.dev/articles/tti">TTI</a>.</li>
</ul>
<p>To further improve the navigation experience, Next.js performs a <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">client-side transition</a> with the <code>&lt;Link&gt;</code> component.</p>
<h3 id="client-side-transitions">Client-side transitions</h3>
<p>Traditionally, navigation to a server-rendered page triggers a full page load. This clears state, resets scroll position, and blocks interactivity.</p>
<p>Next.js avoids this with client-side transitions using the <code>&lt;Link&gt;</code> component. Instead of reloading the page, it updates the content dynamically by:</p>
<ul>
<li>Keeping any shared layouts and UI.</li>
<li>Replacing the current page with the prefetched loading state or a new page if available.</li>
</ul>
<p>Client-side transitions make server-rendered apps <em>feel</em> like client-rendered apps. And when paired with <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">prefetching</a> and <a href="#/docs/app/getting-started/linking-and-navigating#streaming">streaming</a>, they enable fast transitions, even for dynamic routes.</p>
<p>Next.js also handles <a href="#/docs/app/api-reference/components/link#scroll">scrolling to the top of the page</a> during client-side transitions. If content scrolls behind a sticky or fixed header after navigation, you can fix this with CSS <a href="#/docs/app/api-reference/components/link#scroll-offset-with-sticky-headers"><code>scroll-padding-top</code></a>.</p>
<h2 id="what-can-make-transitions-slow">What can make transitions slow?</h2>
<p>These Next.js optimizations make navigation fast and responsive. However, under certain conditions, transitions can still <em>feel</em> slow. Here are some common causes and how to improve the user experience:</p>
<h3 id="dynamic-routes-without-loadingtsx">Dynamic routes without <code>loading.tsx</code></h3>
<p>When navigating to a dynamic route, the client must wait for the server response before showing the result. This can give the users the impression that the app is not responding.</p>
<p>We recommend adding <code>loading.tsx</code> to dynamic routes to enable partial prefetching, trigger immediate navigation, and display a loading UI while the route renders.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/loading.tsx"'><code>export default function Loading() {
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/loading.js"'><code>export default function Loading() {
  return &lt;LoadingSkeleton /&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>In development mode, you can use the Next.js Devtools to identify if the route is static or dynamic. See <a href="#/docs/app/api-reference/config/next-config-js/devIndicators"><code>devIndicators</code></a> for more information.</p>
</blockquote>
<h3 id="dynamic-segments-without-generatestaticparams">Dynamic segments without <code>generateStaticParams</code></h3>
<p>If a <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic segment</a> could be prerendered but isn't because it's missing <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a>, the route will fallback to dynamic rendering at request time.</p>
<p>Ensure the route is statically generated at build time by adding <code>generateStaticParams</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}

export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export async function generateStaticParams() {
  const posts = await fetch('https://.../posts').then((res) =&gt; res.json())

  return posts.map((post) =&gt; ({
    slug: post.slug,
  }))
}

export default async function Page({ params }) {
  const { slug } = await params
  // ...
}</code></pre>
<h3 id="slow-networks">Slow networks</h3>
<p>On slow or unstable networks, prefetching may not finish before the user clicks a link. This can affect both static and dynamic routes. In these cases, the <code>loading.js</code> fallback may not appear immediately because it hasn't been prefetched yet.</p>
<p>To improve perceived performance, you can use the <a href="#/docs/app/api-reference/functions/use-link-status"><code>useLinkStatus</code> hook</a> to show immediate feedback while the transition is in progress.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/loading-indicator.tsx"'><code>'use client'

import { useLinkStatus } from 'next/link'

export default function LoadingIndicator() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/loading-indicator.js"'><code>'use client'

import { useLinkStatus } from 'next/link'

export default function LoadingIndicator() {
  const { pending } = useLinkStatus()
  return (
    &lt;span aria-hidden className={\`link-hint \${pending ? 'is-pending' : ''}\`} /&gt;
  )
}</code></pre>
<p>You can "debounce" the hint by adding an initial animation delay (e.g. 100ms) and starting as invisible (e.g. <code>opacity: 0</code>). This means the loading indicator will only be shown if the navigation takes longer than the specified delay. See the <a href="#/docs/app/api-reference/functions/use-link-status#gracefully-handling-fast-navigation"><code>useLinkStatus</code> reference</a> for a CSS example.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>An <strong>experimental</strong> <a href="#/docs/app/api-reference/config/next-config-js/useOffline"><code>useOffline</code></a> hook can keep prefetched routes navigable during connectivity drops. See the <a href="#/docs/app/guides/offline-support">offline support guide</a>.</p>
</blockquote>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You can use other visual feedback patterns like a progress bar. View an example <a href="https://github.com/vercel/react-transition-progress">here</a>.</p>
</blockquote>
<h3 id="disabling-prefetching">Disabling prefetching</h3>
<p>You can opt out of prefetching by setting the <code>prefetch</code> prop to <code>false</code> on the <code>&lt;Link&gt;</code> component. This is useful to avoid unnecessary usage of resources when rendering large lists of links (e.g. an infinite scroll table).</p>
<pre data-lang="tsx"><code>&lt;Link prefetch={false} href="/blog"&gt;
  Blog
&lt;/Link&gt;</code></pre>
<p>However, disabling prefetching comes with trade-offs:</p>
<ul>
<li><strong>Static routes</strong> will only be fetched when the user clicks the link.</li>
<li><strong>Dynamic routes</strong> will need to be rendered on the server first before the client can navigate to it.</li>
</ul>
<p>To reduce resource usage without fully disabling prefetch, you can prefetch only on hover. This limits prefetching to routes the user is more <em>likely</em> to visit, rather than all links in the viewport.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/hover-prefetch-link.tsx"'><code>'use client'

import Link from 'next/link'
import { useState } from 'react'

function HoverPrefetchLink({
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

function HoverPrefetchLink({ href, children }) {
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
<h3 id="hydration-not-completed">Hydration not completed</h3>
<p><code>&lt;Link&gt;</code> is a Client Component and must be hydrated before it can prefetch routes. On the initial visit, large JavaScript bundles can delay hydration, preventing prefetching from starting right away.</p>
<p>React mitigates this with Selective Hydration and you can further improve this by:</p>
<ul>
<li>Using the <a href="#/docs/app/guides/package-bundling#nextbundle-analyzer-for-webpack"><code>@next/bundle-analyzer</code></a> plugin to identify and reduce bundle size by removing large dependencies.</li>
<li>Moving logic from the client to the server where possible. See the <a href="#/docs/app/getting-started/server-and-client-components">Server and Client Components</a> docs for guidance.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="native-history-api">Native History API</h3>
<p>Next.js allows you to use the native <a href="https://developer.mozilla.org/en-US/docs/Web/API/History/pushState"><code>window.history.pushState</code></a> and <a href="https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState"><code>window.history.replaceState</code></a> methods to update the browser's history stack without reloading the page.</p>
<p>Next.js integrates <code>pushState</code> and <code>replaceState</code> calls into the router, so components that render with <a href="#/docs/app/api-reference/functions/use-pathname"><code>usePathname</code></a> or <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams</code></a> update when the URL changes. When an event handler is the only place a component needs the URL, read <code>window.location</code> in the handler instead of calling <code>usePathname</code> or <code>useSearchParams</code>. Both hooks affect <a href="#/docs/app/api-reference/functions/use-search-params#prerendering">prerendering</a>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>pushState</code> and <code>replaceState</code> update <code>window.location</code> synchronously, while Next.js schedules updates to <code>usePathname</code> and <code>useSearchParams</code> in a <a href="https://react.dev/reference/react/startTransition">React Transition</a>. Local state updates in the same event handler can appear on screen before these hooks reflect the new URL.</p>
</blockquote>
<h4 id="windowhistorypushstate"><code>window.history.pushState</code></h4>
<p>Use it to add a new entry to the browser's history stack. The user can navigate back to the previous state. For example, to sort a list of products:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/sort-products.tsx"'><code>'use client'

export default function SortProducts() {
  function updateSorting(sortOrder: string) {
    const params = new URLSearchParams(window.location.search)
    params.set('sort', sortOrder)
    window.history.pushState(null, '', \`?\${params.toString()}\`)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; updateSorting('asc')}&gt;Sort Ascending&lt;/button&gt;
      &lt;button onClick={() =&gt; updateSorting('desc')}&gt;Sort Descending&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/sort-products.js"'><code>'use client'

export default function SortProducts() {
  function updateSorting(sortOrder) {
    const params = new URLSearchParams(window.location.search)
    params.set('sort', sortOrder)
    window.history.pushState(null, '', \`?\${params.toString()}\`)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; updateSorting('asc')}&gt;Sort Ascending&lt;/button&gt;
      &lt;button onClick={() =&gt; updateSorting('desc')}&gt;Sort Descending&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<h4 id="windowhistoryreplacestate"><code>window.history.replaceState</code></h4>
<p>Use it to replace the current entry on the browser's history stack. The user is not able to navigate back to the previous state. For example, to switch the application's locale:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/ui/locale-switcher.tsx"'><code>'use client'

export function LocaleSwitcher() {
  function switchLocale(locale: string) {
    // e.g. '/en/about' or '/fr/contact'
    const newPath = \`/\${locale}\${window.location.pathname}\`
    window.history.replaceState(null, '', newPath)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; switchLocale('en')}&gt;English&lt;/button&gt;
      &lt;button onClick={() =&gt; switchLocale('fr')}&gt;French&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/ui/locale-switcher.js"'><code>'use client'

export function LocaleSwitcher() {
  function switchLocale(locale) {
    // e.g. '/en/about' or '/fr/contact'
    const newPath = \`/\${locale}\${window.location.pathname}\`
    window.history.replaceState(null, '', newPath)
  }

  return (
    &lt;&gt;
      &lt;button onClick={() =&gt; switchLocale('en')}&gt;English&lt;/button&gt;
      &lt;button onClick={() =&gt; switchLocale('fr')}&gt;French&lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<ul>
<li><a href="#/docs/app/api-reference/components/link">Link Component</a>: Enable fast client-side navigation with the built-in \`next/link\` component.</li>
<li><a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a>: API reference for the loading.js file.</li>
<li><a href="#/docs/app/guides/optimizing-prefetching">Optimizing prefetching</a>: Resolve per-link URL data, include session data in the App Shell, or defer expensive work to a later navigation stage.</li>
<li><a href="#/docs/app/guides/prefetching">Prefetching</a>: Learn how to configure prefetching in Next.js</li>
</ul>
`
})

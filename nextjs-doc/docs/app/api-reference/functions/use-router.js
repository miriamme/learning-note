registerDocument("/docs/app/api-reference/functions/use-router", {
  ko: `<p><code>useRouter</code> Hook은 <a href="#/docs/app/getting-started/server-and-client-components">클라이언트 컴포넌트</a> 내에서 프로그래밍적으로 변경할 수 있습니다.</p>
<blockquote>
<p><strong>Recommendation:</strong></p>
<p><code>useRouter</code>를 사용하는 특정 요구 사항이 없는 경우 <code>&lt;Link&gt;</code> 컴포넌트를 사용합니다. <a href="#/docs/app/api-reference/components/link">↗ &lt;Link&gt; component</a></p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/dashboard')}&gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/dashboard')}&gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<h2 id="userouter"><code>useRouter()</code></h2>
<h3 id="routerpush"><code>router.push()</code></h3>
<pre data-lang="ts"><code>router.push(href: string, {
  scroll: boolean
  transitionTypes: string[]
})</code></pre>
<p>제공된 경로에 클라이언트 측 항법을 실행하십시오. 브라우저의 역사 더미로 새로운 입장을 추가하십시오. 선택적인 <code>transitionTypes</code>는 항법 이동 안쪽에 <a href="https://react.dev/reference/react/addTransitionType">React.addTransitionType</a>로 통과했습니다. <a href="https://developer.mozilla.org/docs/Web/API/History_API">↗ browser's history stack</a></p>
<h3 id="routerreplace"><code>router.replace()</code></h3>
<pre data-lang="ts"><code>router.replace(href: string, {
  scroll: boolean
  transitionTypes: string[]
})</code></pre>
<p>브라우저의 역사 스택에 새로운 항목을 추가하지 않고 제공된 경로에 클라이언트 측 내비게이션을 수행합니다. 옵션 <code>transitionTypes</code>은 탐색 전환 내부 <a href="https://react.dev/reference/react/addTransitionType">React.addTransitionType</a>로 전달됩니다.</p>
<h3 id="routerrefresh"><code>router.refresh()</code></h3>
<pre data-lang="ts"><code>router.refresh()</code></pre>
<p>현재 경로을 새로 고침합니다. 서버, 재표시 데이터 요청, 재출발 서버 컴포넌트에 대한 새로운 요청을 작성합니다. 클라이언트는 unaffected client-side React(e.g.)를 잃지 않고 업데이트된 React Server Component payload를 병합합니다. <code>useState</code>) 또는 브라우저 상태 (예: 스크롤 위치). 현재 경로에 클라이언트 캐시를 삭제하지만 서버 측 캐시가 유효하지 않습니다. <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a> 또는 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>을 사용하여 서버 측 캐시 된 데이터를 무효화합니다. <a href="#/docs/app/glossary#client-cache">↗ Client Cache</a></p>
<h3 id="routerprefetch"><code>router.prefetch()</code></h3>
<pre data-lang="ts"><code>router.prefetch(
  href: string,
  options?: {
    kind?: 'auto' | 'shell' | 'full' | 'prefetch' | 'navigation'
    onInvalidate?: () =&gt; void
  }
)</code></pre>
<p>빠른 클라이언트 측 전환을위한 제공 된 경로. 옵션 <code>kind</code>은 사전 표를하는 경로의 얼마나 많은 제어합니다. 선택 <code>onInvalidate</code> 콜백은 사전 표를 붙일 데이터가 stale이 될 때 호출됩니다. <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">↗ Prefetch</a> <a href="#/docs/app/guides/prefetching#extending-or-ejecting-link">↗ prefetched data becomes stale</a></p>
<p><a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>을 통해 각 <code>router.prefetch()</code> 통화는 <code>&lt;Link&gt;</code> prefetch 옵션과 일치합니다.</p>
<table>
<thead>
<tr>
<th><code>router.prefetch()</code> 통화</th>
<th>동등한 <code>&lt;Link&gt;</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>router.prefetch(href)</code></td>
<td><code>&lt;Link href={href}&gt;</code></td>
</tr>
<tr>
<td><code>router.prefetch(href, { kind: 'auto' })</code></td>
<td><code>&lt;Link href={href}&gt;</code></td>
</tr>
<tr>
<td><code>router.prefetch(href, { kind: 'shell' })</code></td>
<td><code>&lt;Link href={href} prefetch="shell"&gt;</code></td>
</tr>
<tr>
<td><code>router.prefetch(href, { kind: 'full' })</code></td>
<td><code>&lt;Link href={href} prefetch={true}&gt;</code></td>
</tr>
<tr>
<td><code>router.prefetch(href, { kind: 'prefetch' })</code></td>
<td><code>&lt;Link href={href} prefetch="prefetch"&gt;</code></td>
</tr>
<tr>
<td><code>router.prefetch(href, { kind: 'navigation' })</code></td>
<td><code>&lt;Link href={href} prefetch="navigation"&gt;</code></td>
</tr>
</tbody></table>
<p>기본적으로 <code>'auto'</code>, <code>'shell'</code> 옵션은 루트의 앱 쉘을 미리 덮습니다. <code>'full'</code> 및 <code>'prefetch'</code> 옵션은 <a href="#/docs/app/api-reference/functions/prefetch">await prefetch()</a>의 내용과 같은 퍼 링크 단계를 미리 덮어줍니다. <a href="#/docs/app/glossary#app-shell">↗ App Shell</a></p>
<p><code>'navigation'</code> 옵션은 <a href="#/docs/app/api-reference/functions/navigation">await navigation()</a>로 묶어주는 콘텐츠를 미리 뽑습니다. 가능한 항법에 대한 Prefetching deferred 콘텐츠를 참조하십시오. <a href="#/docs/app/api-reference/functions/navigation#prefetching-deferred-content-for-a-likely-navigation">↗ 가능한 탐색을 위한 Prefetching deferred 내용</a></p>
<h3 id="routerback"><code>router.back()</code></h3>
<pre data-lang="ts"><code>router.back()</code></pre>
<p>브라우저의 역사 스택에서 이전 루트로 돌아가십시오.</p>
<h3 id="routerforward"><code>router.forward()</code></h3>
<pre data-lang="ts"><code>router.forward()</code></pre>
<p>브라우저의 역사 스택에 다음 페이지로 이동합니다.</p>
<p><code>router.back()</code>과 <code>router.forward()</code>는 전환 애니메이션을 트리거하지 않습니다. 브라우저 역사 탐색 중에 전환을 참조하십시오. <a href="#/docs/app/guides/view-transitions#browser-history-navigation">↗ view transitions during browser history navigation</a></p>
<h3 id="routerbfcacheid"><code>router.bfcacheId</code></h3>
<p>opaque string 식별자는 현재 경로 세그먼트에 스코어. 주변 세그먼트가 푸시 또는 교체 탐색에 의해 신선하게 생성되면 변경하고, 백/앞 탐색, <code>router.refresh()</code> 및 검색-param 또는 해시 전용 탐색과 동일하게 유지됩니다. 자세한 내용은 아래 <a href="#/docs/app/api-reference/functions/use-router#bfcacheid">bfcacheId</a> 참조.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>router.push</code> 또는 <code>router.replace</code>에 위탁되지 않은 URL을 보내지 않아야 합니다. 이로 인해 크로스 사이트 스크립트(XSS) 취약점에 사이트를 열 수 있습니다. 예를 들어 <code>javascript:</code> URL이 <code>router.push</code> 또는 <code>router.replace</code>로 전송된 경우 페이지의 상황에 따라 실행됩니다.</li>
<li><code>&lt;Link&gt;</code> 컴포넌트는 뷰포트에서 볼 수 있는 자동적으로 프리피치 경로입니다.</li>
<li><code>refresh()</code>은 fetch 요청이 캐시된 경우 동일한 결과를 다시 생성합니다. <code>cookies</code> 및 <code>headers</code> 같은 다른 요청 시간 API는 응답을 변경할 수 있습니다.</li>
<li><code>onInvalidate</code> 콜백은 prefetch 요청당 가장 한 번 호출됩니다. 업데이트 된 루트 데이터에 대한 새로운 프리팹을 트리거 할 수 있을 때 신호입니다.</li>
</ul>
</blockquote>
<h3 id="migrating-from-nextrouter"><code>next/router</code>에서 마이그레이션</h3>
<ul>
<li><code>useRouter</code> 후크는 <code>next/navigation</code>에서 가져야하며 <code>next/router</code>가 App Router를 사용할 때</li>
<li><code>pathname</code> 문자열이 제거되고 <a href="#/docs/app/api-reference/functions/use-pathname">usePathname()</a>로 교체되었습니다.</li>
<li><code>query</code> 객체가 제거되고 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams()</a>로 교체되었습니다.</li>
<li><code>router.events</code>이 교체되었습니다. 아래를 참조하십시오. <a href="#/docs/app/api-reference/functions/use-router#router-events">↗ See below.</a></li>
</ul>
<p>전체 이동 가이드 보기. <a href="#/docs/app/guides/migrating/app-router-migration">↗ View the full migration guide</a></p>
<h2 id="examples">예제</h2>
<h3 id="router-events">라우터 이벤트</h3>
<p><code>usePathname</code> 및 <code>useSearchParams</code>와 같은 다른 클라이언트 컴포넌트 걸이를 구성하여 페이지 변경 사항을들을 수 있습니다.</p>
<pre data-lang='jsx title="app/components/navigation-events.js"'><code>'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

export function NavigationEvents() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() =&gt; {
    const url = \`\${pathname}?\${searchParams}\`
    console.log(url)
    // You can now use the current URL
    // ...
  }, [pathname, searchParams])

  return null
}</code></pre>
<p>어떤 레이아웃으로 가져올 수 있습니다.</p>
<pre data-lang='jsx highlight={2,10-12} title="app/layout.js"'><code>import { Suspense } from 'react'
import { NavigationEvents } from './components/navigation-events'

export default function Layout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {children}

        &lt;Suspense fallback={null}&gt;
          &lt;NavigationEvents /&gt;
        &lt;/Suspense&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>&lt;NavigationEvents&gt;</code>는 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams()</a>가 시작된 동안 클라이언트 측을 렌더링하는 <a href="#/docs/app/api-reference/file-conventions/loading#examples">Suspense 경계</a>에 감싸고 있습니다. 로그인 탐색 이벤트가 눈에 띄지 않기 때문에 빈 fallback을 사용합니다. <a href="#/docs/app/api-reference/functions/use-search-params#behavior">더 알아보기</a> <a href="#/docs/app/glossary#prerendering">↗ prerendering</a> <a href="#/docs/app/guides/streaming#choosing-a-fallback">↗ empty fallback</a></p>
</blockquote>
<h3 id="disabling-scroll-to-top">스크롤을 상단으로 옮기는</h3>
<p>기본적으로 Next.js는 새로운 경로로 나타낼 때 페이지의 상단으로 스크롤합니다. <code>scroll: false</code>을 <code>router.push()</code> 또는 <code>router.replace()</code>로 전달하여 이 행동을 비활성화 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button
      type="button"
      onClick={() =&gt; router.push('/dashboard', { scroll: false })}
    &gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.jsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button
      type="button"
      onClick={() =&gt; router.push('/dashboard', { scroll: false })}
    &gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<h3 id="bfcacheid"><code>bfcacheId</code></h3>
<p><code>router.bfcacheId</code>는 현재 경로 세그먼트에 배열된 opaque 문자열 식별자입니다. 주변 세그먼트가 푸시 또는 교체 탐색에 의해 신선하게 생성되고, 뒤 / 앞으로 탐색, <code>router.refresh()</code> 및 검색 - 파라 - 또는 해시 전용 탐색과 동일하게 유지 될 때 변경됩니다.</p>
<p>권장 사용은 React <code>key</code>로 전달하여 신선한 항법에 대한 상태 보존을 선택하기 위해, 여전히 백업/앞 탐색 중에 복원하는 동안:</p>
<pre data-lang='tsx title="app/example/page.tsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const { bfcacheId } = useRouter()
  return &lt;form key={bfcacheId}&gt;{/* ... */}&lt;/form&gt;
}</code></pre>
<p><code>cacheComponents</code>이 활성화되면 App Router는 React <code>&lt;Activity&gt;</code>를 사용하여 탐색을 통해 클라이언트 컴포넌트를 보존합니다. <code>bfcacheId</code>의 컴포넌트을 키우는 것은 각 신선한 항법에 다시 놓고 브라우저 뒤/앞 항법을 통해 상태를 보존하는 동안. 권장된 per-pattern 리셋에 대한 UI 상태를 보존하십시오. <a href="#/docs/app/guides/preserving-ui-state">↗ Preserving UI state</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>bfcacheId</code> 대신, 이벤트 핸들러 (예를 들어, <code>onSubmit</code>)에서 명시적으로 재설정 상태를 선호하거나 데이터를 deriving (예를 들어, 서버에서 초안 ID). 기존의 코디베이스를 마이그레이션할 때 <code>bfcacheId</code>만 마지막 리조트를 사용합니다.</p>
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
<td><code>v16.5.0</code></td>
<td><code>kind</code> 옵션 <code>'auto'</code>, <code>'shell'</code>, <code>'full'</code>, <code>'prefetch'</code> 및 <code>'navigation'</code> 값과 함께 <code>router.prefetch</code>에 대한.</td>
</tr>
<tr>
<td><code>v15.4.0</code></td>
<td><code>router.prefetch</code>에 대한 옵션 <code>onInvalidate</code> 콜백 도입</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>useRouter</code> <code>next/navigation</code> 도입.</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>useRouter</code> hook allows you to programmatically change routes inside <a href="#/docs/app/getting-started/server-and-client-components">Client Components</a>.</p>
<blockquote>
<p><strong>Recommendation:</strong></p>
<p>Use the <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code> component</a> for navigation unless you have a specific requirement for using <code>useRouter</code>.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/dashboard')}&gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button type="button" onClick={() =&gt; router.push('/dashboard')}&gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<h2 id="userouter"><code>useRouter()</code></h2>
<h3 id="routerpush"><code>router.push()</code></h3>
<pre data-lang="ts"><code>router.push(href: string, {
  scroll: boolean
  transitionTypes: string[]
})</code></pre>
<p>Perform a client-side navigation to the provided route. Adds a new entry into the <a href="https://developer.mozilla.org/docs/Web/API/History_API">browser's history stack</a>. The optional <code>transitionTypes</code> are passed to <a href="https://react.dev/reference/react/addTransitionType"><code>React.addTransitionType</code></a> inside the navigation Transition.</p>
<h3 id="routerreplace"><code>router.replace()</code></h3>
<pre data-lang="ts"><code>router.replace(href: string, {
  scroll: boolean
  transitionTypes: string[]
})</code></pre>
<p>Perform a client-side navigation to the provided route without adding a new entry into the browser’s history stack. The optional <code>transitionTypes</code> are passed to <a href="https://react.dev/reference/react/addTransitionType"><code>React.addTransitionType</code></a> inside the navigation Transition.</p>
<h3 id="routerrefresh"><code>router.refresh()</code></h3>
<pre data-lang="ts"><code>router.refresh()</code></pre>
<p>Refresh the current route. Making a new request to the server, re-fetching data requests, and re-rendering Server Components. The client will merge the updated React Server Component payload without losing unaffected client-side React (e.g. <code>useState</code>) or browser state (e.g. scroll position). This clears the <a href="#/docs/app/glossary#client-cache">Client Cache</a> for the current route, but does <strong>not</strong> invalidate the server-side cache. Use <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a> or <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> to invalidate server-side cached data.</p>
<h3 id="routerprefetch"><code>router.prefetch()</code></h3>
<pre data-lang="ts"><code>router.prefetch(
  href: string,
  options?: {
    kind?: 'auto' | 'shell' | 'full' | 'prefetch' | 'navigation'
    onInvalidate?: () =&gt; void
  }
)</code></pre>
<p><a href="#/docs/app/getting-started/linking-and-navigating#prefetching">Prefetch</a> the provided route for faster client-side transitions. The optional <code>kind</code> controls how much of the route to prefetch. The optional <code>onInvalidate</code> callback is called when the <a href="#/docs/app/guides/prefetching#extending-or-ejecting-link">prefetched data becomes stale</a>.</p>
<p>With <a href="#/docs/app/api-reference/config/next-config-js/partialPrefetching">Partial Prefetching</a>, each <code>router.prefetch()</code> call matches a <code>&lt;Link&gt;</code> prefetch option:</p>
<table>
<thead>
<tr>
<th><code>router.prefetch()</code> call</th>
<th>Equivalent <code>&lt;Link&gt;</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>router.prefetch(href)</code></td>
<td><code>&lt;Link href={href}&gt;</code></td>
</tr>
<tr>
<td><code>router.prefetch(href, { kind: 'auto' })</code></td>
<td><code>&lt;Link href={href}&gt;</code></td>
</tr>
<tr>
<td><code>router.prefetch(href, { kind: 'shell' })</code></td>
<td><code>&lt;Link href={href} prefetch="shell"&gt;</code></td>
</tr>
<tr>
<td><code>router.prefetch(href, { kind: 'full' })</code></td>
<td><code>&lt;Link href={href} prefetch={true}&gt;</code></td>
</tr>
<tr>
<td><code>router.prefetch(href, { kind: 'prefetch' })</code></td>
<td><code>&lt;Link href={href} prefetch="prefetch"&gt;</code></td>
</tr>
<tr>
<td><code>router.prefetch(href, { kind: 'navigation' })</code></td>
<td><code>&lt;Link href={href} prefetch="navigation"&gt;</code></td>
</tr>
</tbody></table>
<p>The default, <code>'auto'</code>, and <code>'shell'</code> options prefetch the route's <a href="#/docs/app/glossary#app-shell">App Shell</a>. The <code>'full'</code> and <code>'prefetch'</code> options also prefetch the per-link stage, including content below <a href="#/docs/app/api-reference/functions/prefetch"><code>await prefetch()</code></a>.</p>
<p>The <code>'navigation'</code> option also prefetches content deferred with <a href="#/docs/app/api-reference/functions/navigation"><code>await navigation()</code></a>. See <a href="#/docs/app/api-reference/functions/navigation#prefetching-deferred-content-for-a-likely-navigation">Prefetching deferred content for a likely navigation</a>.</p>
<h3 id="routerback"><code>router.back()</code></h3>
<pre data-lang="ts"><code>router.back()</code></pre>
<p>Navigate back to the previous route in the browser’s history stack.</p>
<h3 id="routerforward"><code>router.forward()</code></h3>
<pre data-lang="ts"><code>router.forward()</code></pre>
<p>Navigate forwards to the next page in the browser’s history stack.</p>
<p><code>router.back()</code> and <code>router.forward()</code> do not trigger view transition animations. See <a href="#/docs/app/guides/view-transitions#browser-history-navigation">view transitions during browser history navigation</a>.</p>
<h3 id="routerbfcacheid"><code>router.bfcacheId</code></h3>
<p>An opaque string identifier scoped to the current route segment. It changes when the surrounding segment is freshly created by a push or replace navigation, and stays the same for back/forward navigations, <code>router.refresh()</code>, and search-param- or hash-only navigations. See <a href="#/docs/app/api-reference/functions/use-router#bfcacheid"><code>bfcacheId</code></a> below for details.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>You must not send untrusted or unsanitized URLs to <code>router.push</code> or <code>router.replace</code>, as this can open your site to cross-site scripting (XSS) vulnerabilities. For example, <code>javascript:</code> URLs sent to <code>router.push</code> or <code>router.replace</code> will be executed in the context of your page.</li>
<li>The <code>&lt;Link&gt;</code> component automatically prefetch routes as they become visible in the viewport.</li>
<li><code>refresh()</code> could re-produce the same result if fetch requests are cached. Other Request-time APIs like <code>cookies</code> and <code>headers</code> could also change the response.</li>
<li>The <code>onInvalidate</code> callback is called at most once per prefetch request. It signals when you may want to trigger a new prefetch for updated route data.</li>
</ul>
</blockquote>
<h3 id="migrating-from-nextrouter">Migrating from <code>next/router</code></h3>
<ul>
<li>The <code>useRouter</code> hook should be imported from <code>next/navigation</code> and not <code>next/router</code> when using the App Router</li>
<li>The <code>pathname</code> string has been removed and is replaced by <a href="#/docs/app/api-reference/functions/use-pathname"><code>usePathname()</code></a></li>
<li>The <code>query</code> object has been removed and is replaced by <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams()</code></a></li>
<li><code>router.events</code> has been replaced. <a href="#/docs/app/api-reference/functions/use-router#router-events">See below.</a></li>
</ul>
<p><a href="#/docs/app/guides/migrating/app-router-migration">View the full migration guide</a>.</p>
<h2 id="examples">Examples</h2>
<h3 id="router-events">Router events</h3>
<p>You can listen for page changes by composing other Client Component hooks like <code>usePathname</code> and <code>useSearchParams</code>.</p>
<pre data-lang='jsx title="app/components/navigation-events.js"'><code>'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

export function NavigationEvents() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() =&gt; {
    const url = \`\${pathname}?\${searchParams}\`
    console.log(url)
    // You can now use the current URL
    // ...
  }, [pathname, searchParams])

  return null
}</code></pre>
<p>Which can be imported into a layout.</p>
<pre data-lang='jsx highlight={2,10-12} title="app/layout.js"'><code>import { Suspense } from 'react'
import { NavigationEvents } from './components/navigation-events'

export default function Layout({ children }) {
  return (
    &lt;html lang="en"&gt;
      &lt;body&gt;
        {children}

        &lt;Suspense fallback={null}&gt;
          &lt;NavigationEvents /&gt;
        &lt;/Suspense&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>&lt;NavigationEvents&gt;</code> is wrapped in a <a href="#/docs/app/api-reference/file-conventions/loading#examples"><code>Suspense</code> boundary</a> because <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams()</code></a> causes client-side rendering up to the closest <code>Suspense</code> boundary during <a href="#/docs/app/glossary#prerendering">prerendering</a>. It uses an <a href="#/docs/app/guides/streaming#choosing-a-fallback">empty fallback</a> because logging navigation events has no visible output. <a href="#/docs/app/api-reference/functions/use-search-params#behavior">Learn more</a>.</p>
</blockquote>
<h3 id="disabling-scroll-to-top">Disabling scroll to top</h3>
<p>By default, Next.js will scroll to the top of the page when navigating to a new route. You can disable this behavior by passing <code>scroll: false</code> to <code>router.push()</code> or <code>router.replace()</code>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button
      type="button"
      onClick={() =&gt; router.push('/dashboard', { scroll: false })}
    &gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.jsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  return (
    &lt;button
      type="button"
      onClick={() =&gt; router.push('/dashboard', { scroll: false })}
    &gt;
      Dashboard
    &lt;/button&gt;
  )
}</code></pre>
<h3 id="bfcacheid"><code>bfcacheId</code></h3>
<p><code>router.bfcacheId</code> is an opaque string identifier scoped to the current route segment. It changes when the surrounding segment is freshly created by a push or replace navigation, and stays the same for back/forward navigations, <code>router.refresh()</code>, and search-param- or hash-only navigations.</p>
<p>The recommended use is to pass it as a React <code>key</code> to opt out of state preservation on fresh navigations, while still restoring it during a back/forward navigation:</p>
<pre data-lang='tsx title="app/example/page.tsx"'><code>'use client'

import { useRouter } from 'next/navigation'

export default function Page() {
  const { bfcacheId } = useRouter()
  return &lt;form key={bfcacheId}&gt;{/* ... */}&lt;/form&gt;
}</code></pre>
<p>When <code>cacheComponents</code> is enabled, the App Router preserves Client Component state across navigations using React <code>&lt;Activity&gt;</code>. Keying a component on <code>bfcacheId</code> resets it on each fresh navigation while still preserving its state across browser back/forward navigations. See <a href="#/docs/app/guides/preserving-ui-state">Preserving UI state</a> for the recommended per-pattern resets.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Instead of <code>bfcacheId</code>, prefer resetting state explicitly in an event handler (for example, <code>onSubmit</code>) or deriving a key from your data (for example, a draft id from the server). Use <code>bfcacheId</code> only as a last resort, like when migrating an existing codebase.</p>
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
<td><code>v16.5.0</code></td>
<td><code>kind</code> option for <code>router.prefetch</code> introduced, with <code>'auto'</code>, <code>'shell'</code>, <code>'full'</code>, <code>'prefetch'</code>, and <code>'navigation'</code> values.</td>
</tr>
<tr>
<td><code>v15.4.0</code></td>
<td>Optional <code>onInvalidate</code> callback for <code>router.prefetch</code> introduced</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>useRouter</code> from <code>next/navigation</code> introduced.</td>
</tr>
</tbody></table>
`
})

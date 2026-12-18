registerDocument("/docs/app/api-reference/functions/use-pathname", {
  ko: `<p><code>usePathname</code>은 현재 URL의 경로를 읽을 수 있도록 클라이언트 컴포넌트 후크입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { usePathname } from 'next/navigation'

export default function ExampleClientComponent() {
  const pathname = usePathname()
  return &lt;p&gt;Current pathname: {pathname}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { usePathname } from 'next/navigation'

export default function ExampleClientComponent() {
  const pathname = usePathname()
  return &lt;p&gt;Current pathname: {pathname}&lt;/p&gt;
}</code></pre>
<p><code>usePathname</code>은 의도적으로 클라이언트 컴포넌트를 사용해야 합니다. 클라이언트 컴포넌트가 de-optimization되지 않는 것이 중요합니다. 그들은 <a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트</a> 아키텍처의 필수적인 부분입니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Client Component</a></p>
<p>예를 들어, <code>usePathname</code>을 가진 클라이언트 컴포넌트는 초기 페이지 부하에서 HTML로 렌더링됩니다. 새로운 경로로 탐색 할 때, 이 컴포넌트는 재 그림이 필요하지 않습니다. 대신, 컴포넌트는 한 번 다운로드 (고객 자바 스크립트 번들에서), 현재의 상태에 따라 렌더링.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><a href="#/docs/app/getting-started/server-and-client-components">Server Component</a>의 현재 URL을 읽는 것은 지원되지 않습니다. 이 디자인은 페이지 탐색을 통해 보존되는 레이아웃 상태를 지원하는 의도입니다.</li>
<li><code>next.config</code> 또는 <a href="#/docs/app/api-reference/file-conventions/proxy">프록시</a> 파일에 묶어 줄 수 있는 경우 <code>usePathname()</code>로 경로를 읽을 수 있는 하이드레이션 실수 오류로 발생할 수 있습니다. 초기 값이 서버에서 나온 후 실제 브라우저 경로와 일치하지 않을 수 있습니다. 이 문제를 완화하는 방법을 위해 우리의 예제를 참조하십시오. <a href="#/docs/app/api-reference/config/next-config-js/rewrites">↗ rewrites</a> <a href="#/docs/app/api-reference/functions/use-pathname#avoid-hydration-mismatch-with-rewrites">↗ example</a></li>
</ul>
</blockquote>
<p>Pages Router와 호환</p>
<p><code>usePathname</code>을 사용하는 컴포넌트가 있고, 페이지 라우터 내에서 경로로 가져올 수 있는 경우 <code>usePathname</code>이 <code>null</code>를 반환할 수 있다는 것을 알고 있습니다. 이 페이지의 <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">자동 정적 최적화</a> 중의 fallback 경로와 같은 경우에 발생할 수 있습니다. <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true">↗ fallback routes</a></p>
<p>routing 시스템의 호환성을 향상시키기 위해 프로젝트가 <code>app</code>과 <code>pages</code> 디렉터리 모두 포함되면 Next.js는 <code>usePathname</code>의 반환 유형을 자동으로 조정합니다.</p>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>const pathname = usePathname()</code></pre>
<p><code>usePathname</code>은 어떤 매개 변수를 가지고 있지 않습니다.</p>
<h2 id="returns">반환값</h2>
<p><code>usePathname</code>는 현재 URL의 경로의 문자열을 반환합니다. 예를 들어:</p>
<table>
<thead>
<tr>
<th>URL</th>
<th>반환 값</th>
</tr>
</thead>
<tbody><tr>
<td><code>/</code></td>
<td><code>'/'</code></td>
</tr>
<tr>
<td><code>/dashboard</code></td>
<td><code>'/dashboard'</code></td>
</tr>
<tr>
<td><code>/dashboard?v=2</code></td>
<td><code>'/dashboard'</code></td>
</tr>
<tr>
<td><code>/blog/hello-world</code></td>
<td><code>'/blog/hello-world'</code></td>
</tr>
</tbody></table>
<h2 id="behavior">동작 방식</h2>
<h3 id="cache-components">캐시 컴포넌트</h3>
<p><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>이 활성화되면 <code>usePathname</code>는 <a href="https://react.dev/reference/react/Suspense">Suspense</a> 경계를 필요로 할 수 있습니다. 이는 경로 이름이 사전 렌더링 중에 해결 될 수 있는지에 따라 다릅니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>과 정적 경로와 경로: 동적 임펄스를 포함한 모든 경로 세그먼트는 빌드 시간에 알려져 있습니다. 경로는 사전 렌더링 중에 해결 될 수 있으므로 <code>usePathname</code>는 서버에서 해결하고 <code>Suspense</code> 경계가 필요하지 않습니다.</li>
<li><code>generateStaticParams</code>에 의해 덮지 않는 동적 인 파라스가있는 루트 : 파라스는 요청 시간까지 알려지지 않은 낙하의 낙하입니다. 경로는 사전 렌더링 중에 해결 될 수 없습니다, 그래서 <code>usePathname</code> suspends. <code>Suspense</code> 경계에서 컴포넌트 (또는 부모)를 포장하여 그 fallback은 사전 렌더링 중 렌더링 될 수 있습니다. 그렇지 않으면 빌드가 실패합니다. <a href="#/docs/app/api-reference/functions/generate-static-params#all-paths-at-build-time">↗ fallback param</a></li>
</ul>
<p><code>usePathname</code> 호출의 컴포넌트가 정적일 때에도 적용됩니다. 예를 들어, 활성 링크가 있는 사이드바는 알 수없는 동적 인 파라m이 있는 페이지에 배치 스펜엔드에서 렌더링됩니다. 레이아웃의 나머지를 유지하려면 <code>usePathname</code> (또는 부모)를 호출하는 컴포넌트를 낙하와 함께 스스펜스 경계에 감싸십시오.</p>
<p>다음을 참조하십시오.js는 전체 고정 옵션 및 거래 오프에 대한 Suspense 외부 클라이언트 컴포넌트의 URL 데이터를 보여줍니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-client-hook">↗ Next.js encountered URL data in a Client Component outside of Suspense</a></p>
<h2 id="examples">예제</h2>
<h3 id="do-something-in-response-to-a-route-change">경로 변경에 대한 응답에서 뭔가를</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

function ExampleClientComponent() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  useEffect(() =&gt; {
    // Do something here...
  }, [pathname, searchParams])
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

function ExampleClientComponent() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  useEffect(() =&gt; {
    // Do something here...
  }, [pathname, searchParams])
}</code></pre>
<h3 id="avoid-hydration-mismatch-with-rewrites">rewrite로 하이드레이션 mismatch를 방지하십시오</h3>
<p>페이지가 우선적으로 진행될 때, HTML은 <code>/blog/hello</code> for <code>app/blog/[slug]/page.tsx</code>와 같은 경로에 생성됩니다. <code>next.config</code> 또는 <code>Proxy</code>에서 다시 쓰기하면 다른 URL에서 페이지를 제공, 브라우저는 요청 URL을 유지, <code>usePathname()</code>는 클라이언트에 브라우저 URL을 다시 쓰기 목적지보다 오히려.</p>
<p>하이드레이션 mismatches를 피하기 위해 UI를 설계하여 작은 분리 된 부분은 클라이언트의 pathname에 달려 있습니다. 서버에서 안정적인 낙하를 렌더링하고 마운트 후 그 부분을 업데이트합니다. deferred read는 실제 경로가 나타나기 전에 fallback의 간단한 순간을 보여줍니다; 눈에 보이는 깜박임을 제거하는 기술에 대한 하이드레이션 전에 플래시를 방지하십시오. <a href="#/docs/app/guides/preventing-flash-before-hydration">↗ Preventing flash before hydration</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function PathnameBadge() {
  const pathname = usePathname()
  const [clientPathname, setClientPathname] = useState('')

  useEffect(() =&gt; {
    setClientPathname(pathname)
  }, [pathname])

  return (
    &lt;p&gt;
      Current pathname: &lt;span&gt;{clientPathname}&lt;/span&gt;
    &lt;/p&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function PathnameBadge() {
  const pathname = usePathname()
  const [clientPathname, setClientPathname] = useState('')

  useEffect(() =&gt; {
    setClientPathname(pathname)
  }, [pathname])

  return (
    &lt;p&gt;
      Current pathname: &lt;span&gt;{clientPathname}&lt;/span&gt;
    &lt;/p&gt;
  )
}</code></pre>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.0.0</code></td>
<td><code>usePathname</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>usePathname</code> is a <strong>Client Component</strong> hook that lets you read the current URL's <strong>pathname</strong>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { usePathname } from 'next/navigation'

export default function ExampleClientComponent() {
  const pathname = usePathname()
  return &lt;p&gt;Current pathname: {pathname}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { usePathname } from 'next/navigation'

export default function ExampleClientComponent() {
  const pathname = usePathname()
  return &lt;p&gt;Current pathname: {pathname}&lt;/p&gt;
}</code></pre>
<p><code>usePathname</code> intentionally requires using a <a href="#/docs/app/getting-started/server-and-client-components">Client Component</a>. It's important to note Client Components are not a de-optimization. They are an integral part of the <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> architecture.</p>
<p>For example, a Client Component with <code>usePathname</code> will be rendered into HTML on the initial page load. When navigating to a new route, this component does not need to be re-fetched. Instead, the component is downloaded once (in the client JavaScript bundle), and re-renders based on the current state.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Reading the current URL from a <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a> is not supported. This design is intentional to support layout state being preserved across page navigations.</li>
<li>If your page is being statically prerendered and your app has <a href="#/docs/app/api-reference/config/next-config-js/rewrites">rewrites</a> in <code>next.config</code> or a <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a> file, reading the pathname with <code>usePathname()</code> can result in hydration mismatch errors, because the initial value comes from the server and may not match the actual browser pathname after routing. See our <a href="#/docs/app/api-reference/functions/use-pathname#avoid-hydration-mismatch-with-rewrites">example</a> for a way to mitigate this issue.</li>
</ul>
</blockquote>
<p><strong>Compatibility with Pages Router</strong></p>
<p>If you have components that use <code>usePathname</code> and they are imported into routes within the Pages Router, be aware that <code>usePathname</code> may return <code>null</code> if the router is not yet initialized. This can occur in cases such as <a href="#/docs/pages/api-reference/functions/get-static-paths#fallback-true">fallback routes</a> or during <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">Automatic Static Optimization</a> in the Pages Router.</p>
<p>To enhance compatibility between routing systems, if your project contains both an <code>app</code> and a <code>pages</code> directory, Next.js will automatically adjust the return type of <code>usePathname</code>.</p>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>const pathname = usePathname()</code></pre>
<p><code>usePathname</code> does not take any parameters.</p>
<h2 id="returns">Returns</h2>
<p><code>usePathname</code> returns a string of the current URL's pathname. For example:</p>
<table>
<thead>
<tr>
<th>URL</th>
<th>Returned value</th>
</tr>
</thead>
<tbody><tr>
<td><code>/</code></td>
<td><code>'/'</code></td>
</tr>
<tr>
<td><code>/dashboard</code></td>
<td><code>'/dashboard'</code></td>
</tr>
<tr>
<td><code>/dashboard?v=2</code></td>
<td><code>'/dashboard'</code></td>
</tr>
<tr>
<td><code>/blog/hello-world</code></td>
<td><code>'/blog/hello-world'</code></td>
</tr>
</tbody></table>
<h2 id="behavior">Behavior</h2>
<h3 id="cache-components">Cache Components</h3>
<p>When <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> is enabled, <code>usePathname</code> may require a <a href="https://react.dev/reference/react/Suspense"><code>Suspense</code></a> boundary. This depends on whether the pathname can be resolved during prerendering.</p>
<ul>
<li><strong>Static routes and routes with <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a></strong>: every route segment, including dynamic params, is known at build time. The pathname can be resolved during prerendering, so <code>usePathname</code> resolves on the server and no <code>Suspense</code> boundary is required.</li>
<li><strong>Routes with dynamic params not covered by <code>generateStaticParams</code></strong>: the param is a <a href="#/docs/app/api-reference/functions/generate-static-params#all-paths-at-build-time">fallback param</a> that is not known until request time. The pathname cannot be resolved during prerendering, so <code>usePathname</code> suspends. Wrap the component (or a parent) in a <code>Suspense</code> boundary so its fallback can be rendered during prerendering; otherwise, the build fails.</li>
</ul>
<p>This applies even when the component that calls <code>usePathname</code> is itself static. For example, a sidebar with active links rendered in a layout suspends on any page below it that has an unknown dynamic param. To keep the rest of the layout prerendered, wrap the component that calls <code>usePathname</code> (or a parent) in a <code>Suspense</code> boundary with a fallback.</p>
<p>See <a href="https://nextjs.org/docs/messages/blocking-prerender-client-hook">Next.js encountered URL data in a Client Component outside of Suspense</a> for full fix options and trade-offs.</p>
<h2 id="examples">Examples</h2>
<h3 id="do-something-in-response-to-a-route-change">Do something in response to a route change</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

function ExampleClientComponent() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  useEffect(() =&gt; {
    // Do something here...
  }, [pathname, searchParams])
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

function ExampleClientComponent() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  useEffect(() =&gt; {
    // Do something here...
  }, [pathname, searchParams])
}</code></pre>
<h3 id="avoid-hydration-mismatch-with-rewrites">Avoid hydration mismatch with rewrites</h3>
<p>When a page is prerendered, the HTML is generated for its path, such as <code>/blog/hello</code> for <code>app/blog/[slug]/page.tsx</code>. If a rewrite in <code>next.config</code> or <code>Proxy</code> serves that page at a different URL, the browser keeps the URL it requested, and <code>usePathname()</code> reads that browser URL on the client rather than the rewrite destination.</p>
<p>To avoid hydration mismatches, design the UI so that only a small, isolated part depends on the client pathname. Render a stable fallback on the server and update that part after mount. The deferred read shows a brief moment of the fallback before the real pathname appears; see <a href="#/docs/app/guides/preventing-flash-before-hydration">Preventing flash before hydration</a> for techniques that eliminate the visible flicker.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function PathnameBadge() {
  const pathname = usePathname()
  const [clientPathname, setClientPathname] = useState('')

  useEffect(() =&gt; {
    setClientPathname(pathname)
  }, [pathname])

  return (
    &lt;p&gt;
      Current pathname: &lt;span&gt;{clientPathname}&lt;/span&gt;
    &lt;/p&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function PathnameBadge() {
  const pathname = usePathname()
  const [clientPathname, setClientPathname] = useState('')

  useEffect(() =&gt; {
    setClientPathname(pathname)
  }, [pathname])

  return (
    &lt;p&gt;
      Current pathname: &lt;span&gt;{clientPathname}&lt;/span&gt;
    &lt;/p&gt;
  )
}</code></pre>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.0.0</code></td>
<td><code>usePathname</code> introduced.</td>
</tr>
</tbody></table>
`
})

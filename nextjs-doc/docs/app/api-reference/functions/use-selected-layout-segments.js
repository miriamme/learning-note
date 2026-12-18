registerDocument("/docs/app/api-reference/functions/use-selected-layout-segments", {
  ko: `<p><code>useSelectedLayoutSegments</code>은 레이아웃 아래의 활성 경로 세그먼트를 읽을 수있는 클라이언트 컴포넌트 후크입니다.</p>
<p>그것은 벌레와 같은 활성 아이 세그먼트의 지식이 필요한 부모 레이아웃에서 UI를 만드는 데 유용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useSelectedLayoutSegments } from 'next/navigation'

export default function ExampleClientComponent() {
  const segments = useSelectedLayoutSegments()

  return (
    &lt;ul&gt;
      {segments.map((segment, index) =&gt; (
        &lt;li key={index}&gt;{segment}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useSelectedLayoutSegments } from 'next/navigation'

export default function ExampleClientComponent() {
  const segments = useSelectedLayoutSegments()

  return (
    &lt;ul&gt;
      {segments.map((segment, index) =&gt; (
        &lt;li key={index}&gt;{segment}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>useSelectedLayoutSegments</code>은 클라이언트 컴포넌트 후크이며 레이아웃은 기본적으로 <a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트</a>이며 <code>useSelectedLayoutSegments</code>은 일반적으로 레이아웃에 가져오기 된 클라이언트 컴포넌트를 통해 호출됩니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Client Component</a></li>
<li>반환된 세그먼트는 루트 그룹을 포함, 당신은 당신의 UI에 포함 되지 않을 수 있습니다. 당신은 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter">filter</a> 배열 방법을 사용 하 여 항목을 제거 하는 브래킷. <a href="#/docs/app/api-reference/file-conventions/route-groups">↗ 라우트 그룹</a></li>
<li>캐치 모든 경로에 대한, 일치 세그먼트는 배열 내에서 단일 결합 문자열로 반환됩니다. 예를 들어, <code>app/blog/[...slug]/page.js</code>을 주어진, <code>app/layout.js</code> <code>/blog/a/b/c</code>를 방문 할 때 <code>['blog', 'a/b/c']</code>를 호출, <code>['blog', 'a', 'b', 'c']</code>하지. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">↗ catch-all</a></li>
</ul>
</blockquote>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>const segments = useSelectedLayoutSegments(parallelRouteKey?: string)</code></pre>
<p><code>useSelectedLayoutSegments</code>은 선택적으로 <a href="#/docs/app/api-reference/file-conventions/parallel-routes#with-useselectedlayoutsegments">parallelRouteKey</a>를 받아 그 슬롯 내에서 활성 경로 세그먼트를 읽을 수 있습니다.</p>
<h2 id="returns">반환값</h2>
<p><code>useSelectedLayoutSegments</code>은 훅을 배치에서 활성 세그먼트를 1 레벨 아래로 포함하는 문자열의 배열을 반환합니다. 또는 존재하지 않는 경우 빈 배열.</p>
<p>예를 들어, 아래 레이아웃과 URL을 주어진 경우, 반환된 세그먼트는 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>(주)디지</th>
<th>방문 URL</th>
<th>반환된 세그먼트</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/layout.js</code></td>
<td><code>/</code></td>
<td><code>[]</code></td>
</tr>
<tr>
<td><code>app/layout.js</code></td>
<td><code>/dashboard</code></td>
<td><code>['dashboard']</code></td>
</tr>
<tr>
<td><code>app/layout.js</code></td>
<td><code>/dashboard/settings</code></td>
<td><code>['dashboard', 'settings']</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard</code></td>
<td><code>[]</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard/settings</code></td>
<td><code>['settings']</code></td>
</tr>
</tbody></table>
<p>catch-all 경로 (<code>[...slug]</code>)의 경우, 모든 일치 경로 세그먼트는 배열 내에서 단일 결합 문자열로 반환됩니다.</p>
<table>
<thead>
<tr>
<th>(주)디지</th>
<th>방문 URL</th>
<th>반환된 세그먼트</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/layout.js</code></td>
<td><code>/blog/a/b/c</code></td>
<td><code>['blog', 'a/b/c']</code></td>
</tr>
<tr>
<td><code>app/blog/layout.js</code></td>
<td><code>/blog/a/b/c</code></td>
<td><code>['a/b/c']</code></td>
</tr>
</tbody></table>
<h2 id="behavior">동작 방식</h2>
<h3 id="cache-components">캐시 컴포넌트</h3>
<p><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>이 활성화되면 <code>useSelectedLayoutSegments</code>는 <a href="https://react.dev/reference/react/Suspense">Suspense</a> 경계를 필요로 할 수 있습니다. 이것은 활성 세그먼트가 사전 렌더링 중에 해결 될 수 있는지 여부에 따라 다릅니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>과 정적 경로와 경로: 동적 임펄스를 포함한 모든 경로 세그먼트는 빌드 시간에 알려져 있습니다. 활성 세그먼트는 사전 렌더링 중에 해결 될 수 있으므로 <code>useSelectedLayoutSegments</code>는 서버에서 해결하고 <code>Suspense</code> 경계가 필요하지 않습니다.</li>
<li><code>generateStaticParams</code>에 의해 덮지 않는 동적 인 파라스가있는 루트 : 파라스는 요청 시간까지 알려지지 않은 낙하의 낙하입니다. 활성 세그먼트는 사전 렌더링 중에 해결 될 수 없습니다, 그래서 <code>useSelectedLayoutSegments</code> suspends. <code>Suspense</code> 경계에서 컴포넌트 (또는 부모)를 포장하여 그 fallback은 사전 렌더링 중 렌더링 될 수 있습니다. 그렇지 않으면 빌드가 실패합니다. <a href="#/docs/app/api-reference/functions/generate-static-params#all-paths-at-build-time">↗ fallback param</a></li>
</ul>
<p><code>useSelectedLayoutSegments</code> 호출하는 컴포넌트가 정적일 때에도 적용됩니다. 예를 들어, 앰버 텀 컴포넌트는 알 수없는 동적 인 파라 텀이 있는 아래의 모든 페이지에 부모 레이아웃 suspends에서 렌더링. 레이아웃의 나머지를 유지하려면 <code>useSelectedLayoutSegments</code> (또는 부모)를 호출하는 컴포넌트를 가을 뒤로 훔쳐.</p>
<p>다음을 참조하십시오.js는 전체 고정 옵션 및 거래 오프에 대한 Suspense 외부 클라이언트 컴포넌트의 URL 데이터를 보여줍니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-client-hook">↗ Next.js encountered URL data in a Client Component outside of Suspense</a></p>
<h2 id="version-history">버전 기록</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.0.0</code></td>
<td><code>useSelectedLayoutSegments</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>useSelectedLayoutSegments</code> is a <strong>Client Component</strong> hook that lets you read the active route segments <strong>below</strong> the Layout it is called from.</p>
<p>It is useful for creating UI in parent Layouts that need knowledge of active child segments such as breadcrumbs.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useSelectedLayoutSegments } from 'next/navigation'

export default function ExampleClientComponent() {
  const segments = useSelectedLayoutSegments()

  return (
    &lt;ul&gt;
      {segments.map((segment, index) =&gt; (
        &lt;li key={index}&gt;{segment}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useSelectedLayoutSegments } from 'next/navigation'

export default function ExampleClientComponent() {
  const segments = useSelectedLayoutSegments()

  return (
    &lt;ul&gt;
      {segments.map((segment, index) =&gt; (
        &lt;li key={index}&gt;{segment}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Since <code>useSelectedLayoutSegments</code> is a <a href="#/docs/app/getting-started/server-and-client-components">Client Component</a> hook, and Layouts are <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> by default, <code>useSelectedLayoutSegments</code> is usually called via a Client Component that is imported into a Layout.</li>
<li>The returned segments include <a href="#/docs/app/api-reference/file-conventions/route-groups">Route Groups</a>, which you might not want to be included in your UI. You can use the <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter"><code>filter</code></a> array method to remove items that start with a bracket.</li>
<li>For <a href="#/docs/app/api-reference/file-conventions/dynamic-routes#catch-all-segments">catch-all</a> routes, the matched segments are returned as a single joined string within the array. For example, given <code>app/blog/[...slug]/page.js</code>, calling from <code>app/layout.js</code> when visiting <code>/blog/a/b/c</code> returns <code>['blog', 'a/b/c']</code>, not <code>['blog', 'a', 'b', 'c']</code>.</li>
</ul>
</blockquote>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>const segments = useSelectedLayoutSegments(parallelRouteKey?: string)</code></pre>
<p><code>useSelectedLayoutSegments</code> <em>optionally</em> accepts a <a href="#/docs/app/api-reference/file-conventions/parallel-routes#with-useselectedlayoutsegments"><code>parallelRouteKey</code></a>, which allows you to read the active route segment within that slot.</p>
<h2 id="returns">Returns</h2>
<p><code>useSelectedLayoutSegments</code> returns an array of strings containing the active segments one level down from the layout the hook was called from. Or an empty array if none exist.</p>
<p>For example, given the Layouts and URLs below, the returned segments would be:</p>
<table>
<thead>
<tr>
<th>Layout</th>
<th>Visited URL</th>
<th>Returned Segments</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/layout.js</code></td>
<td><code>/</code></td>
<td><code>[]</code></td>
</tr>
<tr>
<td><code>app/layout.js</code></td>
<td><code>/dashboard</code></td>
<td><code>['dashboard']</code></td>
</tr>
<tr>
<td><code>app/layout.js</code></td>
<td><code>/dashboard/settings</code></td>
<td><code>['dashboard', 'settings']</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard</code></td>
<td><code>[]</code></td>
</tr>
<tr>
<td><code>app/dashboard/layout.js</code></td>
<td><code>/dashboard/settings</code></td>
<td><code>['settings']</code></td>
</tr>
</tbody></table>
<p>For catch-all routes (<code>[...slug]</code>), all matched path segments are returned as a single joined string within the array:</p>
<table>
<thead>
<tr>
<th>Layout</th>
<th>Visited URL</th>
<th>Returned Segments</th>
</tr>
</thead>
<tbody><tr>
<td><code>app/layout.js</code></td>
<td><code>/blog/a/b/c</code></td>
<td><code>['blog', 'a/b/c']</code></td>
</tr>
<tr>
<td><code>app/blog/layout.js</code></td>
<td><code>/blog/a/b/c</code></td>
<td><code>['a/b/c']</code></td>
</tr>
</tbody></table>
<h2 id="behavior">Behavior</h2>
<h3 id="cache-components">Cache Components</h3>
<p>When <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> is enabled, <code>useSelectedLayoutSegments</code> may require a <a href="https://react.dev/reference/react/Suspense"><code>Suspense</code></a> boundary. This depends on whether the active segments can be resolved during prerendering.</p>
<ul>
<li><strong>Static routes and routes with <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a></strong>: every route segment, including dynamic params, is known at build time. The active segments can be resolved during prerendering, so <code>useSelectedLayoutSegments</code> resolves on the server and no <code>Suspense</code> boundary is required.</li>
<li><strong>Routes with dynamic params not covered by <code>generateStaticParams</code></strong>: the param is a <a href="#/docs/app/api-reference/functions/generate-static-params#all-paths-at-build-time">fallback param</a> that is not known until request time. The active segments cannot be resolved during prerendering, so <code>useSelectedLayoutSegments</code> suspends. Wrap the component (or a parent) in a <code>Suspense</code> boundary so its fallback can be rendered during prerendering; otherwise, the build fails.</li>
</ul>
<p>This applies even when the component that calls <code>useSelectedLayoutSegments</code> is itself static. For example, a breadcrumb component rendered in a parent layout suspends on any page below it that has an unknown dynamic param. To keep the rest of the layout prerendered, wrap the component that calls <code>useSelectedLayoutSegments</code> (or a parent) in a <code>Suspense</code> boundary with a fallback.</p>
<p>See <a href="https://nextjs.org/docs/messages/blocking-prerender-client-hook">Next.js encountered URL data in a Client Component outside of Suspense</a> for full fix options and trade-offs.</p>
<h2 id="version-history">Version History</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v13.0.0</code></td>
<td><code>useSelectedLayoutSegments</code> introduced.</td>
</tr>
</tbody></table>
`
})

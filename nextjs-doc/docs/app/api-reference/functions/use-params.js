registerDocument("/docs/app/api-reference/functions/use-params", {
  ko: `<p><code>useParams</code>은 현재 URL에 의해 채워진 루트의 동적 퍼머를 읽을 수 있도록 클라이언트 컴포넌트 후크입니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic params</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useParams } from 'next/navigation'

export default function ExampleClientComponent() {
  const params = useParams&lt;{ tag: string; item: string }&gt;()

  // Route -&gt; /shop/[tag]/[item]
  // URL -&gt; /shop/shoes/nike-air-max-97
  // \`params\` -&gt; { tag: 'shoes', item: 'nike-air-max-97' }
  console.log(params)

  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useParams } from 'next/navigation'

export default function ExampleClientComponent() {
  const params = useParams()

  // Route -&gt; /shop/[tag]/[item]
  // URL -&gt; /shop/shoes/nike-air-max-97
  // \`params\` -&gt; { tag: 'shoes', item: 'nike-air-max-97' }
  console.log(params)

  return '...'
}</code></pre>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>const params = useParams()</code></pre>
<p><code>useParams</code>은 어떤 매개 변수를 가지고 있지 않습니다.</p>
<h2 id="returns">반환값</h2>
<p><code>useParams</code>은 동적 매개 변수에 채워진 현재 경로의 객체를 반환합니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic parameters</a></p>
<ul>
<li>객체의 각 속성은 활성 동적 세그먼트입니다.</li>
<li>속성 이름은 세그먼트의 이름이며, 속성 값은 세그먼트가 채워진 것입니다.</li>
<li>속성 값은 동적 세그먼트의 유형에 따라 <code>string</code>의 <code>string</code> 또는 배열입니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ type of dynamic segment</a></li>
<li>경로가 동적 매개 변수가 없다면 <code>useParams</code>은 빈 객체를 반환합니다.</li>
<li>페이지 라우터에서 사용 된 경우 <code>useParams</code>은 라우터가 준비되면 위의 규칙을 따라 초기 렌더링 및 업데이트에 <code>null</code>를 반환합니다.</li>
</ul>
<p>예를 들어</p>
<table>
<thead>
<tr>
<th>경로</th>
<th>URL</th>
<th><code>useParams()</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/shop/page.js</code></td>
<td><code>/shop</code></td>
<td><code>{}</code></td>
</tr>
<tr>
<td><code>app/shop/[slug]/page.js</code></td>
<td><code>/shop/1</code></td>
<td><code>{ slug: '1' }</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ tag: '1', item: '2' }</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ slug: ['1', '2'] }</code></td>
</tr>
</tbody></table>
<h2 id="behavior">동작 방식</h2>
<h3 id="cache-components">캐시 컴포넌트</h3>
<p><a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>이 활성화되면 <code>useParams</code>는 <a href="https://react.dev/reference/react/Suspense">Suspense</a> 경계를 요구할 수 있습니다. 이것은 임계인이 우선적으로 해결될 수 있는지 여부에 따라 다릅니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>과 정적 경로와 경로: 각 동적 파라m은 빌드 시간에 알려져 있습니다. <code>useParams</code>는 서버에서 해결하고 <code>Suspense</code> 경계가 필요하지 않습니다.</li>
<li><code>generateStaticParams</code>에 의해 덮지 않는 동적 인 파라스가있는 루트 : 기적은 요청 시간까지 알려지지 않습니다. <code>useParams</code> 스펜드. <code>Suspense</code> 경계에서 컴포넌트 (또는 부모)를 포장하여 그 fallback은 사전 렌더링 중 렌더링 될 수 있습니다. 그렇지 않으면 빌드가 실패합니다.</li>
</ul>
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
<td><code>v13.3.0</code></td>
<td><code>useParams</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>useParams</code> is a <strong>Client Component</strong> hook that lets you read a route's <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic params</a> filled in by the current URL.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

import { useParams } from 'next/navigation'

export default function ExampleClientComponent() {
  const params = useParams&lt;{ tag: string; item: string }&gt;()

  // Route -&gt; /shop/[tag]/[item]
  // URL -&gt; /shop/shoes/nike-air-max-97
  // \`params\` -&gt; { tag: 'shoes', item: 'nike-air-max-97' }
  console.log(params)

  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

import { useParams } from 'next/navigation'

export default function ExampleClientComponent() {
  const params = useParams()

  // Route -&gt; /shop/[tag]/[item]
  // URL -&gt; /shop/shoes/nike-air-max-97
  // \`params\` -&gt; { tag: 'shoes', item: 'nike-air-max-97' }
  console.log(params)

  return '...'
}</code></pre>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>const params = useParams()</code></pre>
<p><code>useParams</code> does not take any parameters.</p>
<h2 id="returns">Returns</h2>
<p><code>useParams</code> returns an object containing the current route's filled in <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic parameters</a>.</p>
<ul>
<li>Each property in the object is an active dynamic segment.</li>
<li>The properties name is the segment's name, and the properties value is what the segment is filled in with.</li>
<li>The properties value will either be a <code>string</code> or array of <code>string</code>'s depending on the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">type of dynamic segment</a>.</li>
<li>If the route contains no dynamic parameters, <code>useParams</code> returns an empty object.</li>
<li>If used in Pages Router, <code>useParams</code> will return <code>null</code> on the initial render and updates with properties following the rules above once the router is ready.</li>
</ul>
<p>For example:</p>
<table>
<thead>
<tr>
<th>Route</th>
<th>URL</th>
<th><code>useParams()</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/shop/page.js</code></td>
<td><code>/shop</code></td>
<td><code>{}</code></td>
</tr>
<tr>
<td><code>app/shop/[slug]/page.js</code></td>
<td><code>/shop/1</code></td>
<td><code>{ slug: '1' }</code></td>
</tr>
<tr>
<td><code>app/shop/[tag]/[item]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ tag: '1', item: '2' }</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ slug: ['1', '2'] }</code></td>
</tr>
</tbody></table>
<h2 id="behavior">Behavior</h2>
<h3 id="cache-components">Cache Components</h3>
<p>When <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a> is enabled, <code>useParams</code> may require a <a href="https://react.dev/reference/react/Suspense"><code>Suspense</code></a> boundary. This depends on whether the params can be resolved during prerendering.</p>
<ul>
<li><strong>Static routes and routes with <a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a></strong>: every dynamic param is known at build time. <code>useParams</code> resolves on the server and no <code>Suspense</code> boundary is required.</li>
<li><strong>Routes with dynamic params not covered by <code>generateStaticParams</code></strong>: the param is not known until request time. <code>useParams</code> suspends. Wrap the component (or a parent) in a <code>Suspense</code> boundary so its fallback can be rendered during prerendering; otherwise, the build fails.</li>
</ul>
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
<td><code>v13.3.0</code></td>
<td><code>useParams</code> introduced.</td>
</tr>
</tbody></table>
`
})

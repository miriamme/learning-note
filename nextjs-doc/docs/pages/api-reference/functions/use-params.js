registerDocument("/docs/pages/api-reference/functions/use-params", {
  ko: `<p><code>useParams</code>은 현재 URL에 의해 채워진 경로의 역동적인 퍼짐을 읽을 수 있는 걸이입니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ dynamic params</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/shop/[slug].tsx"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams&lt;{ slug: string }&gt;()

  if (!params) {
    // Render fallback UI while params are not yet available
    return null
  }

  // Route -&gt; /shop/[slug]
  // URL -&gt; /shop/shoes
  // \`params\` -&gt; { slug: 'shoes' }
  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/shop/[slug].js"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams()

  if (!params) {
    // Render fallback UI while params are not yet available
    return null
  }

  // Route -&gt; /shop/[slug]
  // URL -&gt; /shop/shoes
  // \`params\` -&gt; { slug: 'shoes' }
  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}</code></pre>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>const params = useParams()</code></pre>
<p><code>useParams</code>은 어떤 매개 변수를 가지고 있지 않습니다.</p>
<h2 id="returns">반환값</h2>
<p><code>useParams</code>는 동적 매개 변수 또는 <code>null</code>에 채워진 현재의 경로의 객체를 반환합니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ dynamic parameters</a> <a href="#/docs/pages/api-reference/functions/use-params#behavior-during-prerendering">↗ prerendering</a></p>
<ul>
<li>객체의 각 속성은 활성 동적 세그먼트입니다.</li>
<li>속성 이름은 세그먼트의 이름이며, 속성 값은 세그먼트가 채워진 것입니다.</li>
<li>속성 값은 동적 세그먼트의 유형에 따라 <code>string</code> 또는 문자열 배열이 될 것입니다. <a href="#/docs/pages/building-your-application/routing/dynamic-routes">↗ type of dynamic segment</a></li>
<li>경로가 동적 매개 변수가 없다면 <code>useParams</code>은 빈 객체를 반환합니다.</li>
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
<td><code>pages/shop/page.js</code></td>
<td><code>/shop</code></td>
<td><code>{}</code></td>
</tr>
<tr>
<td><code>pages/shop/[slug].js</code></td>
<td><code>/shop/1</code></td>
<td><code>{ slug: '1' }</code></td>
</tr>
<tr>
<td><code>pages/shop/[tag]/[item].js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ tag: '1', item: '2' }</code></td>
</tr>
<tr>
<td><code>pages/shop/[...slug].js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ slug: ['1', '2'] }</code></td>
</tr>
</tbody></table>
<blockquote>
<p>알아 두기</p>
<p><code>useParams</code>은 <a href="https://react.dev/learn#using-hooks">React Hook</a>이며 클래스와 함께 사용할 수 없습니다.</p>
</blockquote>
<h2 id="behavior">동작 방식</h2>
<h3 id="behavior-during-prerendering">Behavior를 우선 순위에</h3>
<p>기본적으로 최적화된 페이지의 경우 <code>useParams</code>은 초기 렌더링에서 <code>null</code>를 반환합니다. 하이드레이션 후, 라우터가 준비되면 실제 패러ms로 값을 업데이트합니다. <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">↗ statically optimized</a></p>
<p>이 파라스가 동적 경로에 대한 정적 발생시 알려지지 못하기 때문에.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/shop/[slug].tsx"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams&lt;{ slug: string }&gt;()

  if (!params) {
    // Return a fallback UI while params are loading
    // This prevents hydration mismatches
    return &lt;ShopPageSkeleton /&gt;
  }

  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/shop/[slug].js"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams()

  if (!params) {
    // Return a fallback UI while params are loading
    // This prevents hydration mismatches
    return &lt;ShopPageSkeleton /&gt;
  }

  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}</code></pre>
<h3 id="using-with-getserversideprops"><code>getServerSideProps</code> 사용</h3>
<p><a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a>을 사용할 때, 페이지는 각 요청에 서버 렌더링되며 <code>useParams</code>는 즉시 실제 퍼레이드를 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/shop/[slug].tsx"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams&lt;{ slug: string }&gt;()

  // With getServerSideProps, this fallback is never rendered because
  // params is always available on the server. However, keeping
  // the fallback allows this component to be reused on other pages
  // that may not use getServerSideProps.
  if (!params) {
    return null
  }

  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}

export async function getServerSideProps() {
  return { props: {} }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/shop/[slug].js"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams()

  // With getServerSideProps, this fallback is never rendered because
  // params is always available on the server. However, keeping
  // the fallback allows this component to be reused on other pages
  // that may not use getServerSideProps.
  if (!params) {
    return null
  }

  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}

export async function getServerSideProps() {
  return { props: {} }
}</code></pre>
<h3 id="comparison-with-routerquery"><code>router.query</code>과 비교</h3>
<p><code>useParams</code>은 동적 경로 매개 변수를 반환합니다. <a href="#/docs/pages/api-reference/functions/use-router#router-object">router.query</a>는 <code>useRouter</code>에서 동적 매개 변수와 쿼리 문자열 매개 변수를 모두 포함합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/shop/[slug].tsx"'><code>import { useRouter } from 'next/router'
import { useParams } from 'next/navigation'

export default function ShopPage() {
  const router = useRouter()
  const params = useParams()

  // URL -&gt; /shop/shoes?color=red

  // router.query -&gt; { slug: 'shoes', color: 'red' }
  // params -&gt; { slug: 'shoes' }

  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/shop/[slug].js"'><code>import { useRouter } from 'next/router'
import { useParams } from 'next/navigation'

export default function ShopPage() {
  const router = useRouter()
  const params = useParams()

  // URL -&gt; /shop/shoes?color=red

  // router.query -&gt; { slug: 'shoes', color: 'red' }
  // params -&gt; { slug: 'shoes' }

  // ...
}</code></pre>
<h2 id="examples">예제</h2>
<h3 id="sharing-components-with-app-router">App Router와 공유 컴포넌트</h3>
<p><code>useParams</code> 에서 <code>next/navigation</code> 모두에서 작동 페이지 라우터와 앱 라우터. 이것은 당신이 공유 컴포넌트를 만들 수 있습니다 컨텍스트:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/breadcrumb.tsx"'><code>import { useParams } from 'next/navigation'

// This component works in both pages/ and app/
export function Breadcrumb() {
  const params = useParams&lt;{ slug: string }&gt;()

  if (!params) {
    // Fallback for Pages Router during prerendering
    return &lt;nav&gt;Home / ...&lt;/nav&gt;
  }

  return &lt;nav&gt;Home / {params.slug}&lt;/nav&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/breadcrumb.js"'><code>import { useParams } from 'next/navigation'

// This component works in both pages/ and app/
export function Breadcrumb() {
  const params = useParams()

  if (!params) {
    // Fallback for Pages Router during prerendering
    return &lt;nav&gt;Home / ...&lt;/nav&gt;
  }

  return &lt;nav&gt;Home / {params.slug}&lt;/nav&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>앱 라우터에서이 컴포넌트을 사용할 때 <code>useParams</code>은 <code>null</code>를 반환하지 않습니다. 그래서 가을 분기는 렌더링되지 않습니다.</p>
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
<td><code>v13.3.0</code></td>
<td><code>useParams</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>useParams</code> is a hook that lets you read a route's <a href="#/docs/pages/building-your-application/routing/dynamic-routes">dynamic params</a> filled in by the current URL.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/shop/[slug].tsx"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams&lt;{ slug: string }&gt;()

  if (!params) {
    // Render fallback UI while params are not yet available
    return null
  }

  // Route -&gt; /shop/[slug]
  // URL -&gt; /shop/shoes
  // \`params\` -&gt; { slug: 'shoes' }
  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/shop/[slug].js"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams()

  if (!params) {
    // Render fallback UI while params are not yet available
    return null
  }

  // Route -&gt; /shop/[slug]
  // URL -&gt; /shop/shoes
  // \`params\` -&gt; { slug: 'shoes' }
  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}</code></pre>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>const params = useParams()</code></pre>
<p><code>useParams</code> does not take any parameters.</p>
<h2 id="returns">Returns</h2>
<p><code>useParams</code> returns an object containing the current route's filled in <a href="#/docs/pages/building-your-application/routing/dynamic-routes">dynamic parameters</a>, or <code>null</code> during <a href="#/docs/pages/api-reference/functions/use-params#behavior-during-prerendering">prerendering</a>.</p>
<ul>
<li>Each property in the object is an active dynamic segment.</li>
<li>The property name is the segment's name, and the property value is what the segment is filled in with.</li>
<li>The property value will either be a <code>string</code> or array of <code>string</code>s depending on the <a href="#/docs/pages/building-your-application/routing/dynamic-routes">type of dynamic segment</a>.</li>
<li>If the route contains no dynamic parameters, <code>useParams</code> returns an empty object.</li>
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
<td><code>pages/shop/page.js</code></td>
<td><code>/shop</code></td>
<td><code>{}</code></td>
</tr>
<tr>
<td><code>pages/shop/[slug].js</code></td>
<td><code>/shop/1</code></td>
<td><code>{ slug: '1' }</code></td>
</tr>
<tr>
<td><code>pages/shop/[tag]/[item].js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ tag: '1', item: '2' }</code></td>
</tr>
<tr>
<td><code>pages/shop/[...slug].js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>{ slug: ['1', '2'] }</code></td>
</tr>
</tbody></table>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>useParams</code> is a <a href="https://react.dev/learn#using-hooks">React Hook</a> and cannot be used with classes.</p>
</blockquote>
<h2 id="behavior">Behavior</h2>
<h3 id="behavior-during-prerendering">Behavior during prerendering</h3>
<p>For pages that are <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">statically optimized</a>, <code>useParams</code> will return <code>null</code> on the initial render. After hydration, the value will be updated to the actual params once the router is ready.</p>
<p>This is because params cannot be known during static generation for dynamic routes.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/shop/[slug].tsx"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams&lt;{ slug: string }&gt;()

  if (!params) {
    // Return a fallback UI while params are loading
    // This prevents hydration mismatches
    return &lt;ShopPageSkeleton /&gt;
  }

  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/shop/[slug].js"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams()

  if (!params) {
    // Return a fallback UI while params are loading
    // This prevents hydration mismatches
    return &lt;ShopPageSkeleton /&gt;
  }

  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}</code></pre>
<h3 id="using-with-getserversideprops">Using with <code>getServerSideProps</code></h3>
<p>When using <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a>, the page is server-rendered on each request and <code>useParams</code> will return the actual params immediately:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/shop/[slug].tsx"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams&lt;{ slug: string }&gt;()

  // With getServerSideProps, this fallback is never rendered because
  // params is always available on the server. However, keeping
  // the fallback allows this component to be reused on other pages
  // that may not use getServerSideProps.
  if (!params) {
    return null
  }

  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}

export async function getServerSideProps() {
  return { props: {} }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/shop/[slug].js"'><code>import { useParams } from 'next/navigation'

export default function ShopPage() {
  const params = useParams()

  // With getServerSideProps, this fallback is never rendered because
  // params is always available on the server. However, keeping
  // the fallback allows this component to be reused on other pages
  // that may not use getServerSideProps.
  if (!params) {
    return null
  }

  return &lt;&gt;Shop: {params.slug}&lt;/&gt;
}

export async function getServerSideProps() {
  return { props: {} }
}</code></pre>
<h3 id="comparison-with-routerquery">Comparison with <code>router.query</code></h3>
<p><code>useParams</code> only returns the dynamic route parameters, whereas <a href="#/docs/pages/api-reference/functions/use-router#router-object"><code>router.query</code></a> from <code>useRouter</code> includes both dynamic parameters and query string parameters.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/shop/[slug].tsx"'><code>import { useRouter } from 'next/router'
import { useParams } from 'next/navigation'

export default function ShopPage() {
  const router = useRouter()
  const params = useParams()

  // URL -&gt; /shop/shoes?color=red

  // router.query -&gt; { slug: 'shoes', color: 'red' }
  // params -&gt; { slug: 'shoes' }

  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/shop/[slug].js"'><code>import { useRouter } from 'next/router'
import { useParams } from 'next/navigation'

export default function ShopPage() {
  const router = useRouter()
  const params = useParams()

  // URL -&gt; /shop/shoes?color=red

  // router.query -&gt; { slug: 'shoes', color: 'red' }
  // params -&gt; { slug: 'shoes' }

  // ...
}</code></pre>
<h2 id="examples">Examples</h2>
<h3 id="sharing-components-with-app-router">Sharing components with App Router</h3>
<p><code>useParams</code> from <code>next/navigation</code> works in both the Pages Router and App Router. This allows you to create shared components that work in either context:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/breadcrumb.tsx"'><code>import { useParams } from 'next/navigation'

// This component works in both pages/ and app/
export function Breadcrumb() {
  const params = useParams&lt;{ slug: string }&gt;()

  if (!params) {
    // Fallback for Pages Router during prerendering
    return &lt;nav&gt;Home / ...&lt;/nav&gt;
  }

  return &lt;nav&gt;Home / {params.slug}&lt;/nav&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/breadcrumb.js"'><code>import { useParams } from 'next/navigation'

// This component works in both pages/ and app/
export function Breadcrumb() {
  const params = useParams()

  if (!params) {
    // Fallback for Pages Router during prerendering
    return &lt;nav&gt;Home / ...&lt;/nav&gt;
  }

  return &lt;nav&gt;Home / {params.slug}&lt;/nav&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When using this component in the App Router, <code>useParams</code> never returns <code>null</code>, so the fallback branch will not be rendered.</p>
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
<td><code>v13.3.0</code></td>
<td><code>useParams</code> introduced.</td>
</tr>
</tbody></table>
`
})

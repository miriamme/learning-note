registerDocument("/docs/pages/api-reference/functions/use-search-params", {
  ko: `<p><code>useSearchParams</code>은 현재 URL의 쿼리 문자열을 읽을 수있는 후크입니다.</p>
<p><code>useSearchParams</code>는 <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams">URLSearchParams</a> 인터페이스의 읽기 전용 버전을 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/dashboard.tsx"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Render fallback UI while search params are not yet available
    return null
  }

  const search = searchParams.get('search')

  // URL -&gt; \`/dashboard?search=my-project\`
  // \`search\` -&gt; 'my-project'
  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/dashboard.js"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Render fallback UI while search params are not yet available
    return null
  }

  const search = searchParams.get('search')

  // URL -&gt; \`/dashboard?search=my-project\`
  // \`search\` -&gt; 'my-project'
  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>const searchParams = useSearchParams()</code></pre>
<p><code>useSearchParams</code>은 어떤 매개 변수를 가지고 있지 않습니다.</p>
<h2 id="returns">반환값</h2>
<p><code>useSearchParams</code>는 <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams">URLSearchParams</a> 인터페이스의 읽기 전용 버전을 반환, 또는 <code>null</code> 사전 렌더링 중. <a href="#/docs/pages/api-reference/functions/use-search-params#behavior-during-prerendering">↗ prerendering</a></p>
<p>인터페이스에는 URL의 쿼리 문자열을 읽는 유틸리티 방법이 포함되어 있습니다.</p>
<ul>
<li><p><a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/get">URLSearchParams.get()</a>: 검색 매개 변수와 관련된 첫 번째 값을 반환합니다. 예를 들어:</p>
<table>
<thead>
<tr>
<th>URL</th>
<th><code>searchParams.get("a")</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>/dashboard?a=1</code></td>
<td><code>'1'</code></td>
</tr>
<tr>
<td><code>/dashboard?a=</code></td>
<td><code>''</code></td>
</tr>
<tr>
<td><code>/dashboard?b=3</code></td>
<td><code>null</code></td>
</tr>
<tr>
<td><code>/dashboard?a=1&amp;a=2</code></td>
<td><code>'1'</code> - 모든 값을 얻기 위해 <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/getAll">getAll()</a>를 사용합니다.</td>
</tr>
</tbody></table>
</li>
<li><p><a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/has">URLSearchParams.has()</a>: 주어진 매개변수가 존재하는 경우에 나타내는 불린값을 돌려보냅니다. 예를 들면:</p>
<table>
<thead>
<tr>
<th>URL</th>
<th><code>searchParams.has("a")</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>/dashboard?a=1</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>/dashboard?b=3</code></td>
<td><code>false</code></td>
</tr>
</tbody></table>
</li>
<li><p><a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/getAll">getAll()</a>, <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/keys">keys()</a>, <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/values">values()</a>, <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/entries">entries()</a>, <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/forEach">forEach()</a>, <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/toString">toString()</a>을 포함한 <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams">URLSearchParams</a>의 다른 읽기 전용 방법에 대해 자세히 알아보세요.</p>
</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>useSearchParams</code>은 <a href="https://react.dev/learn#using-hooks">React Hook</a>이며 클래스와 함께 사용할 수 없습니다.</p>
</blockquote>
<h2 id="behavior">동작 방식</h2>
<h3 id="behavior-during-prerendering">Behavior를 우선 순위에</h3>
<p>스테이터스 최적화된 페이지(<code>getServerSideProps</code>)를 위해 <code>useSearchParams</code>는 <code>null</code>를 사전 렌더링하는 동안 반환합니다. 하이드레이션 후, 실제 검색 퍼짐에 따라 값을 업데이트합니다. <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">↗ statically optimized</a></p>
<p>이 때문에 검색은 정적 발생시 알려지지 않아 요청에 따라 달라집니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/dashboard.tsx"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Return a fallback UI while search params are loading
    // This prevents hydration mismatches
    return &lt;DashboardSkeleton /&gt;
  }

  const search = searchParams.get('search')

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/dashboard.js"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Return a fallback UI while search params are loading
    // This prevents hydration mismatches
    return &lt;DashboardSkeleton /&gt;
  }

  const search = searchParams.get('search')

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<h3 id="using-with-getserversideprops"><code>getServerSideProps</code> 사용</h3>
<p><a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props">getServerSideProps</a>을 사용할 때, 페이지는 각 요청에 서버 렌더링되며 <code>useSearchParams</code>는 즉시 실제 검색 매개 변수를 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/dashboard.tsx"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  // With getServerSideProps, this fallback is never rendered because
  // searchParams is always available on the server. However, keeping
  // the fallback allows this component to be reused on other pages
  // that may not use getServerSideProps.
  if (!searchParams) {
    return null
  }

  const search = searchParams.get('search')

  return &lt;&gt;Search: {search}&lt;/&gt;
}

export async function getServerSideProps() {
  return { props: {} }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/dashboard.js"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  // With getServerSideProps, this fallback is never rendered because
  // searchParams is always available on the server. However, keeping
  // the fallback allows this component to be reused on other pages
  // that may not use getServerSideProps.
  if (!searchParams) {
    return null
  }

  const search = searchParams.get('search')

  return &lt;&gt;Search: {search}&lt;/&gt;
}

export async function getServerSideProps() {
  return { props: {} }
}</code></pre>
<h2 id="examples">예제</h2>
<h3 id="updating-search-params">관련 검색</h3>
<p>검색 params를 업데이트하려면 <a href="#/docs/pages/api-reference/functions/use-router">useRouter</a> 후크를 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/dashboard.tsx"'><code>import { useRouter } from 'next/router'
import { useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

export default function Dashboard() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (name: string, value: string) =&gt; {
      const params = new URLSearchParams(searchParams?.toString())
      params.set(name, value)
      return params.toString()
    },
    [searchParams]
  )

  if (!searchParams) {
    return null
  }

  return (
    &lt;&gt;
      &lt;p&gt;Sort By&lt;/p&gt;
      &lt;button
        onClick={() =&gt; {
          router.push(router.pathname + '?' + createQueryString('sort', 'asc'))
        }}
      &gt;
        ASC
      &lt;/button&gt;
      &lt;button
        onClick={() =&gt; {
          router.push(router.pathname + '?' + createQueryString('sort', 'desc'))
        }}
      &gt;
        DESC
      &lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/dashboard.js"'><code>import { useRouter } from 'next/router'
import { useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

export default function Dashboard() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (name, value) =&gt; {
      const params = new URLSearchParams(searchParams?.toString())
      params.set(name, value)
      return params.toString()
    },
    [searchParams]
  )

  if (!searchParams) {
    return null
  }

  return (
    &lt;&gt;
      &lt;p&gt;Sort By&lt;/p&gt;
      &lt;button
        onClick={() =&gt; {
          router.push(router.pathname + '?' + createQueryString('sort', 'asc'))
        }}
      &gt;
        ASC
      &lt;/button&gt;
      &lt;button
        onClick={() =&gt; {
          router.push(router.pathname + '?' + createQueryString('sort', 'desc'))
        }}
      &gt;
        DESC
      &lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="sharing-components-with-app-router">App Router와 공유 컴포넌트</h3>
<p><code>useSearchParams</code> 에서 <code>next/navigation</code> 모두에서 작동 페이지 라우터와 앱 라우터. 이것은 당신이 공유 컴포넌트를 만들 수 있습니다 컨텍스트:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/search-bar.tsx"'><code>import { useSearchParams } from 'next/navigation'

// This component works in both pages/ and app/
export function SearchBar() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Fallback for Pages Router during prerendering
    return &lt;input defaultValue="" placeholder="Search..." /&gt;
  }

  const search = searchParams.get('search') ?? ''

  return &lt;input defaultValue={search} placeholder="Search..." /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/search-bar.js"'><code>import { useSearchParams } from 'next/navigation'

// This component works in both pages/ and app/
export function SearchBar() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Fallback for Pages Router during prerendering
    return &lt;input defaultValue="" placeholder="Search..." /&gt;
  }

  const search = searchParams.get('search') ?? ''

  return &lt;input defaultValue={search} placeholder="Search..." /&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>App Router의 이 컴포넌트을 사용할 때, 사전 렌더링 지원을위한 <code>&lt;Suspense&gt;</code> 경계에서 포장하십시오. <a href="#/docs/app/api-reference/functions/use-search-params#prerendering">↗ prerendering</a></p>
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
<td><code>v13.0.0</code></td>
<td><code>useSearchParams</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>useSearchParams</code> is a hook that lets you read the current URL's <strong>query string</strong>.</p>
<p><code>useSearchParams</code> returns a <strong>read-only</strong> version of the <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams"><code>URLSearchParams</code></a> interface.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/dashboard.tsx"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Render fallback UI while search params are not yet available
    return null
  }

  const search = searchParams.get('search')

  // URL -&gt; \`/dashboard?search=my-project\`
  // \`search\` -&gt; 'my-project'
  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/dashboard.js"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Render fallback UI while search params are not yet available
    return null
  }

  const search = searchParams.get('search')

  // URL -&gt; \`/dashboard?search=my-project\`
  // \`search\` -&gt; 'my-project'
  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>const searchParams = useSearchParams()</code></pre>
<p><code>useSearchParams</code> does not take any parameters.</p>
<h2 id="returns">Returns</h2>
<p><code>useSearchParams</code> returns a <strong>read-only</strong> version of the <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams"><code>URLSearchParams</code></a> interface, or <code>null</code> during <a href="#/docs/pages/api-reference/functions/use-search-params#behavior-during-prerendering">prerendering</a>.</p>
<p>The interface includes utility methods for reading the URL's query string:</p>
<ul>
<li><p><a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/get"><code>URLSearchParams.get()</code></a>: Returns the first value associated with the search parameter. For example:</p>
<table>
<thead>
<tr>
<th>URL</th>
<th><code>searchParams.get("a")</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>/dashboard?a=1</code></td>
<td><code>'1'</code></td>
</tr>
<tr>
<td><code>/dashboard?a=</code></td>
<td><code>''</code></td>
</tr>
<tr>
<td><code>/dashboard?b=3</code></td>
<td><code>null</code></td>
</tr>
<tr>
<td><code>/dashboard?a=1&amp;a=2</code></td>
<td><code>'1'</code> <em>- use <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/getAll"><code>getAll()</code></a> to get all values</em></td>
</tr>
</tbody></table>
</li>
<li><p><a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/has"><code>URLSearchParams.has()</code></a>: Returns a boolean value indicating if the given parameter exists. For example:</p>
<table>
<thead>
<tr>
<th>URL</th>
<th><code>searchParams.has("a")</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>/dashboard?a=1</code></td>
<td><code>true</code></td>
</tr>
<tr>
<td><code>/dashboard?b=3</code></td>
<td><code>false</code></td>
</tr>
</tbody></table>
</li>
<li><p>Learn more about other <strong>read-only</strong> methods of <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams"><code>URLSearchParams</code></a>, including the <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/getAll"><code>getAll()</code></a>, <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/keys"><code>keys()</code></a>, <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/values"><code>values()</code></a>, <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/entries"><code>entries()</code></a>, <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/forEach"><code>forEach()</code></a>, and <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams/toString"><code>toString()</code></a>.</p>
</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>useSearchParams</code> is a <a href="https://react.dev/learn#using-hooks">React Hook</a> and cannot be used with classes.</p>
</blockquote>
<h2 id="behavior">Behavior</h2>
<h3 id="behavior-during-prerendering">Behavior during prerendering</h3>
<p>For pages that are <a href="#/docs/pages/building-your-application/rendering/automatic-static-optimization">statically optimized</a> (not using <code>getServerSideProps</code>), <code>useSearchParams</code> will return <code>null</code> during prerendering. After hydration, the value will be updated to the actual search params.</p>
<p>This is because search params cannot be known during static generation as they depend on the request.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/dashboard.tsx"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Return a fallback UI while search params are loading
    // This prevents hydration mismatches
    return &lt;DashboardSkeleton /&gt;
  }

  const search = searchParams.get('search')

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/dashboard.js"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Return a fallback UI while search params are loading
    // This prevents hydration mismatches
    return &lt;DashboardSkeleton /&gt;
  }

  const search = searchParams.get('search')

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<h3 id="using-with-getserversideprops">Using with <code>getServerSideProps</code></h3>
<p>When using <a href="#/docs/pages/building-your-application/data-fetching/get-server-side-props"><code>getServerSideProps</code></a>, the page is server-rendered on each request and <code>useSearchParams</code> will return the actual search params immediately:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/dashboard.tsx"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  // With getServerSideProps, this fallback is never rendered because
  // searchParams is always available on the server. However, keeping
  // the fallback allows this component to be reused on other pages
  // that may not use getServerSideProps.
  if (!searchParams) {
    return null
  }

  const search = searchParams.get('search')

  return &lt;&gt;Search: {search}&lt;/&gt;
}

export async function getServerSideProps() {
  return { props: {} }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/dashboard.js"'><code>import { useSearchParams } from 'next/navigation'

export default function Dashboard() {
  const searchParams = useSearchParams()

  // With getServerSideProps, this fallback is never rendered because
  // searchParams is always available on the server. However, keeping
  // the fallback allows this component to be reused on other pages
  // that may not use getServerSideProps.
  if (!searchParams) {
    return null
  }

  const search = searchParams.get('search')

  return &lt;&gt;Search: {search}&lt;/&gt;
}

export async function getServerSideProps() {
  return { props: {} }
}</code></pre>
<h2 id="examples">Examples</h2>
<h3 id="updating-search-params">Updating search params</h3>
<p>You can use the <a href="#/docs/pages/api-reference/functions/use-router"><code>useRouter</code></a> hook to update search params:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="pages/dashboard.tsx"'><code>import { useRouter } from 'next/router'
import { useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

export default function Dashboard() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (name: string, value: string) =&gt; {
      const params = new URLSearchParams(searchParams?.toString())
      params.set(name, value)
      return params.toString()
    },
    [searchParams]
  )

  if (!searchParams) {
    return null
  }

  return (
    &lt;&gt;
      &lt;p&gt;Sort By&lt;/p&gt;
      &lt;button
        onClick={() =&gt; {
          router.push(router.pathname + '?' + createQueryString('sort', 'asc'))
        }}
      &gt;
        ASC
      &lt;/button&gt;
      &lt;button
        onClick={() =&gt; {
          router.push(router.pathname + '?' + createQueryString('sort', 'desc'))
        }}
      &gt;
        DESC
      &lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="pages/dashboard.js"'><code>import { useRouter } from 'next/router'
import { useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

export default function Dashboard() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (name, value) =&gt; {
      const params = new URLSearchParams(searchParams?.toString())
      params.set(name, value)
      return params.toString()
    },
    [searchParams]
  )

  if (!searchParams) {
    return null
  }

  return (
    &lt;&gt;
      &lt;p&gt;Sort By&lt;/p&gt;
      &lt;button
        onClick={() =&gt; {
          router.push(router.pathname + '?' + createQueryString('sort', 'asc'))
        }}
      &gt;
        ASC
      &lt;/button&gt;
      &lt;button
        onClick={() =&gt; {
          router.push(router.pathname + '?' + createQueryString('sort', 'desc'))
        }}
      &gt;
        DESC
      &lt;/button&gt;
    &lt;/&gt;
  )
}</code></pre>
<h3 id="sharing-components-with-app-router">Sharing components with App Router</h3>
<p><code>useSearchParams</code> from <code>next/navigation</code> works in both the Pages Router and App Router. This allows you to create shared components that work in either context:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/search-bar.tsx"'><code>import { useSearchParams } from 'next/navigation'

// This component works in both pages/ and app/
export function SearchBar() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Fallback for Pages Router during prerendering
    return &lt;input defaultValue="" placeholder="Search..." /&gt;
  }

  const search = searchParams.get('search') ?? ''

  return &lt;input defaultValue={search} placeholder="Search..." /&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/search-bar.js"'><code>import { useSearchParams } from 'next/navigation'

// This component works in both pages/ and app/
export function SearchBar() {
  const searchParams = useSearchParams()

  if (!searchParams) {
    // Fallback for Pages Router during prerendering
    return &lt;input defaultValue="" placeholder="Search..." /&gt;
  }

  const search = searchParams.get('search') ?? ''

  return &lt;input defaultValue={search} placeholder="Search..." /&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When using this component in the App Router, wrap it in a <code>&lt;Suspense&gt;</code> boundary for <a href="#/docs/app/api-reference/functions/use-search-params#prerendering">prerendering</a> support.</p>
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
<td><code>v13.0.0</code></td>
<td><code>useSearchParams</code> introduced.</td>
</tr>
</tbody></table>
`
})

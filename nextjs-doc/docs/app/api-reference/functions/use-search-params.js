registerDocument("/docs/app/api-reference/functions/use-search-params", {
  ko: `<p><code>useSearchParams</code>은 현재 URL의 쿼리 문자열을 읽을 수 있도록 클라이언트 컴포넌트 후크입니다.</p>
<p><code>useSearchParams</code>는 <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams">URLSearchParams</a> 인터페이스의 읽기 전용 버전을 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/search-bar.tsx"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // URL -&gt; \`/dashboard?search=my-project\`
  // \`search\` -&gt; 'my-project'
  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/search-bar.js"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // URL -&gt; \`/dashboard?search=my-project\`
  // \`search\` -&gt; 'my-project'
  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>const searchParams = useSearchParams()</code></pre>
<p><code>useSearchParams</code>은 어떤 매개 변수를 가지고 있지 않습니다.</p>
<h2 id="returns">반환값</h2>
<p><code>useSearchParams</code>는 URL의 쿼리 문자열을 읽는 유틸리티 방법을 포함하는 <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams">URLSearchParams</a> 인터페이스의 읽기 전용 버전을 반환합니다.</p>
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
<ul>
<li><code>useSearchParams</code>은 클라이언트 컴포넌트 후크이며 Server 컴포넌트에서 지원되지 않고 부분 렌더링 중에 stale 값을 방지합니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Client Component</a> <a href="#/docs/app/getting-started/server-and-client-components">↗ 서버 컴포넌트</a> <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ partial rendering</a></li>
<li>검색 매개 변수를 기반으로 Server 컴포넌트에 데이터를 읽으려면 해당 페이지의 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams prop</a>을 읽는 것이 더 나은 옵션입니다. 그 페이지 내에서 모든 컴포넌트 (Server 또는 Client)에 props로 전달할 수 있습니다.</li>
<li><code>/pages</code> 디렉터리가 포함되면 <code>useSearchParams</code>는 <code>ReadonlyURLSearchParams | null</code>을 반환합니다. <code>null</code> 값은 검색 파라스가 <code>getServerSideProps</code>를 사용하지 않는 페이지의 사전 렌더링 중에 알려지지 못하는 경우 마이그레이션 중에 호환성이 적용됩니다.</li>
</ul>
</blockquote>
<h2 id="behavior">동작 방식</h2>
<h3 id="prerendering">Prerendering</h3>
<p><code>useSearchParams</code>을 호출하는 경로가 미리 렌더링되면 클라이언트 측 렌더링이 가장 가까운 <a href="#/docs/app/api-reference/file-conventions/loading#examples">Suspense 경계</a>까지 클라이언트 컴포넌트 트리가 발생할 것입니다. <a href="#/docs/app/glossary#prerendering">↗ prerendered</a></p>
<p><code>useSearchParams</code>을 사용하는 동적 부분이 클라이언트 측 렌더링 된 동안이 경로의 일부가 미리 렌더링 할 수 있습니다.</p>
<p>Cache 컴포넌트로, 경계는 경로의 나머지가 미리 렌더링 될 때 클라이언트 측 렌더링됩니다. 경로에 어떤 컴포넌트가 <a href="#/docs/app/api-reference/functions/cookies">cookies()</a>과 같은 요청 데이터를 읽으면 Next.js는 실제 검색 매개 변수를 사용하여 서버의 경계를 렌더링합니다. <code>sessionStorage</code>와 같은 브라우저 전용 API를 읽는 컴포넌트를 유지하려면 서버 렌더링에서 <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser">use(browser())</a> 대신 <code>useSearchParams</code> 경계에 의존합니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">↗ 캐시 컴포넌트</a></p>
<p><code>useSearchParams</code>을 <code>&lt;Suspense/&gt;</code> 경계에 사용하는 클라이언트 컴포넌트를 감싸는 것이 좋습니다. 이것은 초기 HTML의 일부로 미리 렌더링되고 전송되는 것보다 클라이언트 컴포넌트를 허용 할 것입니다.</p>
<p>다음을 참조하십시오.js는 전체 고정 옵션 및 거래 오프에 대한 Suspense 외부 클라이언트 컴포넌트의 URL 데이터를 보여줍니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-client-hook">↗ Next.js encountered URL data in a Client Component outside of Suspense</a></p>
<p>예를 들어</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/search-bar.tsx"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // This will not be logged on the server during prerendering
  console.log(search)

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import SearchBar from './search-bar'

// This component passed as a fallback to the Suspense boundary
// will be rendered in place of the search bar in the initial HTML.
// When the value is available during React hydration the fallback
// will be replaced with the \`&lt;SearchBar&gt;\` component.
function SearchBarFallback() {
  return &lt;&gt;placeholder&lt;/&gt;
}

export default function Page() {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Suspense fallback={&lt;SearchBarFallback /&gt;}&gt;
          &lt;SearchBar /&gt;
        &lt;/Suspense&gt;
      &lt;/nav&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/search-bar.js"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // This will not be logged on the server during prerendering
  console.log(search)

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import SearchBar from './search-bar'

// This component passed as a fallback to the Suspense boundary
// will be rendered in place of the search bar in the initial HTML.
// When the value is available during React hydration the fallback
// will be replaced with the \`&lt;SearchBar&gt;\` component.
function SearchBarFallback() {
  return &lt;&gt;placeholder&lt;/&gt;
}

export default function Page() {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Suspense fallback={&lt;SearchBarFallback /&gt;}&gt;
          &lt;SearchBar /&gt;
        &lt;/Suspense&gt;
      &lt;/nav&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>개발에서, 경로는 주문형에 렌더링됩니다, 그래서 <code>useSearchParams</code>은 중단되지 않으며, 것들은 <code>Suspense</code>없이 작동 할 수 있습니다.</li>
<li>생산 빌드 중, 클라이언트 컴포넌트에서 <code>useSearchParams</code> 호출하는 정적 페이지는 <code>Suspense</code> 경계에 감싸야하며, 그렇지 않으면 빌드는 <code>useSearchParams</code> 오류와 Missing <code>Suspense</code> 경계를 실패합니다. <a href="https://nextjs.org/docs/messages/missing-suspense-with-csr-bailout">↗ Missing Suspense boundary with useSearchParams</a></li>
<li>역동적으로 렌더링되는 경로가 있다면, <a href="#/docs/app/api-reference/functions/connection">connection</a> 함수를 먼저 사용하여 수신 요청을 기다리는 Server Component를 사용하여 선호합니다. 이 기능은 우선순위에서 모든 것을 제외합니다. Dynamic Rendering Guide에서 동적인 경로를 확인해보세요. <a href="#/docs/app/glossary#dynamic-rendering">↗ Dynamic Rendering guide</a></li>
<li>Server Component Page에서 이미 있다면 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams prop</a>을 사용하고 클라이언트 컴포넌트에 값을 전달하십시오.</li>
<li>클라이언트 컴포넌트에 직접 페이지 <code>searchParams</code> 버퍼를 전달할 수 있으며 React의 <code>use()</code>로 뽑아냅니다. 이렇게 하면 클라이언트 컴포넌트가 <code>Suspense</code> 경계로 감싸야 합니다. <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">↗ searchParams prop</a></li>
</ul>
</blockquote>
<h3 id="dynamic-rendering">Dynamic Rendering</h3>
<p>경로를 동적 렌더링하면 <code>useSearchParams</code>은 클라이언트 컴포넌트의 초기 서버 렌더링에서 서버에서 사용할 수 있습니다.</p>
<p>예를 들어</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/search-bar.tsx"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // This will be logged on the server during the initial render
  // and on the client on subsequent navigations.
  console.log(search)

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { connection } from 'next/server'
import SearchBar from './search-bar'

export default async function Page() {
  await connection()
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;SearchBar /&gt;
      &lt;/nav&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/search-bar.js"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // This will be logged on the server during the initial render
  // and on the client on subsequent navigations.
  console.log(search)

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { connection } from 'next/server'
import SearchBar from './search-bar'

export default async function Page() {
  await connection()
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;SearchBar /&gt;
      &lt;/nav&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>이전, 페이지에 <code>export const dynamic = 'force-dynamic'</code> 설정 동적 렌더링을 강제로 사용되었습니다. 대신 <a href="#/docs/app/api-reference/functions/connection">connection()</a>를 사용하여 미리, 그것은 들어오는 요청에 동적 렌더링을 semantically ties.</li>
</ul>
</blockquote>
<h3 id="server-components">서버 컴포넌트</h3>
<h4 id="pages">(주)삼성</h4>
<p>페이지 (Server Components)의 검색 매개 변수에 액세스하려면 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a> prop을 사용하십시오. <a href="#/docs/app/api-reference/file-conventions/page">↗ Pages</a></p>
<h4 id="layouts">레이아웃</h4>
<p>페이지와는 달리, <a href="#/docs/app/api-reference/file-conventions/layout">레이아웃</a> (서버 컴포넌트)는 <code>searchParams</code> prop을받지 않습니다. 이것은 공유 레이아웃이 탐색 사이에 stale <code>searchParams</code>에 납을 할 수 있는 탐색 중에 렌더링되지 않기 때문입니다. 자세한 설명보기. <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ not re-rendered during navigation</a> <a href="#/docs/app/api-reference/file-conventions/layout#query-params">↗ detailed explanation</a></p>
<p>대신, 페이지 검색Params prop 또는 <a href="#/docs/app/api-reference/functions/use-search-params">useSearchParams</a> Hook을 사용하여 클라이언트에서 최신 <a href="#/docs/app/api-reference/file-conventions/page">searchParams</a>를 사용하여 렌더링됩니다.</p>
<h2 id="examples">예제</h2>
<h3 id="updating-searchparams"><code>searchParams</code> 업데이트</h3>
<p><a href="#/docs/app/api-reference/functions/use-router">useRouter</a> 또는 <a href="#/docs/app/api-reference/components/link">Link</a>를 사용하여 새로운 <code>searchParams</code>를 설정할 수 있습니다. 탐색이 수행되면 현재 <a href="#/docs/app/api-reference/file-conventions/page">page.js</a>는 업데이트 된 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams prop</a>을 받게됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

export default function ExampleClientComponent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Get a new searchParams string by merging the current
  // searchParams with a provided key/value pair
  const createQueryString = useCallback(
    (name: string, value: string) =&gt; {
      const params = new URLSearchParams(searchParams.toString())
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  return (
    &lt;&gt;
      &lt;p&gt;Sort By&lt;/p&gt;

      {/* using useRouter */}
      &lt;button
        onClick={() =&gt; {
          // &lt;pathname&gt;?sort=asc
          router.push(pathname + '?' + createQueryString('sort', 'asc'))
        }}
      &gt;
        ASC
      &lt;/button&gt;

      {/* using &lt;Link&gt; */}
      &lt;Link
        href={
          // &lt;pathname&gt;?sort=desc
          pathname + '?' + createQueryString('sort', 'desc')
        }
      &gt;
        DESC
      &lt;/Link&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

export default function ExampleClientComponent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Get a new searchParams string by merging the current
  // searchParams with a provided key/value pair
  const createQueryString = useCallback(
    (name, value) =&gt; {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  return (
    &lt;&gt;
      &lt;p&gt;Sort By&lt;/p&gt;

      {/* using useRouter */}
      &lt;button
        onClick={() =&gt; {
          // &lt;pathname&gt;?sort=asc
          router.push(pathname + '?' + createQueryString('sort', 'asc'))
        }}
      &gt;
        ASC
      &lt;/button&gt;

      {/* using &lt;Link&gt; */}
      &lt;Link
        href={
          // &lt;pathname&gt;?sort=desc
          pathname + '?' + createQueryString('sort', 'desc')
        }
      &gt;
        DESC
      &lt;/Link&gt;
    &lt;/&gt;
  )
}</code></pre>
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
  en: `<p><code>useSearchParams</code> is a <strong>Client Component</strong> hook that lets you read the current URL's <strong>query string</strong>.</p>
<p><code>useSearchParams</code> returns a <strong>read-only</strong> version of the <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams"><code>URLSearchParams</code></a> interface.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/search-bar.tsx"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // URL -&gt; \`/dashboard?search=my-project\`
  // \`search\` -&gt; 'my-project'
  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/search-bar.js"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // URL -&gt; \`/dashboard?search=my-project\`
  // \`search\` -&gt; 'my-project'
  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>const searchParams = useSearchParams()</code></pre>
<p><code>useSearchParams</code> does not take any parameters.</p>
<h2 id="returns">Returns</h2>
<p><code>useSearchParams</code> returns a <strong>read-only</strong> version of the <a href="https://developer.mozilla.org/docs/Web/API/URLSearchParams"><code>URLSearchParams</code></a> interface, which includes utility methods for reading the URL's query string:</p>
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
<ul>
<li><code>useSearchParams</code> is a <a href="#/docs/app/getting-started/server-and-client-components">Client Component</a> hook and is <strong>not supported</strong> in <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> to prevent stale values during <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">partial rendering</a>.</li>
<li>If you want to fetch data in a Server Component based on search params, it's often a better option to read the <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code> prop</a> of the corresponding Page. You can then pass it down by props to any component (Server or Client) within that Page.</li>
<li>If an application includes the <code>/pages</code> directory, <code>useSearchParams</code> will return <code>ReadonlyURLSearchParams | null</code>. The <code>null</code> value is for compatibility during migration since search params cannot be known during prerendering of a page that doesn't use <code>getServerSideProps</code></li>
</ul>
</blockquote>
<h2 id="behavior">Behavior</h2>
<h3 id="prerendering">Prerendering</h3>
<p>If a route is <a href="#/docs/app/glossary#prerendering">prerendered</a>, calling <code>useSearchParams</code> will cause the Client Component tree up to the closest <a href="#/docs/app/api-reference/file-conventions/loading#examples"><code>Suspense</code> boundary</a> to be client-side rendered.</p>
<p>This allows a part of the route to be prerendered while the dynamic part that uses <code>useSearchParams</code> is client-side rendered.</p>
<p>With <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">Cache Components</a>, the boundary is client-side rendered only when the rest of the route is prerendered. If any component on the route reads request data, such as <a href="#/docs/app/api-reference/functions/cookies"><code>cookies()</code></a>, Next.js renders the boundary on the server at request time with the real search params. To keep a component that reads browser-only APIs, such as <code>sessionStorage</code>, out of the server render, use <a href="#/docs/app/guides/single-page-applications#rendering-components-only-in-the-browser"><code>use(browser())</code></a> instead of relying on the <code>useSearchParams</code> boundary.</p>
<p>We recommend wrapping the Client Component that uses <code>useSearchParams</code> in a <code>&lt;Suspense/&gt;</code> boundary. This will allow any Client Components above it to be prerendered and sent as part of initial HTML.</p>
<p>See <a href="https://nextjs.org/docs/messages/blocking-prerender-client-hook">Next.js encountered URL data in a Client Component outside of Suspense</a> for full fix options and trade-offs.</p>
<p>For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/search-bar.tsx"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // This will not be logged on the server during prerendering
  console.log(search)

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { Suspense } from 'react'
import SearchBar from './search-bar'

// This component passed as a fallback to the Suspense boundary
// will be rendered in place of the search bar in the initial HTML.
// When the value is available during React hydration the fallback
// will be replaced with the \`&lt;SearchBar&gt;\` component.
function SearchBarFallback() {
  return &lt;&gt;placeholder&lt;/&gt;
}

export default function Page() {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Suspense fallback={&lt;SearchBarFallback /&gt;}&gt;
          &lt;SearchBar /&gt;
        &lt;/Suspense&gt;
      &lt;/nav&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/search-bar.js"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // This will not be logged on the server during prerendering
  console.log(search)

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { Suspense } from 'react'
import SearchBar from './search-bar'

// This component passed as a fallback to the Suspense boundary
// will be rendered in place of the search bar in the initial HTML.
// When the value is available during React hydration the fallback
// will be replaced with the \`&lt;SearchBar&gt;\` component.
function SearchBarFallback() {
  return &lt;&gt;placeholder&lt;/&gt;
}

export default function Page() {
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;Suspense fallback={&lt;SearchBarFallback /&gt;}&gt;
          &lt;SearchBar /&gt;
        &lt;/Suspense&gt;
      &lt;/nav&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>In development, routes are rendered on-demand, so <code>useSearchParams</code> doesn't suspend and things may appear to work without <code>Suspense</code>.</li>
<li>During production builds, a static page that calls <code>useSearchParams</code> from a Client Component must be wrapped in a <code>Suspense</code> boundary, otherwise the build fails with the <a href="https://nextjs.org/docs/messages/missing-suspense-with-csr-bailout">Missing Suspense boundary with useSearchParams</a> error.</li>
<li>If you intend the route to be dynamically rendered, prefer using the <a href="#/docs/app/api-reference/functions/connection"><code>connection</code></a> function first in a Server Component to wait for an incoming request, this excludes everything below from prerendering. See what makes a route dynamic in the <a href="#/docs/app/glossary#dynamic-rendering">Dynamic Rendering guide</a>.</li>
<li>If you're already in a Server Component Page, consider using the <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code> prop</a> and passing the values to Client Components.</li>
<li>You can also pass the Page <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code> prop</a> directly to a Client Component and unwrap it with React's <code>use()</code>. Although this will suspend, so the Client Component should be wrapped with a <code>Suspense</code> boundary.</li>
</ul>
</blockquote>
<h3 id="dynamic-rendering">Dynamic Rendering</h3>
<p>If a route is dynamically rendered, <code>useSearchParams</code> will be available on the server during the initial server render of the Client Component.</p>
<p>For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/search-bar.tsx"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // This will be logged on the server during the initial render
  // and on the client on subsequent navigations.
  console.log(search)

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { connection } from 'next/server'
import SearchBar from './search-bar'

export default async function Page() {
  await connection()
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;SearchBar /&gt;
      &lt;/nav&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/search-bar.js"'><code>'use client'

import { useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const searchParams = useSearchParams()

  const search = searchParams.get('search')

  // This will be logged on the server during the initial render
  // and on the client on subsequent navigations.
  console.log(search)

  return &lt;&gt;Search: {search}&lt;/&gt;
}</code></pre>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { connection } from 'next/server'
import SearchBar from './search-bar'

export default async function Page() {
  await connection()
  return (
    &lt;&gt;
      &lt;nav&gt;
        &lt;SearchBar /&gt;
      &lt;/nav&gt;
      &lt;h1&gt;Dashboard&lt;/h1&gt;
    &lt;/&gt;
  )
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Previously, setting <code>export const dynamic = 'force-dynamic'</code> on the page was used to force dynamic rendering. Prefer using <a href="#/docs/app/api-reference/functions/connection"><code>connection()</code></a> instead, as it semantically ties dynamic rendering to the incoming request.</li>
</ul>
</blockquote>
<h3 id="server-components">Server Components</h3>
<h4 id="pages">Pages</h4>
<p>To access search params in <a href="#/docs/app/api-reference/file-conventions/page">Pages</a> (Server Components), use the <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a> prop.</p>
<h4 id="layouts">Layouts</h4>
<p>Unlike Pages, <a href="#/docs/app/api-reference/file-conventions/layout">Layouts</a> (Server Components) <strong>do not</strong> receive the <code>searchParams</code> prop. This is because a shared layout is <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">not re-rendered during navigation</a> which could lead to stale <code>searchParams</code> between navigations. View <a href="#/docs/app/api-reference/file-conventions/layout#query-params">detailed explanation</a>.</p>
<p>Instead, use the Page <a href="#/docs/app/api-reference/file-conventions/page"><code>searchParams</code></a> prop or the <a href="#/docs/app/api-reference/functions/use-search-params"><code>useSearchParams</code></a> hook in a Client Component, which is re-rendered on the client with the latest <code>searchParams</code>.</p>
<h2 id="examples">Examples</h2>
<h3 id="updating-searchparams">Updating <code>searchParams</code></h3>
<p>You can use <a href="#/docs/app/api-reference/functions/use-router"><code>useRouter</code></a> or <a href="#/docs/app/api-reference/components/link"><code>Link</code></a> to set new <code>searchParams</code>. After a navigation is performed, the current <a href="#/docs/app/api-reference/file-conventions/page"><code>page.js</code></a> will receive an updated <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code> prop</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/example-client-component.tsx"'><code>'use client'

export default function ExampleClientComponent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Get a new searchParams string by merging the current
  // searchParams with a provided key/value pair
  const createQueryString = useCallback(
    (name: string, value: string) =&gt; {
      const params = new URLSearchParams(searchParams.toString())
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  return (
    &lt;&gt;
      &lt;p&gt;Sort By&lt;/p&gt;

      {/* using useRouter */}
      &lt;button
        onClick={() =&gt; {
          // &lt;pathname&gt;?sort=asc
          router.push(pathname + '?' + createQueryString('sort', 'asc'))
        }}
      &gt;
        ASC
      &lt;/button&gt;

      {/* using &lt;Link&gt; */}
      &lt;Link
        href={
          // &lt;pathname&gt;?sort=desc
          pathname + '?' + createQueryString('sort', 'desc')
        }
      &gt;
        DESC
      &lt;/Link&gt;
    &lt;/&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/example-client-component.js"'><code>'use client'

export default function ExampleClientComponent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Get a new searchParams string by merging the current
  // searchParams with a provided key/value pair
  const createQueryString = useCallback(
    (name, value) =&gt; {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  return (
    &lt;&gt;
      &lt;p&gt;Sort By&lt;/p&gt;

      {/* using useRouter */}
      &lt;button
        onClick={() =&gt; {
          // &lt;pathname&gt;?sort=asc
          router.push(pathname + '?' + createQueryString('sort', 'asc'))
        }}
      &gt;
        ASC
      &lt;/button&gt;

      {/* using &lt;Link&gt; */}
      &lt;Link
        href={
          // &lt;pathname&gt;?sort=desc
          pathname + '?' + createQueryString('sort', 'desc')
        }
      &gt;
        DESC
      &lt;/Link&gt;
    &lt;/&gt;
  )
}</code></pre>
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

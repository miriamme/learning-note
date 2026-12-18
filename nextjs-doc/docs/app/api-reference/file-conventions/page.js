registerDocument("/docs/app/api-reference/file-conventions/page", {
  ko: `<p><code>page</code> 파일은 경로에 고유 한 UI를 정의 할 수 있습니다. 당신은 파일에서 컴포넌트를 기본으로 내보내기하여 <code>page</code>을 만들 수 있습니다 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default function Page({
  params,
  searchParams,
}: {
  params: Promise&lt;{ slug: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  return &lt;h1&gt;My Page&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export default function Page({ params, searchParams }) {
  return &lt;h1&gt;My Page&lt;/h1&gt;
}</code></pre>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li><code>.js</code>, <code>.jsx</code> 또는 <code>.tsx</code> 파일 확장자는 <code>page</code>에 사용할 수 있습니다.</li>
<li><code>page</code>은 항상 루트 서브 트리의 잎입니다.</li>
<li><code>page</code> 파일은 공개적으로 접근할 수 있는 경로 세그먼트를 만들기 위해 필요합니다.</li>
<li>페이지는 기본적으로 <a href="https://react.dev/reference/rsc/server-components">서버 컴포넌트</a>이지만 클라이언트 컴포넌트로 설정할 수 있습니다. <a href="https://react.dev/reference/rsc/use-client">↗ Client Component</a></li>
<li>컴포넌트 계층에서 <code>page.js</code>은 가장 내부 파일 협약입니다. <code>loading.js</code> (Suspense boundary), <code>error.js</code> (error boundary), <code>template.js</code> 및 <code>layout.js</code>에 의해 감싸입니다. <a href="#/docs/app/getting-started/project-structure#component-hierarchy">↗ component hierarchy</a></li>
</ul>
<h2 id="reference">레퍼런스</h2>
<h3 id="props">속성</h3>
<h4 id="params-optional">(선택) <code>params</code></h4>
<p>루트 세그먼트에서 동적 경로 매개 변수를 포함하는 객체에 해결하는 약속은 그 페이지에. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route parameters</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/[slug]/page.tsx"'><code>export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/[slug]/page.js"'><code>export default async function Page({ params }) {
  const { slug } = await params
}</code></pre>
<table>
<thead>
<tr>
<th>예제 루트</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/shop/[slug]/page.js</code></td>
<td><code>/shop/1</code></td>
<td><code>Promise&lt;{ slug: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[category]/[item]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ category: '1', item: '2' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ slug: ['1', '2'] }&gt;</code></td>
</tr>
</tbody></table>
<ul>
<li><code>params</code> prop은 약속이므로 <a href="https://react.dev/reference/react/use">use</a> <code>async/await</code> 또는 React의 <code>use</code> 함수가 값을 접근해야 합니다.<ul>
<li>버전 14 및 이전 버전에서는 <code>params</code>은 동기 부여되었습니다. 뒤로 호환성을 돕기 위해, 당신은 여전히 Next.js 15에서 비동기적으로 액세스 할 수 있지만,이 행동은 미래에 감탄 될 것입니다.</li>
</ul>
</li>
</ul>
<h4 id="searchparams-optional">(선택) <code>searchParams</code></h4>
<p>현재 URL의 검색 매개 변수를 포함하는 객체에 대한 해결 약속. 예를 들어: <a href="https://developer.mozilla.org/docs/Learn/Common_questions/What_is_a_URL#parameters">↗ search parameters</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/page.tsx"'><code>export default async function Page({
  searchParams,
}: {
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const filters = (await searchParams).filters
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/page.js"'><code>export default async function Page({ searchParams }) {
  const filters = (await searchParams).filters
}</code></pre>
<p>클라이언트 컴포넌트 페이지는 React의 <a href="https://react.dev/reference/react/use">use</a> Hook을 사용하여 <code>searchParams</code>에 액세스할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/page.tsx"'><code>'use client'
import { use } from 'react'

export default function Page({
  searchParams,
}: {
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const filters = use(searchParams).filters
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/page.js"'><code>'use client'
import { use } from 'react'

export default function Page({ searchParams }) {
  const filters = use(searchParams).filters
}</code></pre>
<table>
<thead>
<tr>
<th>예 URL</th>
<th><code>searchParams</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>/shop?a=1</code></td>
<td><code>Promise&lt;{ a: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>/shop?a=1&amp;b=2</code></td>
<td><code>Promise&lt;{ a: '1', b: '2' }&gt;</code></td>
</tr>
<tr>
<td><code>/shop?a=1&amp;a=2</code></td>
<td><code>Promise&lt;{ a: ['1', '2'] }&gt;</code></td>
</tr>
</tbody></table>
<ul>
<li><code>searchParams</code> prop은 약속입니다. <a href="https://react.dev/reference/react/use">use</a> <code>async/await</code> 또는 React의 <code>use</code> 함수가 값을 접근하기 때문입니다.<ul>
<li>버전 14 및 이전 버전에서는 <code>searchParams</code>은 동기 부여되었습니다. 뒤로 호환성을 돕기 위해, 당신은 여전히 Next.js 15에서 비동기적으로 액세스 할 수 있지만,이 행동은 미래에 감탄 될 것입니다.</li>
</ul>
</li>
<li><code>searchParams</code>은 값이 정해진 시간보다 앞서 알려지지 않는 요청 시간 API입니다. 이를 사용하여 페이지가 요청 시간에 동적 렌더링으로 선택됩니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a> <a href="#/docs/app/glossary#dynamic-rendering">↗ dynamic rendering</a></li>
<li>Cache 컴포넌트로 컴포넌트 트리에 <code>searchParams</code>에 액세스하는 것은 페이지의 얼마나 많은 사전 렌더링 될 수 있는지 결정합니다. <a href="#/docs/app/getting-started/caching#maximizing-the-static-shell">정적 쉘을 극대화</a>하십시오. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></li>
<li><code>searchParams</code>은 <code>URLSearchParams</code> 인스턴스가 아닌 일반 JavaScript 객체입니다.</li>
</ul>
<h3 id="page-props-helper">Page Props Helper</h3>
<p><code>PageProps</code>을 사용하여 페이지 유형의 <code>params</code> 및 <code>searchParams</code>를 경로 리터럴에서 얻을 수 있습니다. <code>PageProps</code>은 글로벌 사용 가능한 돕기입니다.</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default async function Page(props: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await props.params
  const query = await props.searchParams
  return &lt;h1&gt;Blog Post: {slug}&lt;/h1&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li>리터 경로 (예를들면 <code>'/blog/[slug]'</code>)를 사용하여 <code>params</code>의 자동 완성 및 엄격한 키를 활성화합니다.</li>
<li>경로 리터럴은 경로 그룹 폴더를 제외합니다. <code>app/(marketing)/blog/[slug]/page.tsx</code>에서 <code>PageProps&lt;'/blog/[slug]'&gt;</code>로 페이지를 입력합니다. <a href="#/docs/app/api-reference/file-conventions/route-groups">↗ route group</a></li>
<li>정적 경로는 <code>params</code>에서 <code>{}</code>로 해결합니다.</li>
<li><code>next dev</code>, <code>next build</code>, <code>next typegen</code>에서 생성됩니다.</li>
<li>유형 발생 후, <code>PageProps</code>  헬퍼는 세계적으로 사용할 수 있습니다. 가져오기 할 필요가 없습니다.</li>
</ul>
</blockquote>
<h2 id="examples">예제</h2>
<h3 id="displaying-content-based-on-params"><code>params</code>에 기반을 둔 콘텐츠 표시</h3>
<p>동적 경로 세그먼트를 사용하여 <code>params</code> prop을 기반으로 페이지에 특정 콘텐츠를 표시하거나 fetch 할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">↗ dynamic route segments</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  return &lt;h1&gt;Blog Post: {slug}&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export default async function Page({ params }) {
  const { slug } = await params
  return &lt;h1&gt;Blog Post: {slug}&lt;/h1&gt;
}</code></pre>
<h3 id="handling-filtering-with-searchparams"><code>searchParams</code>로 필터링 처리</h3>
<p><code>searchParams</code> prop을 사용하여 필터링, 질, 또는 URL의 쿼리 문자열에 따라 정렬 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/page.tsx"'><code>export default async function Page({
  searchParams,
}: {
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const { page = '1', sort = 'asc', query = '' } = await searchParams

  return (
    &lt;div&gt;
      &lt;h1&gt;Product Listing&lt;/h1&gt;
      &lt;p&gt;Search query: {query}&lt;/p&gt;
      &lt;p&gt;Current page: {page}&lt;/p&gt;
      &lt;p&gt;Sort order: {sort}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/page.js"'><code>export default async function Page({ searchParams }) {
  const { page = '1', sort = 'asc', query = '' } = await searchParams

  return (
    &lt;div&gt;
      &lt;h1&gt;Product Listing&lt;/h1&gt;
      &lt;p&gt;Search query: {query}&lt;/p&gt;
      &lt;p&gt;Current page: {page}&lt;/p&gt;
      &lt;p&gt;Sort order: {sort}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="reading-searchparams-and-params-in-client-components">클라이언트 컴포넌트에서 <code>searchParams</code> 및 <code>params</code>를 읽으십시오</h3>
<p>클라이언트 컴포넌트 (<code>async</code>)에 <a href="https://react.dev/reference/react/use">use</a> <code>searchParams</code> 및 <code>params</code>에, 당신은 <code>use</code> 반응의 <code>use</code> 기능을 약속을 읽을 수 있습니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import { use } from 'react'

export default function Page({
  params,
  searchParams,
}: {
  params: Promise&lt;{ slug: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const { slug } = use(params)
  const { query } = use(searchParams)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/page.js"'><code>'use client'

import { use } from 'react'

export default function Page({ params, searchParams }) {
  const { slug } = use(params)
  const { query } = use(searchParams)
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
<td><code>v15.0.0-RC</code></td>
<td><code>params</code>과 <code>searchParams</code>는 이제 약속합니다. 코드모드가 가능합니다. <a href="#/docs/app/guides/upgrading/codemods#150">↗ codemod</a></td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>page</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p>The <code>page</code> file allows you to define UI that is <strong>unique</strong> to a route. You can create a page by default exporting a component from the file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default function Page({
  params,
  searchParams,
}: {
  params: Promise&lt;{ slug: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  return &lt;h1&gt;My Page&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export default function Page({ params, searchParams }) {
  return &lt;h1&gt;My Page&lt;/h1&gt;
}</code></pre>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li>The <code>.js</code>, <code>.jsx</code>, or <code>.tsx</code> file extensions can be used for <code>page</code>.</li>
<li>A <code>page</code> is always the <strong>leaf</strong> of the route subtree.</li>
<li>A <code>page</code> file is required to make a route segment <strong>publicly accessible</strong>.</li>
<li>Pages are <a href="https://react.dev/reference/rsc/server-components">Server Components</a> by default, but can be set to a <a href="https://react.dev/reference/rsc/use-client">Client Component</a>.</li>
<li>In the <a href="#/docs/app/getting-started/project-structure#component-hierarchy">component hierarchy</a>, <code>page.js</code> is the innermost file convention. It is wrapped by <code>loading.js</code> (Suspense boundary), <code>error.js</code> (error boundary), <code>template.js</code>, and <code>layout.js</code> in the same segment.</li>
</ul>
<h2 id="reference">Reference</h2>
<h3 id="props">Props</h3>
<h4 id="params-optional"><code>params</code> (optional)</h4>
<p>A promise that resolves to an object containing the <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route parameters</a> from the root segment down to that page.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/[slug]/page.tsx"'><code>export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/[slug]/page.js"'><code>export default async function Page({ params }) {
  const { slug } = await params
}</code></pre>
<table>
<thead>
<tr>
<th>Example Route</th>
<th>URL</th>
<th><code>params</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>app/shop/[slug]/page.js</code></td>
<td><code>/shop/1</code></td>
<td><code>Promise&lt;{ slug: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[category]/[item]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ category: '1', item: '2' }&gt;</code></td>
</tr>
<tr>
<td><code>app/shop/[...slug]/page.js</code></td>
<td><code>/shop/1/2</code></td>
<td><code>Promise&lt;{ slug: ['1', '2'] }&gt;</code></td>
</tr>
</tbody></table>
<ul>
<li>Since the <code>params</code> prop is a promise, you must use <code>async/await</code> or React's <a href="https://react.dev/reference/react/use"><code>use</code></a> function to access the values.<ul>
<li>In version 14 and earlier, <code>params</code> was a synchronous prop. To help with backwards compatibility, you can still access it synchronously in Next.js 15, but this behavior will be deprecated in the future.</li>
</ul>
</li>
</ul>
<h4 id="searchparams-optional"><code>searchParams</code> (optional)</h4>
<p>A promise that resolves to an object containing the <a href="https://developer.mozilla.org/docs/Learn/Common_questions/What_is_a_URL#parameters">search parameters</a> of the current URL. For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/page.tsx"'><code>export default async function Page({
  searchParams,
}: {
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const filters = (await searchParams).filters
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/page.js"'><code>export default async function Page({ searchParams }) {
  const filters = (await searchParams).filters
}</code></pre>
<p>Client Component <strong>pages</strong> can also access <code>searchParams</code> using React’s <a href="https://react.dev/reference/react/use"><code>use</code></a> hook:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/page.tsx"'><code>'use client'
import { use } from 'react'

export default function Page({
  searchParams,
}: {
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const filters = use(searchParams).filters
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/page.js"'><code>'use client'
import { use } from 'react'

export default function Page({ searchParams }) {
  const filters = use(searchParams).filters
}</code></pre>
<table>
<thead>
<tr>
<th>Example URL</th>
<th><code>searchParams</code></th>
</tr>
</thead>
<tbody><tr>
<td><code>/shop?a=1</code></td>
<td><code>Promise&lt;{ a: '1' }&gt;</code></td>
</tr>
<tr>
<td><code>/shop?a=1&amp;b=2</code></td>
<td><code>Promise&lt;{ a: '1', b: '2' }&gt;</code></td>
</tr>
<tr>
<td><code>/shop?a=1&amp;a=2</code></td>
<td><code>Promise&lt;{ a: ['1', '2'] }&gt;</code></td>
</tr>
</tbody></table>
<ul>
<li>Since the <code>searchParams</code> prop is a promise. You must use <code>async/await</code> or React's <a href="https://react.dev/reference/react/use"><code>use</code></a> function to access the values.<ul>
<li>In version 14 and earlier, <code>searchParams</code> was a synchronous prop. To help with backwards compatibility, you can still access it synchronously in Next.js 15, but this behavior will be deprecated in the future.</li>
</ul>
</li>
<li><code>searchParams</code> is a <strong><a href="#/docs/app/glossary#request-time-apis">Request-time API</a></strong> whose values cannot be known ahead of time. Using it will opt the page into <strong><a href="#/docs/app/glossary#dynamic-rendering">dynamic rendering</a></strong> at request time.</li>
<li>With <a href="#/docs/app/getting-started/caching">Cache Components</a>, where you access <code>searchParams</code> in the component tree determines how much of the page can be prerendered. See <a href="#/docs/app/getting-started/caching#maximizing-the-static-shell">Maximizing the static shell</a>.</li>
<li><code>searchParams</code> is a plain JavaScript object, not a <code>URLSearchParams</code> instance.</li>
</ul>
<h3 id="page-props-helper">Page Props Helper</h3>
<p>You can type pages with <code>PageProps</code> to get strongly typed <code>params</code> and <code>searchParams</code> from the route literal. <code>PageProps</code> is a globally available helper.</p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default async function Page(props: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await props.params
  const query = await props.searchParams
  return &lt;h1&gt;Blog Post: {slug}&lt;/h1&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Using a literal route (e.g. <code>'/blog/[slug]'</code>) enables autocomplete and strict keys for <code>params</code>.</li>
<li>The route literal excludes <a href="#/docs/app/api-reference/file-conventions/route-groups">route group</a> folders. Type a page at <code>app/(marketing)/blog/[slug]/page.tsx</code> as <code>PageProps&lt;'/blog/[slug]'&gt;</code>.</li>
<li>Static routes resolve <code>params</code> to <code>{}</code>.</li>
<li>Types are generated during <code>next dev</code>, <code>next build</code>, or with <code>next typegen</code>.</li>
<li>After type generation, the <code>PageProps</code> helper is globally available. It doesn't need to be imported.</li>
</ul>
</blockquote>
<h2 id="examples">Examples</h2>
<h3 id="displaying-content-based-on-params">Displaying content based on <code>params</code></h3>
<p>Using <a href="#/docs/app/api-reference/file-conventions/dynamic-routes">dynamic route segments</a>, you can display or fetch specific content for the page based on the <code>params</code> prop.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  return &lt;h1&gt;Blog Post: {slug}&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>export default async function Page({ params }) {
  const { slug } = await params
  return &lt;h1&gt;Blog Post: {slug}&lt;/h1&gt;
}</code></pre>
<h3 id="handling-filtering-with-searchparams">Handling filtering with <code>searchParams</code></h3>
<p>You can use the <code>searchParams</code> prop to handle filtering, pagination, or sorting based on the query string of the URL.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/shop/page.tsx"'><code>export default async function Page({
  searchParams,
}: {
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const { page = '1', sort = 'asc', query = '' } = await searchParams

  return (
    &lt;div&gt;
      &lt;h1&gt;Product Listing&lt;/h1&gt;
      &lt;p&gt;Search query: {query}&lt;/p&gt;
      &lt;p&gt;Current page: {page}&lt;/p&gt;
      &lt;p&gt;Sort order: {sort}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/shop/page.js"'><code>export default async function Page({ searchParams }) {
  const { page = '1', sort = 'asc', query = '' } = await searchParams

  return (
    &lt;div&gt;
      &lt;h1&gt;Product Listing&lt;/h1&gt;
      &lt;p&gt;Search query: {query}&lt;/p&gt;
      &lt;p&gt;Current page: {page}&lt;/p&gt;
      &lt;p&gt;Sort order: {sort}&lt;/p&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h3 id="reading-searchparams-and-params-in-client-components">Reading <code>searchParams</code> and <code>params</code> in Client Components</h3>
<p>To use <code>searchParams</code> and <code>params</code> in a Client Component (which cannot be <code>async</code>), you can use React's <a href="https://react.dev/reference/react/use"><code>use</code></a> function to read the promise:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>'use client'

import { use } from 'react'

export default function Page({
  params,
  searchParams,
}: {
  params: Promise&lt;{ slug: string }&gt;
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const { slug } = use(params)
  const { query } = use(searchParams)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/page.js"'><code>'use client'

import { use } from 'react'

export default function Page({ params, searchParams }) {
  const { slug } = use(params)
  const { query } = use(searchParams)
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
<td><code>v15.0.0-RC</code></td>
<td><code>params</code> and <code>searchParams</code> are now promises. A <a href="#/docs/app/guides/upgrading/codemods#150">codemod</a> is available.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>page</code> introduced.</td>
</tr>
</tbody></table>
`
})

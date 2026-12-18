registerDocument("/docs/app/api-reference/components/form", {
  ko: `<p><code>&lt;Form&gt;</code> 컴포넌트는 HTML <code>&lt;form&gt;</code> 요소를 확장하여 로딩 UI, 클라이언트 측 탐색을 제공하여 제출 및 진보적 향상을 제공합니다. <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">↗ prefetching</a> <a href="#/docs/app/api-reference/file-conventions/loading">↗ loading UI</a></p>
<p>위의 달성에 필요한 보일러판 코드를 감소로 URL 검색 패러글을 업데이트하는 형태로 유용합니다.</p>
<p>기본 사용법</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/ui/search.tsx"'><code>import Form from 'next/form'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      {/* On submission, the input value will be appended to
          the URL, e.g. /search?query=abc */}
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/ui/search.js"'><code>import Form from 'next/form'

export default function Search() {
  return (
    &lt;Form action="/search"&gt;
      {/* On submission, the input value will be appended to
          the URL, e.g. /search?query=abc */}
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<p><code>&lt;Form&gt;</code> 컴포넌트의 동작은 <code>action</code> prop이 <code>string</code> 또는 <code>function</code>를 통과했는지 여부에 따라 달라집니다.</p>
<ul>
<li><code>action</code>이 문자열이면 <code>&lt;Form&gt;</code>가 <code>GET</code> 메소드를 사용하는 네이티브 HTML 양식과 같이 동작합니다. 양식 데이터는 검색 파라셈으로 URL로 인코딩되며, 양식이 제출되면 지정된 URL로 이동합니다. 또한 Next.js:<ul>
<li>양식이 눈에 보이는 경우 경로가 <a href="#/docs/app/getting-started/linking-and-navigating#prefetching">Prefetches</a>, 이 사전로드는 공유 UI (예 : <code>layout.js</code> 및 <code>loading.js</code>)를 공유하고 빠른 탐색으로 결과를줍니다.</li>
<li>양식이 제출되면 전체 페이지 재로드 대신 클라이언트 측 내비게이션을 수행합니다. 이 유지는 공유 UI 및 클라이언트 측 상태를 유지합니다. <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">↗ client-side navigation</a></li>
</ul>
</li>
<li>동작이 함수(Server Action)일 때, <code>&lt;Form&gt;</code>은 <a href="https://react.dev/reference/react-dom/components/form">React form</a>과 같이 동작하며, 폼이 제출될 때 동작을 실행합니다.</li>
</ul>
<h3 id="action-string-props"><code>action</code> (문자) 버팀대</h3>
<p><code>action</code>이 문자열이면 <code>&lt;Form&gt;</code> 컴포넌트는 다음과 같은 props를 지원합니다.</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>예제</th>
<th>타입</th>
<th>필수</th>
</tr>
</thead>
<tbody><tr>
<td><code>action</code></td>
<td><code>action="/search"</code></td>
<td><code>string</code> (URL 또는 상대 경로)</td>
<td>예</td>
</tr>
<tr>
<td><code>replace</code></td>
<td><code>replace={false}</code></td>
<td><code>boolean</code></td>
<td>-</td>
</tr>
<tr>
<td><code>scroll</code></td>
<td><code>scroll={true}</code></td>
<td><code>boolean</code></td>
<td>-</td>
</tr>
<tr>
<td><code>prefetch</code></td>
<td><code>prefetch={true}</code></td>
<td><code>boolean</code></td>
<td>-</td>
</tr>
</tbody></table>
<ul>
<li><code>action</code>: 양식이 제출될 때 탐색하는 URL 또는 경로.<ul>
<li>빈 문자열 <code>""</code>은 업데이트 된 검색 퍼머와 동일한 경로로 탐색합니다.</li>
</ul>
</li>
<li><code>replace</code>: 브라우저의 역사 스택에 새로운 것을 밀어 대신 현재 역사 상태를 대체합니다. 기본값은 <code>false</code>입니다. <a href="https://developer.mozilla.org/en-US/docs/Web/API/History_API">↗ browser's history</a></li>
<li><code>scroll</code>: 항법 도중 <code>scroll</code> 행동을 통제하십시오. <code>true</code>에 과태, 이것은 새로운 경로의 정상에 <code>scroll</code>를 의미하고, 앞으로 항법을 위한 <code>scroll</code> 위치를 유지합니다.</li>
<li><code>prefetch</code>: 경로가 사용자의 뷰포트에서 볼 때 미리 표시해야 하는지 제어합니다. <code>true</code>에 기본값.</li>
</ul>
<h3 id="action-function-props"><code>action</code> (기능) 버팀대</h3>
<p><code>action</code>이 함수일 때, <code>&lt;Form&gt;</code> 컴포넌트는 다음과 같은 prop을 지원합니다:</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>예제</th>
<th>타입</th>
<th>필수</th>
</tr>
</thead>
<tbody><tr>
<td><code>action</code></td>
<td><code>action={myAction}</code></td>
<td><code>function</code> (서버 동작)</td>
<td>예</td>
</tr>
</tbody></table>
<ul>
<li><code>action</code>: 양식이 제출될 때 호출될 서버 동작. <a href="https://react.dev/reference/react-dom/components/form#props">React docs</a>를 더 자세히 살펴보십시오.</li>
</ul>
<blockquote>
<p>알아 두기</p>
<p><code>action</code>이 함수일 때, <code>replace</code> 및 <code>scroll</code> props가 무시됩니다.</p>
</blockquote>
<h3 id="caveats">동굴</h3>
<ul>
<li><p><code>formAction</code>: <code>&lt;button&gt;</code> 또는 <code>&lt;input type="submit"&gt;</code> 필드에서 <code>action</code> prop을 override 할 수 있습니다. Next.js는 클라이언트 측 항법을 수행하지만,이 접근법은 prefetching을 지원하지 않습니다.</p>
<ul>
<li><a href="#/docs/app/api-reference/config/next-config-js/basePath">basePath</a>을 사용할 때 <code>formAction</code> 경로에 포함해야 합니다. 예. <code>formAction="/base-path/search"</code>.</li>
</ul>
</li>
<li><p><code>key</code>: 문자열 <code>action</code>에 <code>key</code> prop을 전달하는 것은 지원되지 않습니다. 다시 렌더링을 트리거하거나 mutation을 수행하고 싶다면, <code>action</code> 함수를 대신 사용하는 것을 고려하십시오.</p>
</li>
<li><p><code>onSubmit</code>: 형식 제출 논리를 처리하는 데 사용할 수 있습니다. 그러나 <code>event.preventDefault()</code> 호출은 지정된 URL에 탐색와 <code>&lt;Form&gt;</code> 행동을 override합니다.</p>
</li>
<li><p><a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#method">method</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#enctype">encType</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#target">target</a>: <code>&lt;Form&gt;</code> 동작을 무시하는 것과 같이 지원되지 않습니다.</p>
<ul>
<li><code>formMethod</code>, <code>formEncType</code>, <code>formTarget</code>는 <code>method</code>, <code>encType</code> 및 <code>target</code>의 prop을 각각 과도하게 활용할 수 있으며, 이를 사용하여 기본 브라우저 행동으로 삭제됩니다.</li>
<li>이 props를 사용해야 하는 경우, 대신 HTML <code>&lt;form&gt;</code> 요소를 사용합니다.</li>
</ul>
</li>
<li><p><code>&lt;input type="file"&gt;</code>: <code>action</code>가 문자열이 파일 객체 대신 파일 이름을 제출함으로써 브라우저 동작에 일치할 때 입력 유형을 사용하여.</p>
</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="search-form-that-leads-to-a-search-result-page">검색 양식을 검색 결과 페이지에 리드</h3>
<p>검색 양식을 작성할 수 있습니다. 검색 결과 페이지로 탐색하여 <code>action</code> 경로 전달:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/page.tsx"'><code>import Form from 'next/form'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/page.js"'><code>import Form from 'next/form'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p>사용자가 쿼리 입력 필드를 업데이트하고 양식을 제출하면 양식 데이터는 검색 파라스, 예를 들어 URL로 인코딩됩니다. <code>/search?query=abc</code>.</p>
<blockquote>
<p>알아 두기</p>
<p>빈 문자열 <code>""</code>을 <code>action</code>로 전달하면, 양식은 업데이트 된 검색 퍼퓸과 동일한 경로로 이동합니다.</p>
</blockquote>
<p>결과 페이지에서 <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional">searchParams</a> <code>page.js</code> prop을 사용하여 쿼리에 액세스하고 외부 소스에서 데이터를 fetch하는 데 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/search/page.tsx"'><code>import { getSearchResults } from '@/lib/search'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const results = await getSearchResults((await searchParams).query)

  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/search/page.js"'><code>import { getSearchResults } from '@/lib/search'

export default async function SearchPage({ searchParams }) {
  const results = await getSearchResults((await searchParams).query)

  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><code>&lt;Form&gt;</code>이 사용자의 뷰포트에서 볼 때, <code>layout.js</code> 및 <a href="#/docs/app/api-reference/file-conventions/loading">loading.js</a>와 같은 공유 UI가 <code>/search</code> 페이지에 미리 표시될 것입니다. 제출에, 양식은 즉시 새로운 경로로 이동하고 결과가 fetched되고있는 동안 로딩 UI를 표시합니다. <code>loading.js</code>를 사용하여 fallback UI를 디자인할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/search/loading.tsx"'><code>export default function Loading() {
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/search/loading.js"'><code>export default function Loading() {
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p>공유 UI가 아직 로드되지 않을 때 케이스를 커버하려면 <a href="https://react.dev/reference/react-dom/hooks/useFormStatus">useFormStatus</a>을 사용하여 사용자에게 즉각적인 피드백을 보여줄 수 있습니다.</p>
<p>먼저, 양식이 종료 될 때 로딩 상태를 표시하는 컴포넌트를 만듭니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/ui/search-button.tsx"'><code>'use client'
import { useFormStatus } from 'react-dom'

export default function SearchButton() {
  const status = useFormStatus()
  return (
    &lt;button type="submit"&gt;{status.pending ? 'Searching...' : 'Search'}&lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/ui/search-button.js"'><code>'use client'
import { useFormStatus } from 'react-dom'

export default function SearchButton() {
  const status = useFormStatus()
  return (
    &lt;button type="submit"&gt;{status.pending ? 'Searching...' : 'Search'}&lt;/button&gt;
  )
}</code></pre>
<p>그런 다음 검색 양식 페이지를 업데이트하여 <code>SearchButton</code> 컴포넌트를 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/page.tsx"'><code>import Form from 'next/form'
import SearchButton from '@/ui/search-button'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      &lt;input name="query" /&gt;
      &lt;SearchButton /&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/page.js"'><code>import Form from 'next/form'
import SearchButton from '@/ui/search-button'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      &lt;input name="query" /&gt;
      &lt;SearchButton /&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<h3 id="mutations-with-server-actions">Server Actions와 Mutations</h3>
<p><code>action</code> prop에 함수를 전달하여 mutations를 수행 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/posts/create/page.tsx"'><code>import Form from 'next/form'
import { createPost } from '@/posts/actions'

export default function Page() {
  return (
    &lt;Form action={createPost}&gt;
      &lt;input name="title" /&gt;
      {/* ... */}
      &lt;button type="submit"&gt;Create Post&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/posts/create/page.js"'><code>import Form from 'next/form'
import { createPost } from '@/posts/actions'

export default function Page() {
  return (
    &lt;Form action={createPost}&gt;
      &lt;input name="title" /&gt;
      {/* ... */}
      &lt;button type="submit"&gt;Create Post&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p>뮤테이션 후, 그것은 <a href="#/docs/app/guides/redirecting">redirect</a>에 새로운 자원. 당신은 <code>redirect</code> 기능 <code>next/navigation</code>에서 새로운 게시물 페이지로 이동할 수 있습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>“destination” 의 양식 제출은 동작이 실행될 때까지 알려지지 않았기 때문에 <code>&lt;Form&gt;</code>은 자동으로 공유 UI를 미리 볼 수 없습니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/posts/actions.ts"'><code>'use server'
import { redirect } from 'next/navigation'

export async function createPost(formData: FormData) {
  // Create a new post
  // ...

  // Redirect to the new post
  redirect(\`/posts/\${data.id}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/posts/actions.js"'><code>'use server'
import { redirect } from 'next/navigation'

export async function createPost(formData) {
  // Create a new post
  // ...

  // Redirect to the new post
  redirect(\`/posts/\${data.id}\`)
}</code></pre>
<p>그런 다음 새 페이지에서 <code>params</code> prop을 사용하여 데이터를 가져올 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/posts/[id]/page.tsx"'><code>import { getPost } from '@/posts/data'

export default async function PostPage({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const data = await getPost(id)

  return (
    &lt;div&gt;
      &lt;h1&gt;{data.title}&lt;/h1&gt;
      {/* ... */}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/posts/[id]/page.js"'><code>import { getPost } from '@/posts/data'

export default async function PostPage({ params }) {
  const { id } = await params
  const data = await getPost(id)

  return (
    &lt;div&gt;
      &lt;h1&gt;{data.title}&lt;/h1&gt;
      {/* ... */}
    &lt;/div&gt;
  )
}</code></pre>
<p>더 많은 예제에 대한 <a href="#/docs/app/getting-started/mutating-data">Mutating data</a>를 참조하십시오.</p>
`,
  en: `<p>The <code>&lt;Form&gt;</code> component extends the HTML <code>&lt;form&gt;</code> element to provide <a href="#/docs/app/getting-started/linking-and-navigating#prefetching"><strong>prefetching</strong></a> of <a href="#/docs/app/api-reference/file-conventions/loading">loading UI</a>, <strong>client-side navigation</strong> on submission, and <strong>progressive enhancement</strong>.</p>
<p>It's useful for forms that update URL search params as it reduces the boilerplate code needed to achieve the above.</p>
<p>Basic usage:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/ui/search.tsx"'><code>import Form from 'next/form'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      {/* On submission, the input value will be appended to
          the URL, e.g. /search?query=abc */}
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/ui/search.js"'><code>import Form from 'next/form'

export default function Search() {
  return (
    &lt;Form action="/search"&gt;
      {/* On submission, the input value will be appended to
          the URL, e.g. /search?query=abc */}
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<h2 id="reference">Reference</h2>
<p>The behavior of the <code>&lt;Form&gt;</code> component depends on whether the <code>action</code> prop is passed a <code>string</code> or <code>function</code>.</p>
<ul>
<li>When <code>action</code> is a <strong>string</strong>, the <code>&lt;Form&gt;</code> behaves like a native HTML form that uses a <strong><code>GET</code></strong> method. The form data is encoded into the URL as search params, and when the form is submitted, it navigates to the specified URL. In addition, Next.js:<ul>
<li><a href="#/docs/app/getting-started/linking-and-navigating#prefetching">Prefetches</a> the path when the form becomes visible, this preloads shared UI (e.g. <code>layout.js</code> and <code>loading.js</code>), resulting in faster navigation.</li>
<li>Performs a <a href="#/docs/app/getting-started/linking-and-navigating#client-side-transitions">client-side navigation</a> instead of a full page reload when the form is submitted. This retains shared UI and client-side state.</li>
</ul>
</li>
<li>When <code>action</code> is a <strong>function</strong> (Server Action), <code>&lt;Form&gt;</code> behaves like a <a href="https://react.dev/reference/react-dom/components/form">React form</a>, executing the action when the form is submitted.</li>
</ul>
<h3 id="action-string-props"><code>action</code> (string) Props</h3>
<p>When <code>action</code> is a string, the <code>&lt;Form&gt;</code> component supports the following props:</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>Example</th>
<th>Type</th>
<th>Required</th>
</tr>
</thead>
<tbody><tr>
<td><code>action</code></td>
<td><code>action="/search"</code></td>
<td><code>string</code> (URL or relative path)</td>
<td>Yes</td>
</tr>
<tr>
<td><code>replace</code></td>
<td><code>replace={false}</code></td>
<td><code>boolean</code></td>
<td>-</td>
</tr>
<tr>
<td><code>scroll</code></td>
<td><code>scroll={true}</code></td>
<td><code>boolean</code></td>
<td>-</td>
</tr>
<tr>
<td><code>prefetch</code></td>
<td><code>prefetch={true}</code></td>
<td><code>boolean</code></td>
<td>-</td>
</tr>
</tbody></table>
<ul>
<li><strong><code>action</code></strong>: The URL or path to navigate to when the form is submitted.<ul>
<li>An empty string <code>""</code> will navigate to the same route with updated search params.</li>
</ul>
</li>
<li><strong><code>replace</code></strong>: Replaces the current history state instead of pushing a new one to the <a href="https://developer.mozilla.org/en-US/docs/Web/API/History_API">browser's history</a> stack. Default is <code>false</code>.</li>
<li><strong><code>scroll</code></strong>: Controls the scroll behavior during navigation. Defaults to <code>true</code>, this means it will scroll to the top of the new route, and maintain the scroll position for backwards and forwards navigation.</li>
<li><strong><code>prefetch</code></strong>: Controls whether the path should be prefetched when the form becomes visible in the user's viewport. Defaults to <code>true</code>.</li>
</ul>
<h3 id="action-function-props"><code>action</code> (function) Props</h3>
<p>When <code>action</code> is a function, the <code>&lt;Form&gt;</code> component supports the following prop:</p>
<table>
<thead>
<tr>
<th>Prop</th>
<th>Example</th>
<th>Type</th>
<th>Required</th>
</tr>
</thead>
<tbody><tr>
<td><code>action</code></td>
<td><code>action={myAction}</code></td>
<td><code>function</code> (Server Action)</td>
<td>Yes</td>
</tr>
</tbody></table>
<ul>
<li><strong><code>action</code></strong>: The Server Action to be called when the form is submitted. See the <a href="https://react.dev/reference/react-dom/components/form#props">React docs</a> for more.</li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When <code>action</code> is a function, the <code>replace</code> and <code>scroll</code> props are ignored.</p>
</blockquote>
<h3 id="caveats">Caveats</h3>
<ul>
<li><p><strong><code>formAction</code></strong>: Can be used in a <code>&lt;button&gt;</code> or <code>&lt;input type="submit"&gt;</code> fields to override the <code>action</code> prop. Next.js will perform a client-side navigation, however, this approach doesn't support prefetching.</p>
<ul>
<li>When using <a href="#/docs/app/api-reference/config/next-config-js/basePath"><code>basePath</code></a>, you must also include it in the <code>formAction</code> path. e.g. <code>formAction="/base-path/search"</code>.</li>
</ul>
</li>
<li><p><strong><code>key</code></strong>: Passing a <code>key</code> prop to a string <code>action</code> is not supported. If you'd like to trigger a re-render or perform a mutation, consider using a function <code>action</code> instead.</p>
</li>
<li><p><strong><code>onSubmit</code></strong>: Can be used to handle form submission logic. However, calling <code>event.preventDefault()</code> will override <code>&lt;Form&gt;</code> behavior such as navigating to the specified URL.</p>
</li>
<li><p><strong><a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#method"><code>method</code></a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#enctype"><code>encType</code></a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#target"><code>target</code></a></strong>: Are not supported as they override <code>&lt;Form&gt;</code> behavior.</p>
<ul>
<li>Similarly, <code>formMethod</code>, <code>formEncType</code>, and <code>formTarget</code> can be used to override the <code>method</code>, <code>encType</code>, and <code>target</code> props respectively, and using them will fallback to native browser behavior.</li>
<li>If you need to use these props, use the HTML <code>&lt;form&gt;</code> element instead.</li>
</ul>
</li>
<li><p><strong><code>&lt;input type="file"&gt;</code></strong>: Using this input type when the <code>action</code> is a string will match browser behavior by submitting the filename instead of the file object.</p>
</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="search-form-that-leads-to-a-search-result-page">Search form that leads to a search result page</h3>
<p>You can create a search form that navigates to a search results page by passing the path as an <code>action</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/page.tsx"'><code>import Form from 'next/form'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/page.js"'><code>import Form from 'next/form'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      &lt;input name="query" /&gt;
      &lt;button type="submit"&gt;Submit&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p>When the user updates the query input field and submits the form, the form data will be encoded into the URL as search params, e.g. <code>/search?query=abc</code>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>If you pass an empty string <code>""</code> to <code>action</code>, the form will navigate to the same route with updated search params.</p>
</blockquote>
<p>On the results page, you can access the query using the <a href="#/docs/app/api-reference/file-conventions/page#searchparams-optional"><code>searchParams</code></a> <code>page.js</code> prop and use it to fetch data from an external source.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/search/page.tsx"'><code>import { getSearchResults } from '@/lib/search'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise&lt;{ [key: string]: string | string[] | undefined }&gt;
}) {
  const results = await getSearchResults((await searchParams).query)

  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/search/page.js"'><code>import { getSearchResults } from '@/lib/search'

export default async function SearchPage({ searchParams }) {
  const results = await getSearchResults((await searchParams).query)

  return &lt;div&gt;...&lt;/div&gt;
}</code></pre>
<p>When the <code>&lt;Form&gt;</code> becomes visible in the user's viewport, shared UI (such as <code>layout.js</code> and <code>loading.js</code>) on the <code>/search</code> page will be prefetched. On submission, the form will immediately navigate to the new route and show loading UI while the results are being fetched. You can design the fallback UI using <a href="#/docs/app/api-reference/file-conventions/loading"><code>loading.js</code></a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/search/loading.tsx"'><code>export default function Loading() {
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/search/loading.js"'><code>export default function Loading() {
  return &lt;div&gt;Loading...&lt;/div&gt;
}</code></pre>
<p>To cover cases when shared UI hasn't yet loaded, you can show instant feedback to the user using <a href="https://react.dev/reference/react-dom/hooks/useFormStatus"><code>useFormStatus</code></a>.</p>
<p>First, create a component that displays a loading state when the form is pending:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/ui/search-button.tsx"'><code>'use client'
import { useFormStatus } from 'react-dom'

export default function SearchButton() {
  const status = useFormStatus()
  return (
    &lt;button type="submit"&gt;{status.pending ? 'Searching...' : 'Search'}&lt;/button&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/ui/search-button.js"'><code>'use client'
import { useFormStatus } from 'react-dom'

export default function SearchButton() {
  const status = useFormStatus()
  return (
    &lt;button type="submit"&gt;{status.pending ? 'Searching...' : 'Search'}&lt;/button&gt;
  )
}</code></pre>
<p>Then, update the search form page to use the <code>SearchButton</code> component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/page.tsx"'><code>import Form from 'next/form'
import SearchButton from '@/ui/search-button'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      &lt;input name="query" /&gt;
      &lt;SearchButton /&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/page.js"'><code>import Form from 'next/form'
import SearchButton from '@/ui/search-button'

export default function Page() {
  return (
    &lt;Form action="/search"&gt;
      &lt;input name="query" /&gt;
      &lt;SearchButton /&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<h3 id="mutations-with-server-actions">Mutations with Server Actions</h3>
<p>You can perform mutations by passing a function to the <code>action</code> prop.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/posts/create/page.tsx"'><code>import Form from 'next/form'
import { createPost } from '@/posts/actions'

export default function Page() {
  return (
    &lt;Form action={createPost}&gt;
      &lt;input name="title" /&gt;
      {/* ... */}
      &lt;button type="submit"&gt;Create Post&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/posts/create/page.js"'><code>import Form from 'next/form'
import { createPost } from '@/posts/actions'

export default function Page() {
  return (
    &lt;Form action={createPost}&gt;
      &lt;input name="title" /&gt;
      {/* ... */}
      &lt;button type="submit"&gt;Create Post&lt;/button&gt;
    &lt;/Form&gt;
  )
}</code></pre>
<p>After a mutation, it's common to redirect to the new resource. You can use the <a href="#/docs/app/guides/redirecting"><code>redirect</code></a> function from <code>next/navigation</code> to navigate to the new post page.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Since the "destination" of the form submission is not known until the action is executed, <code>&lt;Form&gt;</code> cannot automatically prefetch shared UI.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/posts/actions.ts"'><code>'use server'
import { redirect } from 'next/navigation'

export async function createPost(formData: FormData) {
  // Create a new post
  // ...

  // Redirect to the new post
  redirect(\`/posts/\${data.id}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/posts/actions.js"'><code>'use server'
import { redirect } from 'next/navigation'

export async function createPost(formData) {
  // Create a new post
  // ...

  // Redirect to the new post
  redirect(\`/posts/\${data.id}\`)
}</code></pre>
<p>Then, in the new page, you can fetch data using the <code>params</code> prop:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="/app/posts/[id]/page.tsx"'><code>import { getPost } from '@/posts/data'

export default async function PostPage({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const data = await getPost(id)

  return (
    &lt;div&gt;
      &lt;h1&gt;{data.title}&lt;/h1&gt;
      {/* ... */}
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="/app/posts/[id]/page.js"'><code>import { getPost } from '@/posts/data'

export default async function PostPage({ params }) {
  const { id } = await params
  const data = await getPost(id)

  return (
    &lt;div&gt;
      &lt;h1&gt;{data.title}&lt;/h1&gt;
      {/* ... */}
    &lt;/div&gt;
  )
}</code></pre>
<p>See <a href="#/docs/app/getting-started/mutating-data">Mutating data</a> for more examples.</p>
`
})

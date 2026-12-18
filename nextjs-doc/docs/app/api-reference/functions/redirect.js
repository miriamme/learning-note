registerDocument("/docs/app/api-reference/functions/redirect", {
  ko: `<p><code>redirect</code> 함수는 <code>redirect</code>을 다른 URL로 설정할 수 있습니다. <code>redirect</code>은 Server 및 Client Components, <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> 및 <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>에서 렌더링하는 동안 사용할 수 있습니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ 서버 컴포넌트와 클라이언트 컴포넌트</a></p>
<p>스트리밍 컨텍스트에서 사용할 때, 이것은 클라이언트 측에 <code>redirect</code>을 방출하는 메타 태그를 삽입합니다. Server Action에서 <code>redirect</code>은 JavaScript가 사용할 때 클라이언트 측 내비게이션을 수행합니다. 진보적 인 향상 형태 제출을 위해 303 HTTP <code>redirect</code> 응답을 제공합니다. 그렇지 않으면 307 HTTP <code>redirect</code> 응답을 제공합니다. <a href="#/docs/app/getting-started/linking-and-navigating#streaming">↗ streaming context</a></p>
<p>리소스가 존재하지 않는 경우 <code>notFound</code> 함수를 대신 사용할 수 있습니다. <a href="#/docs/app/api-reference/functions/not-found">↗ notFound function</a></p>
<h2 id="reference">레퍼런스</h2>
<h3 id="parameters">매개변수</h3>
<p><code>redirect</code> 함수는 두 개의 인수를 허용합니다.</p>
<pre data-lang="js"><code>redirect(path, type)</code></pre>
<table>
<thead>
<tr>
<th>매개변수</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>path</code></td>
<td><code>string</code></td>
<td>리디렉션 URL. 상대 또는 절대 경로가 될 수 있습니다.</td>
</tr>
<tr>
<td><code>type</code></td>
<td><code>'replace'</code> (과태) 또는 <code>'push'</code> (과태 서버 동작)</td>
<td>수행하기 위해 리디렉션의 유형.</td>
</tr>
</tbody></table>
<p>기본적으로 <code>redirect</code>은 <a href="#/docs/app/getting-started/mutating-data">Server Actions</a>와 <code>replace</code>의 <code>push</code> (브라우저 기록 스택에 새로운 항목 추가)를 사용합니다. (브라우저 기록 스택의 현재 URL을 다시 입력). <code>type</code> 매개 변수를 지정하여 이 동작을 무시할 수 있습니다.</p>
<p><code>RedirectType</code> 객체는 <code>type</code> 매개 변수에 대한 사용 가능한 옵션을 포함합니다.</p>
<pre data-lang="ts"><code>import { redirect, RedirectType } from 'next/navigation'

redirect('/redirect-to', RedirectType.replace)
// or
redirect('/redirect-to', RedirectType.push)</code></pre>
<p><code>type</code> 매개 변수는 Server 컴포넌트에서 사용할 때 효과가 없습니다.</p>
<h3 id="returns">반환값</h3>
<p><code>redirect</code>은 값을 반환하지 않습니다.</p>
<h2 id="behavior">동작 방식</h2>
<ul>
<li>Server Actions 및 Route Handlers에서 <code>try/catch</code> 문명을 사용하면 <code>try</code> 블록 밖에서 리디렉션을 호출해야 합니다.</li>
<li>308 (Permanent) HTTP 대신 307 (Temporary)를 리디렉션하는 것을 선호한다면, 대신 <code>permanentRedirect</code> 기능을 사용할 수 있습니다. <a href="#/docs/app/api-reference/functions/permanentRedirect">↗ 영구적 인 기능</a></li>
<li><code>redirect</code>은 오류를 발생하므로 <code>try/catch</code> 문헌을 사용할 때 <code>try</code> 블록 밖에 호출해야 합니다.</li>
<li><code>redirect</code>은 렌더링 과정에서 클라이언트 컴포넌트에 호출 할 수 있지만 이벤트 핸들러에 없습니다. 대신 <code>useRouter</code> 후크를 사용할 수 있습니다. <a href="#/docs/app/api-reference/functions/use-router">↗ useRouter hook</a></li>
<li><code>redirect</code>은 절대 URL을 허용하고 <code>redirect</code>에 외부 링크에 사용할 수 있습니다.</li>
<li>렌더링 프로세스 전에 리디렉션하고 싶다면 <a href="#/docs/app/guides/redirecting#redirects-in-nextconfigjs">next.config.js</a> 또는 <a href="#/docs/app/guides/redirecting#nextresponseredirect-in-proxy">프록시</a>를 사용하십시오.</li>
</ul>
<h2 id="example">예제</h2>
<h3 id="server-component">Server Component</h3>
<p><code>redirect()</code> 함수를 호출하면 <code>NEXT_REDIRECT</code> 오류를 발생시키고, 그 경로 세그먼트의 렌더링을 종료합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/team/[id]/page.tsx"'><code>import { redirect } from 'next/navigation'

async function fetchTeam(id: string) {
  const res = await fetch('https://...')
  if (!res.ok) return undefined
  return res.json()
}

export default async function Profile({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const team = await fetchTeam(id)

  if (!team) {
    redirect('/login')
  }

  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/team/[id]/page.js"'><code>import { redirect } from 'next/navigation'

async function fetchTeam(id) {
  const res = await fetch('https://...')
  if (!res.ok) return undefined
  return res.json()
}

export default async function Profile({ params }) {
  const { id } = await params
  const team = await fetchTeam(id)

  if (!team) {
    redirect('/login')
  }

  // ...
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>redirect</code>은 TypeScript <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#never">never</a> 유형을 사용하므로 <code>return redirect()</code>를 사용하지 않아도 됩니다.</p>
</blockquote>
<h3 id="client-component">Client Component</h3>
<p><code>redirect</code>는 클라이언트 성분에서 직접 사용될 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/client-redirect.tsx"'><code>'use client'

import { redirect, usePathname } from 'next/navigation'

export function ClientRedirect() {
  const pathname = usePathname()

  if (pathname.startsWith('/admin') &amp;&amp; !pathname.includes('/login')) {
    redirect('/admin/login')
  }

  return &lt;div&gt;Login Page&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/client-redirect.jsx"'><code>'use client'

import { redirect, usePathname } from 'next/navigation'

export function ClientRedirect() {
  const pathname = usePathname()

  if (pathname.startsWith('/admin') &amp;&amp; !pathname.includes('/login')) {
    redirect('/admin/login')
  }

  return &lt;div&gt;Login Page&lt;/div&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p>Server-Side Rendering(SSR) 동안 초기 페이지 부하에 클라이언트 컴포넌트에서 <code>redirect</code>을 사용할 때 서버 측 <code>redirect</code>을 수행합니다.</p>
</blockquote>
<p><code>redirect</code>은 Server Action을 통해 클라이언트 컴포넌트에서 사용할 수 있습니다. <code>redirect</code>에 이벤트 핸들러를 사용하려면 <a href="#/docs/app/api-reference/functions/use-router">useRouter</a> Hook을 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/client-redirect.tsx"'><code>'use client'

import { navigate } from './actions'

export function ClientRedirect() {
  return (
    &lt;form action={navigate}&gt;
      &lt;input type="text" name="id" /&gt;
      &lt;button&gt;Submit&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { redirect } from 'next/navigation'

export async function navigate(data: FormData) {
  redirect(\`/posts/\${data.get('id')}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/client-redirect.jsx"'><code>'use client'

import { navigate } from './actions'

export function ClientRedirect() {
  return (
    &lt;form action={navigate}&gt;
      &lt;input type="text" name="id" /&gt;
      &lt;button&gt;Submit&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { redirect } from 'next/navigation'

export async function navigate(data) {
  redirect(\`/posts/\${data.get('id')}\`)
}</code></pre>
<h2 id="faq">FAQ</h2>
<h3 id="why-does-redirect-use-307-and-308"><code>redirect</code> 사용은 왜 307 및 308?</h3>
<p>리다이렉트()를 사용하면 상태 코드가 임시 리다이렉트를 위해 <code>307</code>이고, <code>308</code>은 영구 리다이렉트를 위해 주의해야 합니다. <code>302</code>년 전통적으로 임시 리디렉션을 위해 사용되었지만, <code>301</code>개의 영구 리디렉션을 위해, 많은 브라우저는 <code>POST</code>에서 요청 방법을 변경하여 <code>302</code>번을 사용할 때 요청을 얻게 됩니다.</p>
<p><code>/users</code>에서 <code>/people</code>로 리디렉션의 다음 예를 얻으시면 <code>POST</code> 요청을 <code>/users</code>로 만들고 새로운 사용자를 만들고 <code>302</code> 임시 리디렉션에 따라 요청 방법은 <code>POST</code>에서 <code>GET</code> 요청으로 변경됩니다. 이것은 새로운 사용자를 만들 때 의미를 만들지 않습니다. <code>/people</code>에 <code>POST</code> 요청을 만들고 <code>GET</code> 요청이 아닙니다.</p>
<p><code>307</code> 상태 코드의 도입은 요청 방법은 <code>POST</code>로 보존된다는 것을 의미합니다.</p>
<ul>
<li><code>302</code> - 임시 리디렉션은 <code>POST</code>에서 <code>GET</code>로 요청 방법을 변경합니다.</li>
<li><code>307</code> - 임시 리디렉션은 <code>POST</code>로 요청 방법을 보존합니다.</li>
</ul>
<p><code>redirect()</code> 메서드는 <code>307</code>를 기본적으로 사용합니다. <code>302</code> 임시 리디렉션 대신 요청 방법을 보존합니다. Server Action form 제출은 예외입니다. 브라우저는 <code>303</code> 응답을 사용하므로 <code>GET</code> 요청으로 리디렉션을 따릅니다. JavaScript가 사용할 때 Server Actions는 HTTP 리다이렉트 대신 클라이언트 측 내비게이션을 수행합니다.</p>
<p>HTTP Redirects에 대해 자세히 알아보세요. <a href="https://developer.mozilla.org/docs/Web/HTTP/Redirections">↗ 더 알아보기</a></p>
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
<td><code>redirect</code> 소개.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/functions/permanentRedirect">permanentRedirect</a>: 영구적인 함수의 API 참조.</li>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: Server Actions는 단일 왕복 응답 모델, 순차적 인 파견, 보안 및 캐싱 통합을 포함하여 Next.js에서 어떻게 작동합니까?</li>
</ul>
`,
  en: `<p>The <code>redirect</code> function allows you to redirect the user to another URL. <code>redirect</code> can be used while rendering in <a href="#/docs/app/getting-started/server-and-client-components">Server and Client Components</a>, <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>, and <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>.</p>
<p>When used in a <a href="#/docs/app/getting-started/linking-and-navigating#streaming">streaming context</a>, this will insert a meta tag to emit the redirect on the client side. In a Server Action, <code>redirect</code> performs a client-side navigation when JavaScript is available. For progressive enhancement form submissions, it serves a 303 HTTP redirect response. Otherwise, it serves a 307 HTTP redirect response.</p>
<p>If a resource doesn't exist, you can use the <a href="#/docs/app/api-reference/functions/not-found"><code>notFound</code> function</a> instead.</p>
<h2 id="reference">Reference</h2>
<h3 id="parameters">Parameters</h3>
<p>The <code>redirect</code> function accepts two arguments:</p>
<pre data-lang="js"><code>redirect(path, type)</code></pre>
<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>path</code></td>
<td><code>string</code></td>
<td>The URL to redirect to. Can be a relative or absolute path.</td>
</tr>
<tr>
<td><code>type</code></td>
<td><code>'replace'</code> (default) or <code>'push'</code> (default in Server Actions)</td>
<td>The type of redirect to perform.</td>
</tr>
</tbody></table>
<p>By default, <code>redirect</code> will use <code>push</code> (adding a new entry to the browser history stack) in <a href="#/docs/app/getting-started/mutating-data">Server Actions</a> and <code>replace</code> (replacing the current URL in the browser history stack) everywhere else. You can override this behavior by specifying the <code>type</code> parameter.</p>
<p>The <code>RedirectType</code> object contains the available options for the <code>type</code> parameter.</p>
<pre data-lang="ts"><code>import { redirect, RedirectType } from 'next/navigation'

redirect('/redirect-to', RedirectType.replace)
// or
redirect('/redirect-to', RedirectType.push)</code></pre>
<p>The <code>type</code> parameter has no effect when used in Server Components.</p>
<h3 id="returns">Returns</h3>
<p><code>redirect</code> does not return a value.</p>
<h2 id="behavior">Behavior</h2>
<ul>
<li>In Server Actions and Route Handlers, redirect should be called <strong>outside</strong> the <code>try</code> block when using <code>try/catch</code> statements.</li>
<li>If you prefer to return a 308 (Permanent) HTTP redirect instead of 307 (Temporary), you can use the <a href="#/docs/app/api-reference/functions/permanentRedirect"><code>permanentRedirect</code> function</a> instead.</li>
<li><code>redirect</code> throws an error so it should be called <strong>outside</strong> the <code>try</code> block when using <code>try/catch</code> statements.</li>
<li><code>redirect</code> can be called in Client Components during the rendering process but not in event handlers. You can use the <a href="#/docs/app/api-reference/functions/use-router"><code>useRouter</code> hook</a> instead.</li>
<li><code>redirect</code> also accepts absolute URLs and can be used to redirect to external links.</li>
<li>If you'd like to redirect before the render process, use <a href="#/docs/app/guides/redirecting#redirects-in-nextconfigjs"><code>next.config.js</code></a> or <a href="#/docs/app/guides/redirecting#nextresponseredirect-in-proxy">Proxy</a>.</li>
</ul>
<h2 id="example">Example</h2>
<h3 id="server-component">Server Component</h3>
<p>Invoking the <code>redirect()</code> function throws a <code>NEXT_REDIRECT</code> error and terminates rendering of the route segment in which it was thrown.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/team/[id]/page.tsx"'><code>import { redirect } from 'next/navigation'

async function fetchTeam(id: string) {
  const res = await fetch('https://...')
  if (!res.ok) return undefined
  return res.json()
}

export default async function Profile({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const team = await fetchTeam(id)

  if (!team) {
    redirect('/login')
  }

  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/team/[id]/page.js"'><code>import { redirect } from 'next/navigation'

async function fetchTeam(id) {
  const res = await fetch('https://...')
  if (!res.ok) return undefined
  return res.json()
}

export default async function Profile({ params }) {
  const { id } = await params
  const team = await fetchTeam(id)

  if (!team) {
    redirect('/login')
  }

  // ...
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>redirect</code> does not require you to use <code>return redirect()</code> as it uses the TypeScript <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#never"><code>never</code></a> type.</p>
</blockquote>
<h3 id="client-component">Client Component</h3>
<p><code>redirect</code> can be directly used in a Client Component.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/client-redirect.tsx"'><code>'use client'

import { redirect, usePathname } from 'next/navigation'

export function ClientRedirect() {
  const pathname = usePathname()

  if (pathname.startsWith('/admin') &amp;&amp; !pathname.includes('/login')) {
    redirect('/admin/login')
  }

  return &lt;div&gt;Login Page&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/client-redirect.jsx"'><code>'use client'

import { redirect, usePathname } from 'next/navigation'

export function ClientRedirect() {
  const pathname = usePathname()

  if (pathname.startsWith('/admin') &amp;&amp; !pathname.includes('/login')) {
    redirect('/admin/login')
  }

  return &lt;div&gt;Login Page&lt;/div&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>When using <code>redirect</code> in a Client Component on initial page load during Server-Side Rendering (SSR), it will perform a server-side redirect.</p>
</blockquote>
<p><code>redirect</code> can be used in a Client Component through a Server Action. If you need to use an event handler to redirect the user, you can use the <a href="#/docs/app/api-reference/functions/use-router"><code>useRouter</code></a> hook.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/client-redirect.tsx"'><code>'use client'

import { navigate } from './actions'

export function ClientRedirect() {
  return (
    &lt;form action={navigate}&gt;
      &lt;input type="text" name="id" /&gt;
      &lt;button&gt;Submit&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { redirect } from 'next/navigation'

export async function navigate(data: FormData) {
  redirect(\`/posts/\${data.get('id')}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/client-redirect.jsx"'><code>'use client'

import { navigate } from './actions'

export function ClientRedirect() {
  return (
    &lt;form action={navigate}&gt;
      &lt;input type="text" name="id" /&gt;
      &lt;button&gt;Submit&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { redirect } from 'next/navigation'

export async function navigate(data) {
  redirect(\`/posts/\${data.get('id')}\`)
}</code></pre>
<h2 id="faq">FAQ</h2>
<h3 id="why-does-redirect-use-307-and-308">Why does <code>redirect</code> use 307 and 308?</h3>
<p>When using <code>redirect()</code> you may notice that the status codes used are <code>307</code> for a temporary redirect, and <code>308</code> for a permanent redirect. While traditionally a <code>302</code> was used for a temporary redirect, and a <code>301</code> for a permanent redirect, many browsers changed the request method of the redirect, from a <code>POST</code> to <code>GET</code> request when using a <code>302</code>, regardless of the origins request method.</p>
<p>Taking the following example of a redirect from <code>/users</code> to <code>/people</code>, if you make a <code>POST</code> request to <code>/users</code> to create a new user, and are conforming to a <code>302</code> temporary redirect, the request method will be changed from a <code>POST</code> to a <code>GET</code> request. This doesn't make sense, as to create a new user, you should be making a <code>POST</code> request to <code>/people</code>, and not a <code>GET</code> request.</p>
<p>The introduction of the <code>307</code> status code means that the request method is preserved as <code>POST</code>.</p>
<ul>
<li><code>302</code> - Temporary redirect, will change the request method from <code>POST</code> to <code>GET</code></li>
<li><code>307</code> - Temporary redirect, will preserve the request method as <code>POST</code></li>
</ul>
<p>The <code>redirect()</code> method uses a <code>307</code> by default, instead of a <code>302</code> temporary redirect, meaning the request method is preserved. Server Action form submissions are an exception: they use a <code>303</code> response so the browser follows the redirect with a <code>GET</code> request. When JavaScript is available, Server Actions perform a client-side navigation instead of an HTTP redirect.</p>
<p><a href="https://developer.mozilla.org/docs/Web/HTTP/Redirections">Learn more</a> about HTTP Redirects.</p>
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
<td><code>redirect</code> introduced.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/functions/permanentRedirect">permanentRedirect</a>: API Reference for the permanentRedirect function.</li>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: How Server Actions work in Next.js, including the single-roundtrip response model, sequential dispatch, security, and caching integration.</li>
</ul>
`
})

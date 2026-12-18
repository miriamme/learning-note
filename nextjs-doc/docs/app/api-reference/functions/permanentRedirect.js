registerDocument("/docs/app/api-reference/functions/permanentRedirect", {
  ko: `<p><code>permanentRedirect</code> 함수는 사용자가 다른 URL로 리디렉션할 수 있습니다. <code>permanentRedirect</code>은 Server Components, Client Components, <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> 및 <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>에서 사용할 수 있습니다.</p>
<p>스트리밍 컨텍스트에서 사용할 때, 이 메타 태그를 삽입하여 클라이언트 측에 리디렉션을 방출합니다. Server Action에서 <code>permanentRedirect</code>은 JavaScript가 사용할 때 클라이언트 측 내비게이션을 수행합니다. 진보적 인 향상 형태 제출을 위해 303 HTTP 리디렉션 응답을 제공합니다. 그렇지 않으면 308 (Permanent) HTTP 리디렉션 응답을 제공합니다.</p>
<p>리소스가 존재하지 않는 경우 <code>notFound</code> 함수를 대신 사용할 수 있습니다. <a href="#/docs/app/api-reference/functions/not-found">↗ notFound function</a></p>
<h2 id="parameters">매개변수</h2>
<p><code>permanentRedirect</code> 함수는 두 개의 인수를 허용합니다.</p>
<pre data-lang="js"><code>permanentRedirect(path, type)</code></pre>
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
<p>기본적으로 <code>permanentRedirect</code>은 <a href="#/docs/app/getting-started/mutating-data">Server Actions</a>와 <code>replace</code>의 <code>push</code> (브라우저 기록 스택에 새로운 항목 추가)를 사용합니다. (브라우저 기록 스택의 현재 URL을 다시 입력). <code>type</code> 매개 변수를 지정하여 이 동작을 무시할 수 있습니다.</p>
<p><code>RedirectType</code> 객체는 <code>type</code> 매개 변수에 대한 사용 가능한 옵션을 포함합니다.</p>
<pre data-lang="ts"><code>import { permanentRedirect, RedirectType } from 'next/navigation'

permanentRedirect('/redirect-to', RedirectType.replace)
// or
permanentRedirect('/redirect-to', RedirectType.push)</code></pre>
<p><code>type</code> 매개 변수는 Server 컴포넌트에서 사용할 때 효과가 없습니다.</p>
<h2 id="returns">반환값</h2>
<p><code>permanentRedirect</code>은 값을 반환하지 않습니다.</p>
<h2 id="behavior">동작 방식</h2>
<ul>
<li>Server Actions 및 Route Handlers에서 <code>permanentRedirect</code>은 오류를 발생시키기 때문에 <code>try/catch</code> 문명을 사용하여 <code>try</code> 블록 밖에 호출해야 합니다.</li>
<li>307 (Temporary) HTTP <code>redirect</code> 대신 308 (Permanent)를 반환하는 것을 선호하면 대신 <code>redirect</code> 기능을 사용할 수 있습니다. <a href="#/docs/app/api-reference/functions/redirect">↗ 리디렉션 함수</a></li>
</ul>
<h2 id="example">예제</h2>
<p><code>permanentRedirect()</code> 함수를 호출하면 <code>NEXT_REDIRECT</code> 오류를 발생시키고, 그 경로 세그먼트의 렌더링을 종료합니다.</p>
<pre data-lang='jsx title="app/team/[id]/page.js"'><code>import { permanentRedirect } from 'next/navigation'

async function fetchTeam(id) {
  const res = await fetch('https://...')
  if (!res.ok) return undefined
  return res.json()
}

export default async function Profile({ params }) {
  const { id } = await params
  const team = await fetchTeam(id)
  if (!team) {
    permanentRedirect('/login')
  }

  // ...
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>permanentRedirect</code>은 TypeScript <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#never">never</a> 유형을 사용하므로 <code>return permanentRedirect()</code>를 사용하지 않아도 됩니다.</p>
</blockquote>
<ul>
<li>리디렉션: 리디렉션 함수의 API 참조. <a href="#/docs/app/api-reference/functions/redirect">↗ redirect</a></li>
</ul>
`,
  en: `<p>The <code>permanentRedirect</code> function allows you to redirect the user to another URL. <code>permanentRedirect</code> can be used in Server Components, Client Components, <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>, and <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>.</p>
<p>When used in a streaming context, this will insert a meta tag to emit the redirect on the client side. In a Server Action, <code>permanentRedirect</code> performs a client-side navigation when JavaScript is available. For progressive enhancement form submissions, it serves a 303 HTTP redirect response. Otherwise, it serves a 308 (Permanent) HTTP redirect response.</p>
<p>If a resource doesn't exist, you can use the <a href="#/docs/app/api-reference/functions/not-found"><code>notFound</code> function</a> instead.</p>
<h2 id="parameters">Parameters</h2>
<p>The <code>permanentRedirect</code> function accepts two arguments:</p>
<pre data-lang="js"><code>permanentRedirect(path, type)</code></pre>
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
<p>By default, <code>permanentRedirect</code> will use <code>push</code> (adding a new entry to the browser history stack) in <a href="#/docs/app/getting-started/mutating-data">Server Actions</a> and <code>replace</code> (replacing the current URL in the browser history stack) everywhere else. You can override this behavior by specifying the <code>type</code> parameter.</p>
<p>The <code>RedirectType</code> object contains the available options for the <code>type</code> parameter.</p>
<pre data-lang="ts"><code>import { permanentRedirect, RedirectType } from 'next/navigation'

permanentRedirect('/redirect-to', RedirectType.replace)
// or
permanentRedirect('/redirect-to', RedirectType.push)</code></pre>
<p>The <code>type</code> parameter has no effect when used in Server Components.</p>
<h2 id="returns">Returns</h2>
<p><code>permanentRedirect</code> does not return a value.</p>
<h2 id="behavior">Behavior</h2>
<ul>
<li>In Server Actions and Route Handlers, <code>permanentRedirect</code> should be called <strong>outside</strong> the <code>try</code> block when using <code>try/catch</code> statements because it throws an error.</li>
<li>If you prefer to return a 307 (Temporary) HTTP redirect instead of 308 (Permanent), you can use the <a href="#/docs/app/api-reference/functions/redirect"><code>redirect</code> function</a> instead.</li>
</ul>
<h2 id="example">Example</h2>
<p>Invoking the <code>permanentRedirect()</code> function throws a <code>NEXT_REDIRECT</code> error and terminates rendering of the route segment in which it was thrown.</p>
<pre data-lang='jsx title="app/team/[id]/page.js"'><code>import { permanentRedirect } from 'next/navigation'

async function fetchTeam(id) {
  const res = await fetch('https://...')
  if (!res.ok) return undefined
  return res.json()
}

export default async function Profile({ params }) {
  const { id } = await params
  const team = await fetchTeam(id)
  if (!team) {
    permanentRedirect('/login')
  }

  // ...
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>permanentRedirect</code> does not require you to use <code>return permanentRedirect()</code> as it uses the TypeScript <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#never"><code>never</code></a> type.</p>
</blockquote>
<ul>
<li><a href="#/docs/app/api-reference/functions/redirect">redirect</a>: API Reference for the redirect function.</li>
</ul>
`
})

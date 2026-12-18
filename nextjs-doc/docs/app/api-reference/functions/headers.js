registerDocument("/docs/app/api-reference/functions/headers", {
  ko: `<p><code>headers</code>은 서버 컴포넌트에서 HTTP 수신 요청 <code>headers</code>을 읽을 수있는 async 함가져오기니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ Server Component</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { headers } from 'next/headers'

export default async function Page() {
  const headersList = await headers()
  const userAgent = headersList.get('user-agent')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { headers } from 'next/headers'

export default async function Page() {
  const headersList = await headers()
  const userAgent = headersList.get('user-agent')
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<h3 id="parameters">매개변수</h3>
<p><code>headers</code>은 어떤 매개 변수를 가지고 있지 않습니다.</p>
<h3 id="returns">반환값</h3>
<p><code>headers</code>는 읽기 전용 웹 헤더 객체를 반환합니다. <a href="https://developer.mozilla.org/docs/Web/API/Headers">↗ Web Headers</a></p>
<ul>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/entries">Headers.entries()</a>: <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Iteration_protocols">iterator</a>를 돌려 이 객체에 포함된 모든 키/값 쌍을 통해 이동할 수 있습니다.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/forEach">Headers.forEach()</a>: 이 <code>Headers</code> 객체의 각 키/값 쌍을 위해 한 번 제공된 함수를 실행합니다.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/get">Headers.get()</a>: 주어진 이름과 헤더 안에 있는 헤더의 모든 값의 <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String">문자열</a>을 반환합니다.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/has">Headers.has()</a>: <code>Headers</code> 객체가 특정 헤더를 포함 여부를 결정하는 불린을 반환합니다.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/keys">Headers.keys()</a>: <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Iteration_protocols">iterator</a>를 돌려 이 객체에 포함된 키/값 쌍의 모든 키를 통해 이동할 수 있습니다.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/values">Headers.values()</a>: <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Iteration_protocols">iterator</a>를 돌려 이 객체에 포함된 키/값 쌍의 모든 값을 통해 이동할 수 있습니다.</li>
</ul>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li><code>headers</code>은 약속을 반환하는 비동기 함가져오기니다. <a href="https://react.dev/reference/react/use">use</a> <code>async/await</code> 또는 React의 <code>use</code> 함수를 사용해야 합니다.<ul>
<li>버전 14 및 이전 버전에서는 <code>headers</code>은 동시 함수였습니다. 뒤로 호환성을 돕기 위해, 당신은 여전히 Next.js 15에서 비동기적으로 접근할 수 있지만,이 행동은 미래에 나타날 것입니다.</li>
</ul>
</li>
<li><code>headers</code>이 읽기 전용이므로 <code>set</code> 또는 <code>delete</code>가 나가는 요청 <code>headers</code>이 불가능합니다.</li>
<li><code>headers</code>은 반환된 값이 시간보다 앞서 알려지지 않는 요청 시간 API입니다. 이를 사용하여 동적인 렌더링으로 경로를 선택합니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a> <a href="#/docs/app/glossary#dynamic-rendering">↗ dynamic rendering</a></li>
<li><a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a> 경계선의 <code>headers()</code> 외를 호출하는 <a href="#/docs/app/getting-started/caching">캐시 컴포넌트</a>는 미리 렌더링 된 경로가 방지합니다. 다음을 참조하십시오. JS는 고정 옵션을 미리 렌더링하는 동안 실행 시간 데이터를 발생합니다. <a href="https://nextjs.org/docs/messages/blocking-prerender-runtime">↗ Next.js encountered runtime data during prerendering</a></li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="using-the-authorization-header">Authorization 헤더를 사용하여</h3>
<pre data-lang='jsx title="app/page.js"'><code>import { headers } from 'next/headers'

export default async function Page() {
  const authorization = (await headers()).get('authorization')
  const res = await fetch('...', {
    headers: { authorization }, // Forward the authorization header
  })
  const user = await res.json()

  return &lt;h1&gt;{user.name}&lt;/h1&gt;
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
<td><code>headers</code>은 이제 동기화 기능입니다. <a href="#/docs/app/guides/upgrading/codemods#150">codemod</a>는 사용할 수 있습니다.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>headers</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>headers</code> is an <strong>async</strong> function that allows you to <strong>read</strong> the HTTP incoming request headers from a <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { headers } from 'next/headers'

export default async function Page() {
  const headersList = await headers()
  const userAgent = headersList.get('user-agent')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { headers } from 'next/headers'

export default async function Page() {
  const headersList = await headers()
  const userAgent = headersList.get('user-agent')
}</code></pre>
<h2 id="reference">Reference</h2>
<h3 id="parameters">Parameters</h3>
<p><code>headers</code> does not take any parameters.</p>
<h3 id="returns">Returns</h3>
<p><code>headers</code> returns a <strong>read-only</strong> <a href="https://developer.mozilla.org/docs/Web/API/Headers">Web Headers</a> object.</p>
<ul>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/entries"><code>Headers.entries()</code></a>: Returns an <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Iteration_protocols"><code>iterator</code></a> allowing to go through all key/value pairs contained in this object.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/forEach"><code>Headers.forEach()</code></a>: Executes a provided function once for each key/value pair in this <code>Headers</code> object.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/get"><code>Headers.get()</code></a>: Returns a <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String"><code>String</code></a> sequence of all the values of a header within a <code>Headers</code> object with a given name.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/has"><code>Headers.has()</code></a>: Returns a boolean stating whether a <code>Headers</code> object contains a certain header.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/keys"><code>Headers.keys()</code></a>: Returns an <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Iteration_protocols"><code>iterator</code></a> allowing you to go through all keys of the key/value pairs contained in this object.</li>
<li><a href="https://developer.mozilla.org/docs/Web/API/Headers/values"><code>Headers.values()</code></a>: Returns an <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Iteration_protocols"><code>iterator</code></a> allowing you to go through all values of the key/value pairs contained in this object.</li>
</ul>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li><code>headers</code> is an <strong>asynchronous</strong> function that returns a promise. You must use <code>async/await</code> or React's <a href="https://react.dev/reference/react/use"><code>use</code></a> function.<ul>
<li>In version 14 and earlier, <code>headers</code> was a synchronous function. To help with backwards compatibility, you can still access it synchronously in Next.js 15, but this behavior will be deprecated in the future.</li>
</ul>
</li>
<li>Since <code>headers</code> is read-only, you cannot <code>set</code> or <code>delete</code> the outgoing request headers.</li>
<li><code>headers</code> is a <a href="#/docs/app/glossary#request-time-apis">Request-time API</a> whose returned values cannot be known ahead of time. Using it in will opt a route into <strong><a href="#/docs/app/glossary#dynamic-rendering">dynamic rendering</a></strong>.</li>
<li>With <a href="#/docs/app/getting-started/caching">Cache Components</a>, calling <code>headers()</code> outside of a <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> boundary prevents the route from being prerendered. See <a href="https://nextjs.org/docs/messages/blocking-prerender-runtime">Next.js encountered runtime data during prerendering</a> for fix options.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="using-the-authorization-header">Using the Authorization header</h3>
<pre data-lang='jsx title="app/page.js"'><code>import { headers } from 'next/headers'

export default async function Page() {
  const authorization = (await headers()).get('authorization')
  const res = await fetch('...', {
    headers: { authorization }, // Forward the authorization header
  })
  const user = await res.json()

  return &lt;h1&gt;{user.name}&lt;/h1&gt;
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
<td><code>headers</code> is now an async function. A <a href="#/docs/app/guides/upgrading/codemods#150">codemod</a> is available.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>headers</code> introduced.</td>
</tr>
</tbody></table>
`
})

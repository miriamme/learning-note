registerDocument("/docs/app/api-reference/functions/draft-mode", {
  ko: `<p><code>draftMode</code>은 동기화 기능으로 <a href="#/docs/app/guides/draft-mode">Draft Mode</a>를 활성화하고 비활성화할 수 있으며, Draft Mode가 <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a>에서 활성화된 경우 확인 가능합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { draftMode } from 'next/headers'

export default async function Page() {
  const { isEnabled } = await draftMode()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { draftMode } from 'next/headers'

export default async function Page() {
  const { isEnabled } = await draftMode()
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<p>다음 방법 및 속성은 다음과 같습니다.</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>isEnabled</code></td>
<td>Draft Mode가 활성화된 경우를 나타내는 boolean 값입니다.</td>
</tr>
<tr>
<td><code>enable()</code></td>
<td>쿠키 설정(<code>__prerender_bypass</code>)에 의해 Route Handler의 Draft Mode를 활성화합니다.</td>
</tr>
<tr>
<td><code>disable()</code></td>
<td>쿠키를 삭제하여 Route Handler의 Draft 모드를 비활성화합니다.</td>
</tr>
</tbody></table>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li><code>draftMode</code>은 약속을 반환하는 비동기 함가져오기니다. <a href="https://react.dev/reference/react/use">use</a> <code>async/await</code> 또는 React의 <code>use</code> 함수를 사용해야 합니다.<ul>
<li>버전 14 및 이전 버전에서는 <code>draftMode</code>은 동시 함수였습니다. 뒤로 호환성을 돕기 위해, 당신은 여전히 Next.js 15에서 비동기적으로 접근할 수 있지만,이 행동은 미래에 나타날 것입니다.</li>
</ul>
</li>
<li>새로운 우회 쿠키 값은 <code>next build</code>을 실행하는 때마다 생성됩니다. 이것은 우회 쿠키가 추측 할 수 없다는 것을 보장합니다.</li>
<li>Draft Mode를 로컬로 테스트하려면 브라우저가 타사 쿠키 및 로컬 스토리지 액세스를 허용해야 합니다.</li>
<li><a href="#/docs/app/api-reference/functions/draft-mode#checking-if-draft-mode-is-enabled">isEnabled</a>은 캐싱 지시어 범위 내에서 읽을 수 있습니다. <code>cookies()</code> 및 <code>headers()</code> 같은 다른 실행 API는 다이어그램이 활성화될 때 캐싱 지시어 범위 내에서 허용되지 않습니다. <a href="#/docs/app/api-reference/directives/use-cache">↗ caching directive</a></li>
<li>캐싱 지시어 범위 내에서 <code>enable()</code> 또는 <code>disable()</code>를 호출하면 오류를 발생시킵니다.</li>
<li>Draft Mode가 활성화되면 모든 요청에서 캐싱 지시어 범위의 모든 함수와 컴포넌트가 캐시에 저장되지 않습니다. 이것은 초안 내용이 항상 신선합니다.</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="enabling-draft-mode">Draft 모드를 활성화</h3>
<p>Draft Mode를 활성화하려면 새로운 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>를 만들고 <code>enable()</code> 메소드를 호출하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/draft/route.ts"'><code>import { draftMode } from 'next/headers'

export async function GET(request: Request) {
  const draft = await draftMode()
  draft.enable()
  return new Response('Draft mode is enabled')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/draft/route.js"'><code>import { draftMode } from 'next/headers'

export async function GET(request) {
  const draft = await draftMode()
  draft.enable()
  return new Response('Draft mode is enabled')
}</code></pre>
<h3 id="disabling-draft-mode">Draft 모드를 비활성화</h3>
<p>기본적으로 브라우저가 닫을 때 Draft Mode session이 종료됩니다.</p>
<p>수동으로 Draft 모드를 비활성화하려면 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>의 <code>disable()</code> 메소드를 호출하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/draft/route.ts"'><code>import { draftMode } from 'next/headers'

export async function GET(request: Request) {
  const draft = await draftMode()
  draft.disable()
  return new Response('Draft mode is disabled')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/draft/route.js"'><code>import { draftMode } from 'next/headers'

export async function GET(request) {
  const draft = await draftMode()
  draft.disable()
  return new Response('Draft mode is disabled')
}</code></pre>
<p>그런 다음 Route Handler를 호출 할 요청을 보내주십시오. <code>&lt;Link&gt;</code> 컴포넌트를 사용하여 루트를 호출하면 실수로 prefetch에 쿠키를 삭제하는 <code>prefetch={false}</code>를 통과해야 합니다. <a href="#/docs/app/api-reference/components/link">↗ &lt;Link&gt; component</a></p>
<h3 id="checking-if-draft-mode-is-enabled">Draft Mode가 활성화된 경우 확인</h3>
<p>Draft Mode가 <code>isEnabled</code> 속성을 가진 Server Component에서 활성화된 경우 확인할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { draftMode } from 'next/headers'

export default async function Page() {
  const { isEnabled } = await draftMode()
  return (
    &lt;main&gt;
      &lt;h1&gt;My Blog Post&lt;/h1&gt;
      &lt;p&gt;Draft Mode is currently {isEnabled ? 'Enabled' : 'Disabled'}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { draftMode } from 'next/headers'

export default async function Page() {
  const { isEnabled } = await draftMode()
  return (
    &lt;main&gt;
      &lt;h1&gt;My Blog Post&lt;/h1&gt;
      &lt;p&gt;Draft Mode is currently {isEnabled ? 'Enabled' : 'Disabled'}&lt;/p&gt;
    &lt;/main&gt;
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
<td><code>v15.0.0-RC</code></td>
<td><code>draftMode</code>은 이제 동기화 기능입니다. <a href="#/docs/app/guides/upgrading/codemods#150">codemod</a>는 사용할 수 있습니다.</td>
</tr>
<tr>
<td><code>v13.4.0</code></td>
<td><code>draftMode</code> 소개.</td>
</tr>
</tbody></table>
<h2 id="next-steps">다음 단계</h2>
<p>이 단계별 가이드를 사용하여 Draft Mode를 사용하는 방법을 알아보세요.</p>
<ul>
<li><a href="#/docs/app/guides/draft-mode">Draft Mode</a>: 요청을 위해 Bypass Next.js 캐싱을 요청하기 위해 편집기는 헤드리스 CMS에서 언published 콘텐츠를 미리보기 할 수 있습니다.</li>
</ul>
`,
  en: `<p><code>draftMode</code> is an <strong>async</strong> function allows you to enable and disable <a href="#/docs/app/guides/draft-mode">Draft Mode</a>, as well as check if Draft Mode is enabled in a <a href="#/docs/app/getting-started/server-and-client-components">Server Component</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { draftMode } from 'next/headers'

export default async function Page() {
  const { isEnabled } = await draftMode()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { draftMode } from 'next/headers'

export default async function Page() {
  const { isEnabled } = await draftMode()
}</code></pre>
<h2 id="reference">Reference</h2>
<p>The following methods and properties are available:</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>isEnabled</code></td>
<td>A boolean value that indicates if Draft Mode is enabled.</td>
</tr>
<tr>
<td><code>enable()</code></td>
<td>Enables Draft Mode in a Route Handler by setting a cookie (<code>__prerender_bypass</code>).</td>
</tr>
<tr>
<td><code>disable()</code></td>
<td>Disables Draft Mode in a Route Handler by deleting a cookie.</td>
</tr>
</tbody></table>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li><code>draftMode</code> is an <strong>asynchronous</strong> function that returns a promise. You must use <code>async/await</code> or React’s <a href="https://react.dev/reference/react/use"><code>use</code></a> function.<ul>
<li>In version 14 and earlier, <code>draftMode</code> was a synchronous function. To help with backwards compatibility, you can still access it synchronously in Next.js 15, but this behavior will be deprecated in the future.</li>
</ul>
</li>
<li>A new bypass cookie value will be generated each time you run <code>next build</code>. This ensures that the bypass cookie can’t be guessed.</li>
<li>To test Draft Mode locally over HTTP, your browser will need to allow third-party cookies and local storage access.</li>
<li><a href="#/docs/app/api-reference/functions/draft-mode#checking-if-draft-mode-is-enabled"><code>isEnabled</code></a> is readable inside a <a href="#/docs/app/api-reference/directives/use-cache">caching directive</a> scope. Other runtime APIs like <code>cookies()</code> and <code>headers()</code> are not allowed inside caching directive scopes, even when Draft Mode is active.</li>
<li>Calling <code>enable()</code> or <code>disable()</code> inside a caching directive scope will throw an error.</li>
<li>When Draft Mode is enabled, all functions and components under a caching directive scope re-execute on every request and results are not saved to the cache. This ensures draft content is always fresh.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="enabling-draft-mode">Enabling Draft Mode</h3>
<p>To enable Draft Mode, create a new <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> and call the <code>enable()</code> method:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/draft/route.ts"'><code>import { draftMode } from 'next/headers'

export async function GET(request: Request) {
  const draft = await draftMode()
  draft.enable()
  return new Response('Draft mode is enabled')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/draft/route.js"'><code>import { draftMode } from 'next/headers'

export async function GET(request) {
  const draft = await draftMode()
  draft.enable()
  return new Response('Draft mode is enabled')
}</code></pre>
<h3 id="disabling-draft-mode">Disabling Draft Mode</h3>
<p>By default, the Draft Mode session ends when the browser is closed.</p>
<p>To disable Draft Mode manually, call the <code>disable()</code> method in your <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/draft/route.ts"'><code>import { draftMode } from 'next/headers'

export async function GET(request: Request) {
  const draft = await draftMode()
  draft.disable()
  return new Response('Draft mode is disabled')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/draft/route.js"'><code>import { draftMode } from 'next/headers'

export async function GET(request) {
  const draft = await draftMode()
  draft.disable()
  return new Response('Draft mode is disabled')
}</code></pre>
<p>Then, send a request to invoke the Route Handler. If calling the route using the <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code> component</a>, you must pass <code>prefetch={false}</code> to prevent accidentally deleting the cookie on prefetch.</p>
<h3 id="checking-if-draft-mode-is-enabled">Checking if Draft Mode is enabled</h3>
<p>You can check if Draft Mode is enabled in a Server Component with the <code>isEnabled</code> property:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { draftMode } from 'next/headers'

export default async function Page() {
  const { isEnabled } = await draftMode()
  return (
    &lt;main&gt;
      &lt;h1&gt;My Blog Post&lt;/h1&gt;
      &lt;p&gt;Draft Mode is currently {isEnabled ? 'Enabled' : 'Disabled'}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { draftMode } from 'next/headers'

export default async function Page() {
  const { isEnabled } = await draftMode()
  return (
    &lt;main&gt;
      &lt;h1&gt;My Blog Post&lt;/h1&gt;
      &lt;p&gt;Draft Mode is currently {isEnabled ? 'Enabled' : 'Disabled'}&lt;/p&gt;
    &lt;/main&gt;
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
<td><code>v15.0.0-RC</code></td>
<td><code>draftMode</code> is now an async function. A <a href="#/docs/app/guides/upgrading/codemods#150">codemod</a> is available.</td>
</tr>
<tr>
<td><code>v13.4.0</code></td>
<td><code>draftMode</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="next-steps">Next Steps</h2>
<p>Learn how to use Draft Mode with this step-by-step guide.</p>
<ul>
<li><a href="#/docs/app/guides/draft-mode">Draft Mode</a>: Bypass Next.js caching for a request so editors can preview unpublished content from a headless CMS.</li>
</ul>
`
})

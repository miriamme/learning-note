registerDocument("/docs/app/api-reference/functions/cookies", {
  ko: `<p><code>cookies</code>은 <a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트</a>에서 HTTP 수신 요청 <code>cookies</code>을 읽을 수 있고 <a href="#/docs/app/getting-started/mutating-data">Server Functions</a> 또는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>에서 <code>cookies</code>을 읽거나 읽는 동기화 기능입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/page.js"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<h3 id="methods">메서드</h3>
<p>다음과 같은 방법</p>
<table>
<thead>
<tr>
<th>메서드</th>
<th>반환 유형</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>get('name')</code></td>
<td>Object</td>
<td>쿠키 이름을 수락하고 이름과 값을 가진 객체를 반환합니다.</td>
</tr>
<tr>
<td><code>getAll()</code></td>
<td>개체의 배열</td>
<td>일치하는 이름과 모든 쿠키 목록 반환.</td>
</tr>
<tr>
<td><code>has('name')</code></td>
<td>Boolean</td>
<td>쿠키 이름을 수락하고 쿠키가 존재하는 경우 boolean을 반환합니다.</td>
</tr>
<tr>
<td><code>set(name, value, options)</code></td>
<td>-</td>
<td>쿠키 이름, 값 및 옵션 및 사용은 사용 요청 쿠키를 설정합니다.</td>
</tr>
<tr>
<td><code>delete(name)</code></td>
<td>-</td>
<td>쿠키 이름과 쿠키를 삭제합니다.</td>
</tr>
<tr>
<td><code>toString()</code></td>
<td>문자열</td>
<td>쿠키의 문자열 표현을 반환합니다.</td>
</tr>
</tbody></table>
<h3 id="options">옵션</h3>
<p>쿠키를 설정할 때 <code>options</code> 객체의 다음 속성이 지원됩니다.</p>
<table>
<thead>
<tr>
<th>옵션</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>name</code></td>
<td>문자열</td>
<td>쿠키의 이름을 지정합니다.</td>
</tr>
<tr>
<td><code>value</code></td>
<td>문자열</td>
<td>쿠키에 저장될 값을 지정합니다.</td>
</tr>
<tr>
<td><code>expires</code></td>
<td>이름 *</td>
<td>쿠키가 만료될 때 정확한 날짜를 뺍니다.</td>
</tr>
<tr>
<td><code>maxAge</code></td>
<td>이름 *</td>
<td>쿠키의 수명을 초 단위로 설정합니다.</td>
</tr>
<tr>
<td><code>domain</code></td>
<td>문자열</td>
<td>쿠키가 사용할 수 있는 도메인을 지정합니다.</td>
</tr>
<tr>
<td><code>path</code></td>
<td>문자열, 기본값: <code>'/'</code></td>
<td>도메인 내의 특정 경로에 쿠키의 범위를 제한합니다.</td>
</tr>
<tr>
<td><code>secure</code></td>
<td>Boolean</td>
<td>쿠키는 추가된 보안을 위해 HTTPS 연결을 통해 전송됩니다.</td>
</tr>
<tr>
<td><code>httpOnly</code></td>
<td>Boolean</td>
<td>HTTP 요청에 쿠키를 제한하고 클라이언트 측 액세스를 방지합니다.</td>
</tr>
<tr>
<td><code>sameSite</code></td>
<td>보로란, <code>'lax'</code>, <code>'strict'</code>, <code>'none'</code></td>
<td>쿠키의 크로스 사이트 요청 행동을 제어합니다.</td>
</tr>
<tr>
<td><code>priority</code></td>
<td>문자열 (<code>"low"</code>, <code>"medium"</code>, <code>"high"</code>)</td>
<td>쿠키의 우선 순위를 지정합니다.</td>
</tr>
<tr>
<td><code>partitioned</code></td>
<td>Boolean</td>
<td>쿠키가 분할되는지 나타냅니다. <a href="https://github.com/privacycg/CHIPS">↗ partitioned</a></td>
</tr>
</tbody></table>
<p>기본 값의 유일한 옵션은 <code>path</code>입니다.</p>
<p>이 옵션에 대해 더 알아 보려면 <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies">MDN docs</a>를 참조하십시오.</p>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li><code>cookies</code>은 약속을 반환하는 비동기 함가져오기니다. <a href="https://react.dev/reference/react/use">use</a> <code>async/await</code> 또는 React의 <code>use</code> 함수가 <code>cookies</code>에 액세스해야 합니다.<ul>
<li>버전 14 및 이전 버전에서는 <code>cookies</code>은 동시 함수였습니다. 뒤로 호환성을 돕기 위해, 당신은 여전히 Next.js 15에서 비동기적으로 접근할 수 있지만,이 행동은 미래에 나타날 것입니다.</li>
</ul>
</li>
<li><code>cookies</code>은 반환된 값이 시간보다 앞서 알려지지 않는 요청 시간 API입니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a></li>
<li>Cache 컴포넌트로 <code>cookies()</code> 내부 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a> 경계 스트림은 요청 시간에 하위 트리 만 호출하고 경로의 나머지는 우선 순위입니다. 경계 밖에서 칭하면 경로를 미리 결정합니다. 다음을 참조하십시오.js는 고정 옵션을 위해 사전 렌더링하는 동안 실행 시간 데이터를 발생했습니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a> <a href="https://nextjs.org/docs/messages/blocking-prerender-runtime">↗ Next.js encountered runtime data during prerendering</a></li>
<li>Cache 컴포넌트가 없다면 <code>cookies</code>을 레이아웃 또는 페이지에 사용하여 경로를 동적 렌더링으로 선택합니다. <a href="#/docs/app/glossary#dynamic-rendering">↗ dynamic rendering</a></li>
<li><code>.delete</code> 방법은 다음과 같이 호출 할 수 있습니다.<ul>
<li><a href="#/docs/app/getting-started/mutating-data">Server Function</a> 또는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에서.</li>
<li><code>.set</code>이 호출되는 것과 같은 도메인에 속한 경우. 와일드카드 도메인의 경우 특정 하위 도메인은 정확한 일치해야 합니다. 또한, 코드는 같은 프로토콜 (HTTP 또는 HTTPS)에 삭제하려는 쿠키로 실행되어야 합니다.</li>
</ul>
</li>
<li>HTTP는 스트리밍 시작 후 쿠키를 설정할 수 없습니다. 서버 기능 또는 루트 핸들러에서 <code>.set</code>을 사용해야 합니다. <a href="#/docs/app/getting-started/mutating-data">↗ Server Function</a> <a href="#/docs/app/api-reference/file-conventions/route">↗ Route Handler</a></li>
</ul>
<h2 id="understanding-cookie-behavior-in-server-components">Server 구성에 쿠키 Behavior 이해</h2>
<p>Server Components의 쿠키와 함께 작동하면 쿠키가 기본적으로 클라이언트 측 저장 메커니즘을 이해하는 것이 중요합니다.</p>
<ul>
<li>클라이언트의 브라우저가 HTTP 요청 헤더에 서버로 전송되는 쿠키 데이터에 액세스하기 때문에 서버 컴포넌트에서 쿠키를 읽으십시오.</li>
<li>Server Component 렌더링 중에 쿠키를 지원하지 않습니다. 쿠키를 수정하려면 클라이언트에서 서버 기능을 호출하거나 Route Handler를 사용하십시오.</li>
</ul>
<p>서버는 브라우저를 저장하기 위해 지침 (<code>Set-Cookie</code> 헤더를 통해)을 보내서 쿠키를 저장 할 수 있습니다. - 실제 저장은 클라이언트 측에 발생합니다. 이것은 왜 응답 헤더가 제대로 설정할 수 있는 서버 기능 또는 Route 핸들러에서 상태 (<code>.set</code>, <code>.delete</code>)를 수정하는 쿠키 작업이 수행되어야 합니다.</p>
<h2 id="understanding-cookie-behavior-in-server-functions">Server Functions에 대한 쿠키 Behavior 이해</h2>
<p>Server Function에 쿠키를 설정하거나 삭제한 후 Next.js는 <a href="#/docs/app/getting-started/mutating-data#what-are-server-functions">Server Action</a>(예: <code>action</code> prop)로 사용될 때 단일 서버 라운드 트립에서 업데이트된 UI와 새로운 데이터를 모두 반환할 수 있습니다. 캐싱과 재검증을 참조하십시오. <a href="#/docs/app/getting-started/caching">↗ Caching and Revalidating</a></p>
<p>UI는 unmounted, 하지만 서버에서 오는 데이터에 따라 달라지는 효과는 다시 실행됩니다.</p>
<p>캐시 된 데이터를 너무 상쾌하게하려면 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a> 또는 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>를 함수 내부에 호출하십시오.</p>
<h2 id="examples">예제</h2>
<h3 id="getting-a-cookie">쿠키를 얻기에</h3>
<p><code>(await cookies()).get('name')</code> 메소드를 사용하여 단일 쿠키를 얻을 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<h3 id="getting-all-cookies">모든 쿠키 얻기</h3>
<p><code>(await cookies()).getAll()</code> 방식을 사용하여 <code>name</code> 를 일치하는 모든 쿠키를 얻을 수 있습니다. <code>name</code> 를 지정하지 않으면 모든 쿠키를 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  return cookieStore.getAll().map((cookie) =&gt; (
    &lt;div key={cookie.name}&gt;
      &lt;p&gt;Name: {cookie.name}&lt;/p&gt;
      &lt;p&gt;Value: {cookie.value}&lt;/p&gt;
    &lt;/div&gt;
  ))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  return cookieStore.getAll().map((cookie) =&gt; (
    &lt;div key={cookie.name}&gt;
      &lt;p&gt;Name: {cookie.name}&lt;/p&gt;
      &lt;p&gt;Value: {cookie.value}&lt;/p&gt;
    &lt;/div&gt;
  ))
}</code></pre>
<h3 id="setting-a-cookie">쿠키 설정</h3>
<p>서버 기능 또는 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>의 <code>(await cookies()).set(name, value, options)</code> 메소드를 사용하여 쿠키를 설정할 수 있습니다. <code>options</code> 객체는 선택 사항입니다. <a href="#/docs/app/getting-started/mutating-data">↗ Server Function</a> <a href="#/docs/app/api-reference/functions/cookies#options">↗ options object</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { cookies } from 'next/headers'

export async function create(data) {
  const cookieStore = await cookies()

  cookieStore.set('name', 'lee')
  // or
  cookieStore.set('name', 'lee', { secure: true })
  // or
  cookieStore.set({
    name: 'name',
    value: 'lee',
    httpOnly: true,
    path: '/',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { cookies } from 'next/headers'

export async function create(data) {
  const cookieStore = await cookies()

  cookieStore.set('name', 'lee')
  // or
  cookieStore.set('name', 'lee', { secure: true })
  // or
  cookieStore.set({
    name: 'name',
    value: 'lee',
    httpOnly: true,
    path: '/',
  })
}</code></pre>
<h3 id="checking-if-a-cookie-exists">쿠키가 존재하는 경우 확인</h3>
<p>쿠키가 존재하는 경우 <code>(await cookies()).has(name)</code> 방법을 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const hasCookie = cookieStore.has('theme')
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const hasCookie = cookieStore.has('theme')
  return '...'
}</code></pre>
<h3 id="deleting-cookies">쿠키 정책</h3>
<p>쿠키를 삭제할 수 있는 세 가지 방법이 있습니다.</p>
<p><code>delete()</code> 방법을 사용하여:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.delete('name')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.delete('name')
}</code></pre>
<p>같은 이름과 빈 값으로 새로운 쿠키 설정:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.set('name', '')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.set('name', '')
}</code></pre>
<p><code>maxAge</code>을 0으로 설정하면 즉시 쿠키를 만료합니다. <code>maxAge</code>은 초에 값을 허용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.set('name', 'value', { maxAge: 0 })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.set('name', 'value', { maxAge: 0 })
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
<td><code>cookies</code>은 이제 동기화 기능입니다. <a href="#/docs/app/guides/upgrading/codemods#150">codemod</a>는 사용할 수 있습니다.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>cookies</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>cookies</code> is an <strong>async</strong> function that allows you to read the HTTP incoming request cookies in <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a>, and read/write outgoing request cookies in <a href="#/docs/app/getting-started/mutating-data">Server Functions</a> or <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/page.js"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<h2 id="reference">Reference</h2>
<h3 id="methods">Methods</h3>
<p>The following methods are available:</p>
<table>
<thead>
<tr>
<th>Method</th>
<th>Return Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>get('name')</code></td>
<td>Object</td>
<td>Accepts a cookie name and returns an object with the name and value.</td>
</tr>
<tr>
<td><code>getAll()</code></td>
<td>Array of objects</td>
<td>Returns a list of all the cookies with a matching name.</td>
</tr>
<tr>
<td><code>has('name')</code></td>
<td>Boolean</td>
<td>Accepts a cookie name and returns a boolean based on if the cookie exists.</td>
</tr>
<tr>
<td><code>set(name, value, options)</code></td>
<td>-</td>
<td>Accepts a cookie name, value, and options and sets the outgoing request cookie.</td>
</tr>
<tr>
<td><code>delete(name)</code></td>
<td>-</td>
<td>Accepts a cookie name and deletes the cookie.</td>
</tr>
<tr>
<td><code>toString()</code></td>
<td>String</td>
<td>Returns a string representation of the cookies.</td>
</tr>
</tbody></table>
<h3 id="options">Options</h3>
<p>When setting a cookie, the following properties from the <code>options</code> object are supported:</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>name</code></td>
<td>String</td>
<td>Specifies the name of the cookie.</td>
</tr>
<tr>
<td><code>value</code></td>
<td>String</td>
<td>Specifies the value to be stored in the cookie.</td>
</tr>
<tr>
<td><code>expires</code></td>
<td>Date</td>
<td>Defines the exact date when the cookie will expire.</td>
</tr>
<tr>
<td><code>maxAge</code></td>
<td>Number</td>
<td>Sets the cookie’s lifespan in seconds.</td>
</tr>
<tr>
<td><code>domain</code></td>
<td>String</td>
<td>Specifies the domain where the cookie is available.</td>
</tr>
<tr>
<td><code>path</code></td>
<td>String, default: <code>'/'</code></td>
<td>Limits the cookie's scope to a specific path within the domain.</td>
</tr>
<tr>
<td><code>secure</code></td>
<td>Boolean</td>
<td>Ensures the cookie is sent only over HTTPS connections for added security.</td>
</tr>
<tr>
<td><code>httpOnly</code></td>
<td>Boolean</td>
<td>Restricts the cookie to HTTP requests, preventing client-side access.</td>
</tr>
<tr>
<td><code>sameSite</code></td>
<td>Boolean, <code>'lax'</code>, <code>'strict'</code>, <code>'none'</code></td>
<td>Controls the cookie's cross-site request behavior.</td>
</tr>
<tr>
<td><code>priority</code></td>
<td>String (<code>"low"</code>, <code>"medium"</code>, <code>"high"</code>)</td>
<td>Specifies the cookie's priority</td>
</tr>
<tr>
<td><code>partitioned</code></td>
<td>Boolean</td>
<td>Indicates whether the cookie is <a href="https://github.com/privacycg/CHIPS">partitioned</a>.</td>
</tr>
</tbody></table>
<p>The only option with a default value is <code>path</code>.</p>
<p>To learn more about these options, see the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies">MDN docs</a>.</p>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li><code>cookies</code> is an <strong>asynchronous</strong> function that returns a promise. You must use <code>async/await</code> or React's <a href="https://react.dev/reference/react/use"><code>use</code></a> function to access cookies.<ul>
<li>In version 14 and earlier, <code>cookies</code> was a synchronous function. To help with backwards compatibility, you can still access it synchronously in Next.js 15, but this behavior will be deprecated in the future.</li>
</ul>
</li>
<li><code>cookies</code> is a <a href="#/docs/app/glossary#request-time-apis">Request-time API</a> whose returned values cannot be known ahead of time.</li>
<li>With <a href="#/docs/app/getting-started/caching">Cache Components</a>, calling <code>cookies()</code> inside a <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> boundary streams only that subtree at request time, and the rest of the route is prerendered. Calling it outside a boundary prevents the route from being prerendered. See <a href="https://nextjs.org/docs/messages/blocking-prerender-runtime">Next.js encountered runtime data during prerendering</a> for fix options.</li>
<li>Without Cache Components, using <code>cookies</code> in a layout or page opts the route into <a href="#/docs/app/glossary#dynamic-rendering">dynamic rendering</a>.</li>
<li>The <code>.delete</code> method can only be called:<ul>
<li>In a <a href="#/docs/app/getting-started/mutating-data">Server Function</a> or <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>.</li>
<li>If it belongs to the same domain from which <code>.set</code> is called. For wildcard domains, the specific subdomain must be an exact match. Additionally, the code must be executed on the same protocol (HTTP or HTTPS) as the cookie you want to delete.</li>
</ul>
</li>
<li>HTTP does not allow setting cookies after streaming starts, so you must use <code>.set</code> in a <a href="#/docs/app/getting-started/mutating-data">Server Function</a> or <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>.</li>
</ul>
<h2 id="understanding-cookie-behavior-in-server-components">Understanding Cookie Behavior in Server Components</h2>
<p>When working with cookies in Server Components, it's important to understand that cookies are fundamentally a client-side storage mechanism:</p>
<ul>
<li><strong>Reading cookies</strong> works in Server Components because you're accessing the cookie data that the client's browser sends to the server in the HTTP request headers.</li>
<li><strong>Setting cookies</strong> is not supported during Server Component rendering. To modify cookies, invoke a Server Function from the client or use a Route Handler.</li>
</ul>
<p>The server can only send instructions (via <code>Set-Cookie</code> headers) to tell the browser to store cookies - the actual storage happens on the client side. This is why cookie operations that modify state (<code>.set</code>, <code>.delete</code>) must be performed in a Server Function or Route Handler where the response headers can be properly set.</p>
<h2 id="understanding-cookie-behavior-in-server-functions">Understanding Cookie Behavior in Server Functions</h2>
<p>After you set or delete a cookie in a Server Function, Next.js can return both the updated UI and new data in a single server roundtrip when the function is used as a <a href="#/docs/app/getting-started/mutating-data#what-are-server-functions">Server Action</a> (e.g., passed to a form's <code>action</code> prop). See <a href="#/docs/app/getting-started/caching">Caching and Revalidating</a>.</p>
<p>The UI is not unmounted, but effects that depend on data coming from the server will re-run.</p>
<p>To refresh cached data too, call <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a> or <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> inside the function.</p>
<h2 id="examples">Examples</h2>
<h3 id="getting-a-cookie">Getting a cookie</h3>
<p>You can use the <code>(await cookies()).get('name')</code> method to get a single cookie:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')
  return '...'
}</code></pre>
<h3 id="getting-all-cookies">Getting all cookies</h3>
<p>You can use the <code>(await cookies()).getAll()</code> method to get all cookies with a matching name. If <code>name</code> is unspecified, it returns all the available cookies.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  return cookieStore.getAll().map((cookie) =&gt; (
    &lt;div key={cookie.name}&gt;
      &lt;p&gt;Name: {cookie.name}&lt;/p&gt;
      &lt;p&gt;Value: {cookie.value}&lt;/p&gt;
    &lt;/div&gt;
  ))
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  return cookieStore.getAll().map((cookie) =&gt; (
    &lt;div key={cookie.name}&gt;
      &lt;p&gt;Name: {cookie.name}&lt;/p&gt;
      &lt;p&gt;Value: {cookie.value}&lt;/p&gt;
    &lt;/div&gt;
  ))
}</code></pre>
<h3 id="setting-a-cookie">Setting a cookie</h3>
<p>You can use the <code>(await cookies()).set(name, value, options)</code> method in a <a href="#/docs/app/getting-started/mutating-data">Server Function</a> or <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a> to set a cookie. The <a href="#/docs/app/api-reference/functions/cookies#options"><code>options</code> object</a> is optional.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { cookies } from 'next/headers'

export async function create(data) {
  const cookieStore = await cookies()

  cookieStore.set('name', 'lee')
  // or
  cookieStore.set('name', 'lee', { secure: true })
  // or
  cookieStore.set({
    name: 'name',
    value: 'lee',
    httpOnly: true,
    path: '/',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { cookies } from 'next/headers'

export async function create(data) {
  const cookieStore = await cookies()

  cookieStore.set('name', 'lee')
  // or
  cookieStore.set('name', 'lee', { secure: true })
  // or
  cookieStore.set({
    name: 'name',
    value: 'lee',
    httpOnly: true,
    path: '/',
  })
}</code></pre>
<h3 id="checking-if-a-cookie-exists">Checking if a cookie exists</h3>
<p>You can use the <code>(await cookies()).has(name)</code> method to check if a cookie exists:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const hasCookie = cookieStore.has('theme')
  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const hasCookie = cookieStore.has('theme')
  return '...'
}</code></pre>
<h3 id="deleting-cookies">Deleting cookies</h3>
<p>There are three ways you can delete a cookie.</p>
<p>Using the <code>delete()</code> method:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.delete('name')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.delete('name')
}</code></pre>
<p>Setting a new cookie with the same name and an empty value:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.set('name', '')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.set('name', '')
}</code></pre>
<p>Setting the <code>maxAge</code> to 0 will immediately expire a cookie. <code>maxAge</code> accepts a value in seconds.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/actions.ts"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.set('name', 'value', { maxAge: 0 })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { cookies } from 'next/headers'

export async function deleteCookie(data) {
  const cookieStore = await cookies()
  cookieStore.set('name', 'value', { maxAge: 0 })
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
<td><code>cookies</code> is now an async function. A <a href="#/docs/app/guides/upgrading/codemods#150">codemod</a> is available.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>cookies</code> introduced.</td>
</tr>
</tbody></table>
`
})

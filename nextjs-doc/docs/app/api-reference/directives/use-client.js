registerDocument("/docs/app/api-reference/directives/use-client", {
  ko: `<p><code>'use client'</code> 지시어는 클라이언트 측에 렌더링될 컴포넌트의 항목들을 선언하고, 클라이언트 측 JavaScript 기능을 필요로 하는 대화형 사용자 인터페이스(UI)를 만들 때 사용해야 한다. 상태 관리, 이벤트 처리, 브라우저 API에 액세스한다. React 기능입니다.</p>
<blockquote>
<p>알아 두기</p>
<p>클라이언트 컴포넌트를 포함하는 모든 파일에 <code>'use client'</code> 지시어를 추가할 필요가 없습니다. Server 컴포넌트 내에서 직접 렌더링 할 수 있는 컴포넌트가 추가해야 합니다. <code>'use client'</code> 지시어는 서버와 클라이언트 경계를 정의하고, 같은 파일에서 인증서가 클라이언트에 항목 점수로 제공한 컴포넌트입니다. <a href="#/docs/app/guides/server-and-client-boundary">↗ server and client boundary</a></p>
</blockquote>
<h2 id="usage">사용법</h2>
<p>클라이언트 컴포넌트의 항목 점을 선언하려면 파일 상단의 <code>'use client'</code> 지시어를 추가하고, 모든 가져오기하기 전에. 지시어는 전체 모듈에 적용되며 컴포넌트 또는 함수 안에 배치할 수 없습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1} title="app/components/counter.tsx"'><code>'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    &lt;div&gt;
      &lt;p&gt;Count: {count}&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Increment&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1} title="app/components/counter.js"'><code>'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    &lt;div&gt;
      &lt;p&gt;Count: {count}&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Increment&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><code>'use client'</code> 지시어를 사용할 때 클라이언트 컴포넌트의 props는 <a href="https://react.dev/reference/rsc/use-client#serializable-types">serializable</a>이어야 한다. 이는 React가 클라이언트에 데이터를 전송할 때 직렬화할 수 있는 형식에 있어야 한다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4} title="app/components/counter.tsx"'><code>'use client'

export default function Counter({
  onClick /* ❌ Function is not serializable */,
}) {
  return (
    &lt;div&gt;
      &lt;button onClick={onClick}&gt;Increment&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/components/counter.js"'><code>'use client'

export default function Counter({
  onClick /* ❌ Function is not serializable */,
}) {
  return (
    &lt;div&gt;
      &lt;button onClick={onClick}&gt;Increment&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="nesting-client-components-within-server-components">Server 부품 내의 Nesting Client 컴포넌트</h2>
<p>Server 및 Client Components를 결합하면 수행 및 대화식 모두 애플리케이션을 구축할 수 있습니다.</p>
<ol>
<li>Server Components: 정적 콘텐츠, 데이터 fetching 및 SEO-friendly 요소를 사용합니다.</li>
<li>Client Components: state, effect, browser API를 요구하는 인터랙티브 요소에 사용.</li>
<li>컴포넌트: 서버 구성의 명확한 분리에 필요한 Server 컴포넌트 내에서 Nest Client 컴포넌트.</li>
</ol>
<p>다음과 같은 예에서</p>
<ul>
<li><code>Header</code>은 서버 컴포넌트 처리 정적 내용입니다.</li>
<li><code>Counter</code>은 페이지 내에서 상호 작용을 가능하게 하는 클라이언트 컴포넌트입니다.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={2,8} title="app/page.tsx"'><code>import Header from './header'
import Counter from './counter' // This is a Client Component

export default function Page() {
  return (
    &lt;div&gt;
      &lt;Header /&gt;
      &lt;Counter /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={2,8} title="app/page.js"'><code>import Header from './header'
import Counter from './counter' // This is a Client Component

export default function Page() {
  return (
    &lt;div&gt;
      &lt;Header /&gt;
      &lt;Counter /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<p><code>'use client'</code>에 대한 자세한 내용은 React 문서를 참조하십시오. <a href="https://react.dev/reference/rsc/use-client">↗ React documentation</a></p>
`,
  en: `<p>The <code>'use client'</code> directive declares an entry point for the components to be rendered on the <strong>client side</strong> and should be used when creating interactive user interfaces (UI) that require client-side JavaScript capabilities, such as state management, event handling, and access to browser APIs. This is a React feature.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>You do not need to add the <code>'use client'</code> directive to every file that contains Client Components. You only need to add it to the files whose components you want to render directly within Server Components. The <code>'use client'</code> directive defines the <a href="#/docs/app/guides/server-and-client-boundary">server and client boundary</a>, and the components exported from such a file serve as entry points to the client.</p>
</blockquote>
<h2 id="usage">Usage</h2>
<p>To declare an entry point for the Client Components, add the <code>'use client'</code> directive <strong>at the top of the file</strong>, before any imports. The directive applies to the entire module and cannot be placed inside a component or function:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={1} title="app/components/counter.tsx"'><code>'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    &lt;div&gt;
      &lt;p&gt;Count: {count}&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Increment&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={1} title="app/components/counter.js"'><code>'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    &lt;div&gt;
      &lt;p&gt;Count: {count}&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Increment&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p>When using the <code>'use client'</code> directive, the props of the Client Components must be <a href="https://react.dev/reference/rsc/use-client#serializable-types">serializable</a>. This means the props need to be in a format that React can serialize when sending data from the server to the client.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={4} title="app/components/counter.tsx"'><code>'use client'

export default function Counter({
  onClick /* ❌ Function is not serializable */,
}) {
  return (
    &lt;div&gt;
      &lt;button onClick={onClick}&gt;Increment&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={4} title="app/components/counter.js"'><code>'use client'

export default function Counter({
  onClick /* ❌ Function is not serializable */,
}) {
  return (
    &lt;div&gt;
      &lt;button onClick={onClick}&gt;Increment&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="nesting-client-components-within-server-components">Nesting Client Components within Server Components</h2>
<p>Combining Server and Client Components allows you to build applications that are both performant and interactive:</p>
<ol>
<li><strong>Server Components</strong>: Use for static content, data fetching, and SEO-friendly elements.</li>
<li><strong>Client Components</strong>: Use for interactive elements that require state, effects, or browser APIs.</li>
<li><strong>Component composition</strong>: Nest Client Components within Server Components as needed for a clear separation of server and client logic.</li>
</ol>
<p>In the following example:</p>
<ul>
<li><code>Header</code> is a Server Component handling static content.</li>
<li><code>Counter</code> is a Client Component enabling interactivity within the page.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={2,8} title="app/page.tsx"'><code>import Header from './header'
import Counter from './counter' // This is a Client Component

export default function Page() {
  return (
    &lt;div&gt;
      &lt;Header /&gt;
      &lt;Counter /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={2,8} title="app/page.js"'><code>import Header from './header'
import Counter from './counter' // This is a Client Component

export default function Page() {
  return (
    &lt;div&gt;
      &lt;Header /&gt;
      &lt;Counter /&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h2 id="reference">Reference</h2>
<p>See the <a href="https://react.dev/reference/rsc/use-client">React documentation</a> for more information on <code>'use client'</code>.</p>
`
})

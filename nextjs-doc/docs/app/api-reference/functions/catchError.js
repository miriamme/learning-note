registerDocument("/docs/app/api-reference/functions/catchError", {
  ko: `<p><code>catchError</code> 함수는 오류 경계에서 children을 감싸는 컴포넌트를 만듭니다. <a href="#/docs/app/api-reference/file-conventions/error">error.js</a> 파일 컨벤션에 프로그래밍적인 대안을 제공하며 컴포넌트 수준 오류 복구를 컴포넌트 트리에서 어디에서나 사용할 수 있습니다.</p>
<p>사용자 정의 React 오류 경계와 비교해, <code>catchError</code>는 다음에서 작업하도록 설계되었습니다.</p>
<ul>
<li>내장 오류 복구 - <a href="#/docs/app/api-reference/file-conventions/error#retry">retry()</a>은 전환 내부 페이지를 렌더링, 오류 경계 밖에서 클라이언트 컴포넌트 상태. <a href="https://react.dev/reference/react/startTransition">↗ Transition</a></li>
<li>Framework-aware 통합 - <code>redirect()</code> 및 <code>notFound()</code> 같은 API는 후드 아래에 특별한 오류를 던지고 있습니다. <code>catchError</code>는 이러한 원활하게 처리하므로 실수로 경계에 의해 잡지 않습니다.</li>
<li>Client navigation handling — 오류 상태는 클라이언트 탐색을 다른 경로로 할 때 자동으로 삭제됩니다.</li>
</ul>
<p><code>catchError</code>는 클라이언트 성분에서 호출될 수 있습니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ 클라이언트 컴포넌트</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/custom-error-boundary.tsx"'><code>'use client'

import { catchError, type ErrorInfo } from 'next/error'

function ErrorFallback(props: { title: string }, { error, retry }: ErrorInfo) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;h2&gt;{props.title}&lt;/h2&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/custom-error-boundary.js"'><code>'use client'

import { catchError } from 'next/error'

function ErrorFallback(props, { error, retry }) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;h2&gt;{props.title}&lt;/h2&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<h2 id="reference">레퍼런스</h2>
<h3 id="parameters">매개변수</h3>
<p><code>catchError</code>은 단일 인수를 허용합니다.</p>
<pre data-lang="ts"><code>const ErrorWrapper = catchError(fallback)</code></pre>
<h4 id="fallback"><code>fallback</code></h4>
<p>오류가 붙을 때 오류 UI를 렌더링하는 함수. 그것은 두 개의 인수를받습니다.</p>
<ul>
<li><code>props</code> — <code>props</code>는 래퍼 컴포넌트 (<code>children</code>)에 전달했습니다.</li>
<li><code>errorInfo</code> — 오류에 대한 정보를 포함하는 객체:</li>
</ul>
<table>
<thead>
<tr>
<th>(주)제이</th>
<th>타입</th>
<th>설명</th>
</tr>
</thead>
<tbody><tr>
<td><code>error</code></td>
<td><code>unknown</code></td>
<td>thrown 값. 예를 들어, 예를 들어 인스턴스 오류, 메시지와 같은 속성을 읽기 전에.</td>
</tr>
<tr>
<td><code>retry</code></td>
<td><code>() =&gt; void</code></td>
<td>재수술 및 재수술은 오류 경계의 children을 재출발합니다. 성공하면, 추방이 재출발한 결과로 대체됩니다.</td>
</tr>
<tr>
<td><code>reset</code></td>
<td><code>() =&gt; void</code></td>
<td>오류 상태와 재 렌더링 없이 재 렌더링을 재설정합니다. 대부분의 경우 <a href="#/docs/app/api-reference/file-conventions/error#retry">retry()</a>을 사용하십시오.</td>
</tr>
</tbody></table>
<p><code>fallback</code> 함수는 클라이언트 컴포넌트(또는 <code>'use client'</code> 모듈에서 정의)이어야 합니다.</p>
<h3 id="returns">반환값</h3>
<p><code>catchError</code>는 React 컴포넌트를 반환합니다.</p>
<ul>
<li>같은 props를 당신의 fallback의 첫 번째 인수, 플러스 <code>children</code>.</li>
<li><code>children</code>을 오류 경계에 넣으십시오.</li>
<li>오류가 <code>children</code>에 붙잡을 때 <code>fallback</code>를 렌더링합니다.</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="basic-usage">기본 사용법</h3>
<p>fallback을 정의하고 UI의 부품을 감싸는 반환된 컴포넌트을 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/some-component.tsx"'><code>import ErrorWrapper from '../custom-error-boundary'

export default function Component({ children }: { children: React.ReactNode }) {
  return &lt;ErrorWrapper title="Dashboard Error"&gt;{children}&lt;/ErrorWrapper&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/some-component.js"'><code>import ErrorWrapper from '../custom-error-boundary'

export default function Component({ children }) {
  return &lt;ErrorWrapper title="Dashboard Error"&gt;{children}&lt;/ErrorWrapper&gt;
}</code></pre>
<h3 id="recovering-from-errors">오류에서 복구</h3>
<p><code>retry()</code>을 사용하여 오류에서 복구 할 수 있는 사용자를 신속하게합니다. 호출 할 때, 함수는 오류 경계의 children를 다시 렌더링합니다. 성공하면, fallback은 렌더링 된 결과로 대체됩니다.</p>
<p>대부분의 경우 <code>reset()</code> 대신 <code>retry()</code>을 사용하십시오. <code>reset()</code> 기능은 재 표를 사용하지 않고 오류 상태와 재 렌더링을 명확하게하며 Server 컴포넌트 오류에서 복구하지 않습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/custom-error-boundary.tsx"'><code>'use client'

import { catchError, type ErrorInfo } from 'next/error'

function ErrorFallback(props: {}, { error, retry, reset }: ErrorInfo) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Reset&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/custom-error-boundary.js"'><code>'use client'

import { catchError } from 'next/error'

function ErrorFallback(props, { error, retry, reset }) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Reset&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<h3 id="server-rendered-error-fallback">Server-rendered 오류가 미백</h3>
<p>서버 렌더링 콘텐츠를 데이터를 구동하는 fallback UI를 표시하는 prop로 전달할 수 있습니다. 이 작업을 통해 서버 컴포넌트를 <code>React.ReactNode</code> prop로 렌더링하여 오류가 붙을 때 fallback 디스플레이를 표시합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 패턴은 오류가 발생하지 않을 때 모든 페이지 렌더링에서 fallback을 렌더링합니다. 대부분의 사용 사례를 위해, 단순 클라이언트 측면의 fallback은 충분합니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/error-boundary.tsx"'><code>'use client'

import { catchError, type ErrorInfo } from 'next/error'

function ErrorFallback(
  props: { fallback: React.ReactNode },
  errorInfo: ErrorInfo
) {
  return props.fallback
}

export default catchError(ErrorFallback)</code></pre>
<pre data-lang='tsx title="app/some-component.tsx"'><code>import ErrorBoundary from '../error-boundary'

async function ErrorFallback() {
  const data = await getData()
  return &lt;div&gt;{data.message}&lt;/div&gt;
}

export default function Component({ children }: { children: React.ReactNode }) {
  return &lt;ErrorBoundary fallback={&lt;ErrorFallback /&gt;}&gt;{children}&lt;/ErrorBoundary&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/error-boundary.js"'><code>'use client'

import { catchError } from 'next/error'

function ErrorFallback(props, errorInfo) {
  return props.fallback
}

export default catchError(ErrorFallback)</code></pre>
<pre data-lang='jsx title="app/some-component.js"'><code>import ErrorBoundary from '../error-boundary'

async function ErrorFallback() {
  const data = await getData()
  return &lt;div&gt;{data.message}&lt;/div&gt;
}

export default function Component({ children }) {
  return &lt;ErrorBoundary fallback={&lt;ErrorFallback /&gt;}&gt;{children}&lt;/ErrorBoundary&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<ul>
<li><code>error.js</code> 파일과는 달리, <code>catchError</code>는 컴포넌트 수준의 오류 복구를위한 컴포넌트 트리의 일부를 감싸기 위해 사용될 수있다.</li>
<li>래퍼 컴포넌트에 전달된 버팀대는 다른 구성으로 재사용 가능한 오류 UI를 쉽게 만들 수 있는 fallback 함수에 전달됩니다.</li>
<li><code>catchError</code>로 <a href="#/docs/app/api-reference/file-conventions/error">error.js</a> 기본 내보내기를 감싸는 것은 필요하지 않습니다. <code>error.js</code> 파일 컨벤션은 Next.js에서 제공하는 내장 오류 경계 내부에 이미 렌더링됩니다.</li>
</ul>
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
<td><code>v16.3.0</code></td>
<td><code>catchError</code>은 안정되었습니다.</td>
</tr>
<tr>
<td><code>v16.2.0</code></td>
<td><code>unstable_catchError</code> 소개.</td>
</tr>
</tbody></table>
<h2 id="learn-more-about-error-handling">오류 처리에 대해 자세히</h2>
<ul>
<li><a href="#/docs/app/getting-started/error-handling">오류 처리</a> — 예상한 오류를 표시하고 처리되지 않은 예외에 대응합니다.</li>
<li><a href="#/docs/app/api-reference/file-conventions/error">error.js</a>: 오류.js 특수 파일에 대한 API 참조.</li>
</ul>
`,
  en: `<p>The <code>catchError</code> function creates a component that wraps its children in an error boundary. It provides a programmatic alternative to the <a href="#/docs/app/api-reference/file-conventions/error"><code>error.js</code></a> file convention, enabling component-level error recovery anywhere in your component tree.</p>
<p>Compared to a custom React error boundary, <code>catchError</code> is designed to work with Next.js out of the box:</p>
<ul>
<li><strong>Built-in error recovery</strong> — <a href="#/docs/app/api-reference/file-conventions/error#retry"><code>retry()</code></a> re-renders the page inside a <a href="https://react.dev/reference/react/startTransition">Transition</a>, preserving Client Components state outside of the error boundary.</li>
<li><strong>Framework-aware integration</strong> — APIs like <code>redirect()</code> and <code>notFound()</code> work by throwing special errors under the hood. <code>catchError</code> handles these seamlessly, so they're not accidentally caught by your error boundary.</li>
<li><strong>Client navigation handling</strong> — The error state automatically clears when you do a client navigation to a different route.</li>
</ul>
<p><code>catchError</code> can be called from <a href="#/docs/app/getting-started/server-and-client-components">Client Components</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/custom-error-boundary.tsx"'><code>'use client'

import { catchError, type ErrorInfo } from 'next/error'

function ErrorFallback(props: { title: string }, { error, retry }: ErrorInfo) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;h2&gt;{props.title}&lt;/h2&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/custom-error-boundary.js"'><code>'use client'

import { catchError } from 'next/error'

function ErrorFallback(props, { error, retry }) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;h2&gt;{props.title}&lt;/h2&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<h2 id="reference">Reference</h2>
<h3 id="parameters">Parameters</h3>
<p><code>catchError</code> accepts a single argument:</p>
<pre data-lang="ts"><code>const ErrorWrapper = catchError(fallback)</code></pre>
<h4 id="fallback"><code>fallback</code></h4>
<p>A function that renders the error UI when an error is caught. It receives two arguments:</p>
<ul>
<li><code>props</code> — The props passed to the wrapper component (excluding <code>children</code>).</li>
<li><code>errorInfo</code> — An object containing information about the error:</li>
</ul>
<table>
<thead>
<tr>
<th>Property</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>error</code></td>
<td><code>unknown</code></td>
<td>The value that was thrown. Narrow it, for example with <code>instanceof Error</code>, before reading properties like <code>message</code>.</td>
</tr>
<tr>
<td><code>retry</code></td>
<td><code>() =&gt; void</code></td>
<td>Re-fetches and re-renders the error boundary's children. If successful, the fallback is replaced with the re-rendered result.</td>
</tr>
<tr>
<td><code>reset</code></td>
<td><code>() =&gt; void</code></td>
<td>Resets the error state and re-renders without re-fetching. Use <a href="#/docs/app/api-reference/file-conventions/error#retry"><code>retry()</code></a> in most cases.</td>
</tr>
</tbody></table>
<p>The <code>fallback</code> function must be a Client Component (or defined in a <code>'use client'</code> module).</p>
<h3 id="returns">Returns</h3>
<p><code>catchError</code> returns a React component that:</p>
<ul>
<li>Accepts the same props as your fallback's first argument, plus <code>children</code>.</li>
<li>Wraps <code>children</code> in an error boundary.</li>
<li>Renders the <code>fallback</code> when an error is caught in <code>children</code>.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="basic-usage">Basic usage</h3>
<p>Define a fallback and use the returned component to wrap parts of your UI:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/some-component.tsx"'><code>import ErrorWrapper from '../custom-error-boundary'

export default function Component({ children }: { children: React.ReactNode }) {
  return &lt;ErrorWrapper title="Dashboard Error"&gt;{children}&lt;/ErrorWrapper&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/some-component.js"'><code>import ErrorWrapper from '../custom-error-boundary'

export default function Component({ children }) {
  return &lt;ErrorWrapper title="Dashboard Error"&gt;{children}&lt;/ErrorWrapper&gt;
}</code></pre>
<h3 id="recovering-from-errors">Recovering from errors</h3>
<p>Use <code>retry()</code> to prompt the user to recover from the error. When called, the function re-fetches and re-renders the error boundary's children. If successful, the fallback is replaced with the re-rendered result.</p>
<p>In most cases, use <code>retry()</code> instead of <code>reset()</code>. The <code>reset()</code> function only clears the error state and re-renders without re-fetching, which means it won't recover from Server Component errors.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/custom-error-boundary.tsx"'><code>'use client'

import { catchError, type ErrorInfo } from 'next/error'

function ErrorFallback(props: {}, { error, retry, reset }: ErrorInfo) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Reset&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/custom-error-boundary.js"'><code>'use client'

import { catchError } from 'next/error'

function ErrorFallback(props, { error, retry, reset }) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Reset&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<h3 id="server-rendered-error-fallback">Server-rendered error fallback</h3>
<p>You can pass server-rendered content as a prop to display data-driven fallback UI. This works by rendering a Server Component as a <code>React.ReactNode</code> prop that the fallback displays when an error is caught.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This pattern eagerly renders the fallback on every page render, even when no error occurs. For most use cases, a simpler client-side fallback is sufficient.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/error-boundary.tsx"'><code>'use client'

import { catchError, type ErrorInfo } from 'next/error'

function ErrorFallback(
  props: { fallback: React.ReactNode },
  errorInfo: ErrorInfo
) {
  return props.fallback
}

export default catchError(ErrorFallback)</code></pre>
<pre data-lang='tsx title="app/some-component.tsx"'><code>import ErrorBoundary from '../error-boundary'

async function ErrorFallback() {
  const data = await getData()
  return &lt;div&gt;{data.message}&lt;/div&gt;
}

export default function Component({ children }: { children: React.ReactNode }) {
  return &lt;ErrorBoundary fallback={&lt;ErrorFallback /&gt;}&gt;{children}&lt;/ErrorBoundary&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/error-boundary.js"'><code>'use client'

import { catchError } from 'next/error'

function ErrorFallback(props, errorInfo) {
  return props.fallback
}

export default catchError(ErrorFallback)</code></pre>
<pre data-lang='jsx title="app/some-component.js"'><code>import ErrorBoundary from '../error-boundary'

async function ErrorFallback() {
  const data = await getData()
  return &lt;div&gt;{data.message}&lt;/div&gt;
}

export default function Component({ children }) {
  return &lt;ErrorBoundary fallback={&lt;ErrorFallback /&gt;}&gt;{children}&lt;/ErrorBoundary&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>Unlike the <code>error.js</code> file convention which is scoped to route segments, <code>catchError</code> can be used to wrap any part of your component tree for component-level error recovery.</li>
<li>Props passed to the wrapper component are forwarded to the fallback function, making it easy to create reusable error UIs with different configurations.</li>
<li>You don't need to wrap <code>error.js</code> default exports with <code>catchError</code>. The <a href="#/docs/app/api-reference/file-conventions/error"><code>error.js</code></a> file convention already renders inside a built-in error boundary provided by Next.js.</li>
</ul>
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
<td><code>v16.3.0</code></td>
<td><code>catchError</code> became stable.</td>
</tr>
<tr>
<td><code>v16.2.0</code></td>
<td><code>unstable_catchError</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="learn-more-about-error-handling">Learn more about error handling</h2>
<ul>
<li><a href="#/docs/app/getting-started/error-handling">Error Handling</a>: Learn how to display expected errors and handle uncaught exceptions.</li>
<li><a href="#/docs/app/api-reference/file-conventions/error">error.js</a>: API reference for the error.js special file.</li>
</ul>
`
})

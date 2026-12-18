registerDocument("/docs/pages/api-reference/functions/catchError", {
  ko: `<p><code>catchError</code> 함수는 오류 경계에서 children을 감싸는 컴포넌트을 만듭니다. React Error boundary class를 작성하는 프로그램변동을 제공합니다. 컴포넌트 레벨 오류 복구를 컴포넌트 트리에 어디에서나 사용할 수 있습니다. <a href="https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary">↗ custom React error boundary class</a></p>
<p>사용자 정의 React 오류 경계와 비교해, <code>catchError</code>는 다음에서 작업하도록 설계되었습니다.</p>
<ul>
<li>내장 오류 복구 - <code>reset()</code>는 오류 경계의 children를 다시 렌더링, 사용자가 전체 페이지 재로드없이 오류에서 복구를하자.</li>
<li>Client navigation handling — 오류 상태는 클라이언트 탐색을 다른 경로로 할 때 자동으로 삭제됩니다.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/custom-error-boundary.tsx"'><code>import { catchError, type ErrorInfo } from 'next/error'

function ErrorFallback(props: { title: string }, { error, reset }: ErrorInfo) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;h2&gt;{props.title}&lt;/h2&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/custom-error-boundary.js"'><code>import { catchError } from 'next/error'

function ErrorFallback(props, { error, reset }) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;h2&gt;{props.title}&lt;/h2&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Try again&lt;/button&gt;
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
<td><code>reset</code></td>
<td><code>() =&gt; void</code></td>
<td>오류 상태를 재설정하고 오류 경계의 자녀를 다시 렌더링합니다.</td>
</tr>
</tbody></table>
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
<pre data-lang='tsx title="components/some-component.tsx"'><code>import ErrorWrapper from './custom-error-boundary'

export default function Component({ children }: { children: React.ReactNode }) {
  return &lt;ErrorWrapper title="Dashboard Error"&gt;{children}&lt;/ErrorWrapper&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/some-component.js"'><code>import ErrorWrapper from './custom-error-boundary'

export default function Component({ children }) {
  return &lt;ErrorWrapper title="Dashboard Error"&gt;{children}&lt;/ErrorWrapper&gt;
}</code></pre>
<h3 id="recovering-from-errors">오류에서 복구</h3>
<p><code>reset()</code>을 사용하여 오류에서 복구 할 수 있는 사용자를 신속하게합니다. 호출 할 때, 함수는 오류 상태를 삭제하고 오류 경계의 children를 다시 렌더링합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/custom-error-boundary.tsx"'><code>import { catchError, type ErrorInfo } from 'next/error'

function ErrorFallback(props: {}, { error, reset }: ErrorInfo) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/custom-error-boundary.js"'><code>import { catchError } from 'next/error'

function ErrorFallback(props, { error, reset }) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<blockquote>
<p>알아 두기</p>
<p>래퍼 컴포넌트에 전달된 버팀대는 다른 구성으로 재사용 가능한 오류 UI를 쉽게 만들 수 있는 fallback 함수에 전달됩니다.</p>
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
`,
  en: `<p>The <code>catchError</code> function creates a component that wraps its children in an error boundary. It provides a programmatic alternative to writing a <a href="https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary">custom React error boundary class</a>, enabling component-level error recovery anywhere in your component tree.</p>
<p>Compared to a custom React error boundary, <code>catchError</code> is designed to work with Next.js out of the box:</p>
<ul>
<li><strong>Built-in error recovery</strong> — <code>reset()</code> re-renders the error boundary's children, letting users recover from errors without a full page reload.</li>
<li><strong>Client navigation handling</strong> — The error state automatically clears when you do a client navigation to a different route.</li>
</ul>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/custom-error-boundary.tsx"'><code>import { catchError, type ErrorInfo } from 'next/error'

function ErrorFallback(props: { title: string }, { error, reset }: ErrorInfo) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;h2&gt;{props.title}&lt;/h2&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/custom-error-boundary.js"'><code>import { catchError } from 'next/error'

function ErrorFallback(props, { error, reset }) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;h2&gt;{props.title}&lt;/h2&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Try again&lt;/button&gt;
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
<td><code>reset</code></td>
<td><code>() =&gt; void</code></td>
<td>Resets the error state and re-renders the error boundary's children.</td>
</tr>
</tbody></table>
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
<pre data-lang='tsx title="components/some-component.tsx"'><code>import ErrorWrapper from './custom-error-boundary'

export default function Component({ children }: { children: React.ReactNode }) {
  return &lt;ErrorWrapper title="Dashboard Error"&gt;{children}&lt;/ErrorWrapper&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/some-component.js"'><code>import ErrorWrapper from './custom-error-boundary'

export default function Component({ children }) {
  return &lt;ErrorWrapper title="Dashboard Error"&gt;{children}&lt;/ErrorWrapper&gt;
}</code></pre>
<h3 id="recovering-from-errors">Recovering from errors</h3>
<p>Use <code>reset()</code> to prompt the user to recover from the error. When called, the function clears the error state and re-renders the error boundary's children.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="components/custom-error-boundary.tsx"'><code>import { catchError, type ErrorInfo } from 'next/error'

function ErrorFallback(props: {}, { error, reset }: ErrorInfo) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="components/custom-error-boundary.js"'><code>import { catchError } from 'next/error'

function ErrorFallback(props, { error, reset }) {
  const message = error instanceof Error ? error.message : String(error)

  return (
    &lt;div&gt;
      &lt;p&gt;{message}&lt;/p&gt;
      &lt;button onClick={() =&gt; reset()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}

export default catchError(ErrorFallback)</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Props passed to the wrapper component are forwarded to the fallback function, making it easy to create reusable error UIs with different configurations.</p>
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
`
})

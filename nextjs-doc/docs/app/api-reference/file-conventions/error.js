registerDocument("/docs/app/api-reference/file-conventions/error", {
  ko: `<p>오류 파일은 예상치 못한 실행 오류 및 디스플레이 fallback UI를 처리 할 수 있습니다.</p>
<p><img alt="error.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/error-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/error.tsx"'><code>'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

export default function Error({
  error,
  retry,
}: {
  error: unknown
  retry: () =&gt; void
}) {
  useEffect(() =&gt; {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    &lt;div&gt;
      &lt;h2&gt;Something went wrong!&lt;/h2&gt;
      &lt;button
        onClick={
          // Attempt to recover by re-fetching and re-rendering the segment
          () =&gt; retry()
        }
      &gt;
        Try again
      &lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/error.js"'><code>'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

export default function Error({ error, retry }) {
  useEffect(() =&gt; {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    &lt;div&gt;
      &lt;h2&gt;Something went wrong!&lt;/h2&gt;
      &lt;button
        onClick={
          // Attempt to recover by re-fetching and re-rendering the segment
          () =&gt; retry()
        }
      &gt;
        Try again
      &lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><code>error.js</code>는 <a href="https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary">React Error Boundary</a>의 경로 세그먼트와 그 배열된 children을 감싸고 있습니다. <code>error</code>가 경계 안에서 던질 때 <code>error</code> 컴포넌트는 fallback UI로 보여줍니다.</p>
<p><img alt="How error.js works" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/error-overview.png"/></p>
<blockquote>
<p>알아 두기</p>
<ul>
<li><a href="https://react.dev/learn/react-developer-tools">React DevTools</a>는 오류 상태를 테스트하기 위해 toggle 오류 경계를 허용한다.</li>
<li>부모 <code>error</code> 경계까지 버블을 원하면 <code>error</code> 컴포넌트를 렌더링 할 때 <code>throw</code>을 할 수 있습니다.</li>
<li><a href="#/docs/app/api-reference/file-conventions/error">error.js</a>과 같은 경로 세그먼트에 연결되지 않는 컴포넌트 수준의 오류 복구를 위해 <a href="#/docs/app/api-reference/functions/catchError">catchError</a> 기능을 사용합니다.</li>
</ul>
</blockquote>
<p>컴포넌트 계층에서 <code>error.js</code>는 <code>loading.js</code>, <code>not-found.js</code>, <code>page.js</code> 및 React 오류 경계에 <code>layout.js</code> 파일을 배열합니다. <code>layout.js</code> 또는 <code>template.js</code>를 동일한 세그먼트 위에 감싸지 않습니다. 루트 레이아웃에서 오류를 처리하려면 <a href="#/docs/app/api-reference/file-conventions/error#global-error">global-error.js</a>을 사용하십시오. <a href="#/docs/app/getting-started/project-structure#component-hierarchy">↗ component hierarchy</a></p>
<h2 id="reference">레퍼런스</h2>
<h3 id="props">속성</h3>
<h4 id="error"><code>error</code></h4>
<p><code>error.js</code> 클라이언트 컴포넌트에 전달 된 값. Server Components의 오류는 <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error">Error</a> 인스턴스로 도착하며 클라이언트 컴포넌트의 값이 그대로 전달되고 <code>Error</code>이 될 수 있습니다. <code>instanceof Error</code>, <code>message</code> 또는 <code>digest</code>와 같은 속성을 읽기 전에 예를 들어 좁은.</p>
<blockquote>
<p>알아 두기</p>
<p>개발 중, 클라이언트에 전달된 <code>Error</code> 객체는 직렬화되고 더 쉬운 디버깅을 위한 원래 오류의 <code>message</code>를 포함합니다. 그러나, 이 행동은 클라이언트에 오류에 포함 된 잠재적으로 민감한 세부 정보를 유출하는 생산과 다릅니다.</p>
</blockquote>
<h4 id="errormessage"><code>error.message</code></h4>
<ul>
<li>클라이언트 컴포넌트에서 전달 된 오류는 원래 <code>Error</code> 메시지를 보여줍니다.</li>
<li>Server Components에서 전달된 오류는 식별자를 가진 일반적인 메시지를 표시합니다. 이것은 민감한 세부 정보를 누출하는 방지하는 것입니다. <code>error.digest</code> 아래 식별자를 사용하여 해당 서버 측 로그와 일치 할 수 있습니다.</li>
</ul>
<h4 id="errordigest"><code>error.digest</code></h4>
<p>오류가 발생하면 자동으로 생성된 해시입니다. 서버 측 로그에 대응 오류와 일치할 수 있습니다.</p>
<h4 id="retry"><code>retry</code></h4>
<p>오류의 원인은 때때로 일시적으로 일 수 있습니다. 이 경우 다시 시도하면 문제가 해결 될 수 있습니다.</p>
<p>오류 컴포넌트는 <code>retry()</code> 함수를 사용하여 오류에서 복구하려고 할 수 있습니다. 실행할 때 함수는 다시 읽기 시도하고 오류 경계의 children을 다시 렌더링합니다. 성공하면, fallback Error 컴포넌트는 re-render의 결과와 대체됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/error.tsx"'><code>'use client' // Error boundaries must be Client Components

export default function Error({
  error,
  retry,
}: {
  error: unknown
  retry: () =&gt; void
}) {
  return (
    &lt;div&gt;
      &lt;h2&gt;Something went wrong!&lt;/h2&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/error.js"'><code>'use client' // Error boundaries must be Client Components

export default function Error({ error, retry }) {
  return (
    &lt;div&gt;
      &lt;h2&gt;Something went wrong!&lt;/h2&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h4 id="reset"><code>reset</code></h4>
<p>대부분의 경우 <a href="#/docs/app/api-reference/file-conventions/error#retry">retry()</a>을 대신 사용해야 합니다. 그러나 오류 상태를 삭제하고 내용을 다시 읽지 않고 오류 경계의 children를 다시 렌더링하는 특정 이유가 있다면 <code>reset()</code> 기능을 사용할 수 있습니다.</p>
<h2 id="examples">예제</h2>
<h3 id="global-error">Global Error</h3>
<p>덜 일반적이지만, <code>global-error.jsx</code>을 사용하여 루트 레이아웃 또는 템플릿에 오류를 처리 할 수 있습니다. 루트 응용 디렉터리에 위치하며 국제화를 활용할 때도 있습니다. Global error UI는 자체 <code>&lt;html&gt;</code> 및 <code>&lt;body&gt;</code> 태그, 글로벌 스타일, 글꼴, 또는 오류 페이지가 요구되는 다른 종속성을 정의해야 합니다. 이 파일은 루트 레이아웃 또는 템플릿을 대체 할 때 활성화합니다. <a href="#/docs/app/guides/internationalization">↗ internationalization</a></p>
<blockquote>
<p>알아 두기</p>
<p><code>global-error</code>과 내장 500 페이지는 자신의 문서를 렌더링하고 글로벌 스타일을 포함하지 않습니다, 그래서 응용 수준 테마 toggle (클래스 또는 <code>data-theme</code> 속성) 그들을 도달하지 않을 것입니다. 기본 UI는 OS 색상 구성표를 따릅니다. 앱의 테마에 일치하기 위해서는 <code>global-error</code> 컴포넌트 내부에 적용하십시오.</p>
</blockquote>
<blockquote>
<p>알아 두기</p>
<p>오류 경계는 <code>metadata</code> 및 <code>generateMetadata</code> 내보내기이 <code>global-error.jsx</code>에서 지원되지 않는 <a href="#/docs/app/getting-started/server-and-client-components#using-client-components">클라이언트 컴포넌트</a>이어야합니다. 대안으로 React <a href="https://react.dev/reference/react-dom/components/title">&lt;title&gt;</a> 컴포넌트를 사용할 수 있습니다. <a href="#/docs/app/getting-started/metadata-and-og-images">↗ metadata and generateMetadata</a></p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/global-error.tsx"'><code>'use client' // Error boundaries must be Client Components

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown
  retry: () =&gt; void
}) {
  return (
    // global-error must include html and body tags
    &lt;html&gt;
      &lt;body&gt;
        &lt;h2&gt;Something went wrong!&lt;/h2&gt;
        &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/global-error.js"'><code>'use client' // Error boundaries must be Client Components

export default function GlobalError({ error, retry }) {
  return (
    // global-error must include html and body tags
    &lt;html&gt;
      &lt;body&gt;
        &lt;h2&gt;Something went wrong!&lt;/h2&gt;
        &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h3 id="graceful-error-recovery-with-a-custom-error-boundary">사용자 정의 오류 경계와 Graceful 오류 복구</h3>
<p>렌더링이 클라이언트에서 실패하면, 최종 알려진 서버 렌더링 UI를 더 나은 사용자 경험을 보여주기 위해 유용 할 수 있습니다.</p>
<p><code>GracefullyDegradingErrorBoundary</code>은 사용자 정의 오류 경계의 예입니다. 캡처하고 오류가 발생하기 전에 현재 HTML을 보존합니다. 렌더링 오류가 발생하면 캡처 된 HTML을 렌더링하고 사용자를 알리는 영구 알림 표시 줄을 표시합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/error.tsx"'><code>'use client'

import React, { Component, ErrorInfo, ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
  onError?: (error: Error, errorInfo: ErrorInfo) =&gt; void
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class GracefullyDegradingErrorBoundary extends Component&lt;
  ErrorBoundaryProps,
  ErrorBoundaryState
&gt; {
  private contentRef: React.RefObject&lt;HTMLDivElement | null&gt;

  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
    this.contentRef = React.createRef()
  }

  static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (this.props.onError) {
      this.props.onError(error, errorInfo)
    }
  }

  render() {
    if (this.state.hasError) {
      // Render the current HTML content without hydration
      return (
        &lt;&gt;
          &lt;div
            ref={this.contentRef}
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html: this.contentRef.current?.innerHTML || '',
            }}
          /&gt;
          &lt;div className="fixed bottom-0 left-0 right-0 bg-red-600 text-white py-4 px-6 text-center"&gt;
            &lt;p className="font-semibold"&gt;
              An error occurred during page rendering
            &lt;/p&gt;
          &lt;/div&gt;
        &lt;/&gt;
      )
    }

    return &lt;div ref={this.contentRef}&gt;{this.props.children}&lt;/div&gt;
  }
}

export default GracefullyDegradingErrorBoundary</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/error.js"'><code>'use client'

import React, { Component, createRef } from 'react'

class GracefullyDegradingErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
    this.contentRef = createRef()
  }

  static getDerivedStateFromError(_) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    if (this.props.onError) {
      this.props.onError(error, errorInfo)
    }
  }

  render() {
    if (this.state.hasError) {
      // Render the current HTML content without hydration
      return (
        &lt;&gt;
          &lt;div
            ref={this.contentRef}
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html: this.contentRef.current?.innerHTML || '',
            }}
          /&gt;
          &lt;div className="fixed bottom-0 left-0 right-0 bg-red-600 text-white py-4 px-6 text-center"&gt;
            &lt;p className="font-semibold"&gt;
              An error occurred during page rendering
            &lt;/p&gt;
          &lt;/div&gt;
        &lt;/&gt;
      )
    }

    return &lt;div ref={this.contentRef}&gt;{this.props.children}&lt;/div&gt;
  }
}

export default GracefullyDegradingErrorBoundary</code></pre>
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
<td><code>retry</code> 버팀대가 안정되었습니다.</td>
</tr>
<tr>
<td><code>v16.2.0</code></td>
<td><code>unstable_retry</code> prop 추가.</td>
</tr>
<tr>
<td><code>v15.2.0</code></td>
<td>또한 <code>global-error</code>을 개발 중으로 표시합니다.</td>
</tr>
<tr>
<td><code>v13.1.0</code></td>
<td><code>global-error</code> 소개.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>error</code> 소개.</td>
</tr>
</tbody></table>
<h2 id="learn-more-about-error-handling">오류 처리에 대해 자세히</h2>
<ul>
<li><a href="#/docs/app/getting-started/error-handling">오류 처리</a> — 예상한 오류를 표시하고 처리되지 않은 예외에 대응합니다.</li>
</ul>
`,
  en: `<p>An <strong>error</strong> file allows you to handle unexpected runtime errors and display fallback UI.</p>
<p><img alt="error.js special file" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/error-special-file.png"/></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/error.tsx"'><code>'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

export default function Error({
  error,
  retry,
}: {
  error: unknown
  retry: () =&gt; void
}) {
  useEffect(() =&gt; {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    &lt;div&gt;
      &lt;h2&gt;Something went wrong!&lt;/h2&gt;
      &lt;button
        onClick={
          // Attempt to recover by re-fetching and re-rendering the segment
          () =&gt; retry()
        }
      &gt;
        Try again
      &lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/error.js"'><code>'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

export default function Error({ error, retry }) {
  useEffect(() =&gt; {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    &lt;div&gt;
      &lt;h2&gt;Something went wrong!&lt;/h2&gt;
      &lt;button
        onClick={
          // Attempt to recover by re-fetching and re-rendering the segment
          () =&gt; retry()
        }
      &gt;
        Try again
      &lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><code>error.js</code> wraps a route segment and its nested children in a <a href="https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary">React Error Boundary</a>. When an error throws within the boundary, the <code>error</code> component shows as the fallback UI.</p>
<p><img alt="How error.js works" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/error-overview.png"/></p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li>The <a href="https://react.dev/learn/react-developer-tools">React DevTools</a> allow you to toggle error boundaries to test error states.</li>
<li>If you want errors to bubble up to the parent error boundary, you can <code>throw</code> when rendering the <code>error</code> component.</li>
<li>For component-level error recovery that aren't tied to route segments like <a href="#/docs/app/api-reference/file-conventions/error"><code>error.js</code></a>, use the <a href="#/docs/app/api-reference/functions/catchError"><code>catchError</code></a> function.</li>
</ul>
</blockquote>
<p>In the <a href="#/docs/app/getting-started/project-structure#component-hierarchy">component hierarchy</a>, <code>error.js</code> wraps <code>loading.js</code>, <code>not-found.js</code>, <code>page.js</code>, and nested <code>layout.js</code> files in a React error boundary. It does <strong>not</strong> wrap the <code>layout.js</code> or <code>template.js</code> above it in the same segment. To handle errors in the root layout, use <a href="#/docs/app/api-reference/file-conventions/error#global-error"><code>global-error.js</code></a>.</p>
<h2 id="reference">Reference</h2>
<h3 id="props">Props</h3>
<h4 id="error"><code>error</code></h4>
<p>The value that was thrown, forwarded to the <code>error.js</code> Client Component. Errors from Server Components arrive as an <a href="https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error"><code>Error</code></a> instance, while a value thrown in a Client Component is passed as-is and may not be an <code>Error</code>. Narrow it, for example with <code>instanceof Error</code>, before reading properties like <code>message</code> or <code>digest</code>.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>During development, the <code>Error</code> object forwarded to the client will be serialized and include the <code>message</code> of the original error for easier debugging. However, <strong>this behavior is different in production</strong> to avoid leaking potentially sensitive details included in the error to the client.</p>
</blockquote>
<h4 id="errormessage"><code>error.message</code></h4>
<ul>
<li>Errors forwarded from Client Components show the original <code>Error</code> message.</li>
<li>Errors forwarded from Server Components show a generic message with an identifier. This is to prevent leaking sensitive details. You can use the identifier, under <code>error.digest</code>, to match the corresponding server-side logs.</li>
</ul>
<h4 id="errordigest"><code>error.digest</code></h4>
<p>An automatically generated hash of the error thrown. It can be used to match the corresponding error in server-side logs.</p>
<h4 id="retry"><code>retry</code></h4>
<p>The cause of an error can sometimes be temporary. In these cases, trying again might resolve the issue.</p>
<p>An error component can use the <code>retry()</code> function to prompt the user to attempt to recover from the error. When executed, the function will try to re-fetch and re-render the error boundary's children. If successful, the fallback error component is replaced with the result of the re-render.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/error.tsx"'><code>'use client' // Error boundaries must be Client Components

export default function Error({
  error,
  retry,
}: {
  error: unknown
  retry: () =&gt; void
}) {
  return (
    &lt;div&gt;
      &lt;h2&gt;Something went wrong!&lt;/h2&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/error.js"'><code>'use client' // Error boundaries must be Client Components

export default function Error({ error, retry }) {
  return (
    &lt;div&gt;
      &lt;h2&gt;Something went wrong!&lt;/h2&gt;
      &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
    &lt;/div&gt;
  )
}</code></pre>
<h4 id="reset"><code>reset</code></h4>
<p>In most cases, you should use <a href="#/docs/app/api-reference/file-conventions/error#retry"><code>retry()</code></a> instead. However, if you have a specific reason to clear the error state and re-render the error boundary's children without re-fetching the contents, you can use the <code>reset()</code> function.</p>
<h2 id="examples">Examples</h2>
<h3 id="global-error">Global Error</h3>
<p>While less common, you can handle errors in the root layout or template using <code>global-error.jsx</code>, located in the root app directory, even when leveraging <a href="#/docs/app/guides/internationalization">internationalization</a>. Global error UI must define its own <code>&lt;html&gt;</code> and <code>&lt;body&gt;</code> tags, global styles, fonts, or other dependencies that your error page requires. This file replaces the root layout or template when active.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>global-error</code> and the built-in 500 page render their own document and do <strong>not</strong> include your global styles, so an app-level theme toggle (a class or <code>data-theme</code> attribute) won't reach them. The default UI follows the OS color scheme; to match your app's theme, apply it inside your own <code>global-error</code> component.</p>
</blockquote>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Error boundaries must be <a href="#/docs/app/getting-started/server-and-client-components#using-client-components">Client Components</a>, which means that <a href="#/docs/app/getting-started/metadata-and-og-images"><code>metadata</code> and <code>generateMetadata</code></a> exports are not supported in <code>global-error.jsx</code>. As an alternative, you can use the React <a href="https://react.dev/reference/react-dom/components/title"><code>&lt;title&gt;</code></a> component.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/global-error.tsx"'><code>'use client' // Error boundaries must be Client Components

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown
  retry: () =&gt; void
}) {
  return (
    // global-error must include html and body tags
    &lt;html&gt;
      &lt;body&gt;
        &lt;h2&gt;Something went wrong!&lt;/h2&gt;
        &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/global-error.js"'><code>'use client' // Error boundaries must be Client Components

export default function GlobalError({ error, retry }) {
  return (
    // global-error must include html and body tags
    &lt;html&gt;
      &lt;body&gt;
        &lt;h2&gt;Something went wrong!&lt;/h2&gt;
        &lt;button onClick={() =&gt; retry()}&gt;Try again&lt;/button&gt;
      &lt;/body&gt;
    &lt;/html&gt;
  )
}</code></pre>
<h3 id="graceful-error-recovery-with-a-custom-error-boundary">Graceful error recovery with a custom error boundary</h3>
<p>When rendering fails on the client, it can be useful to show the last known server rendered UI for a better user experience.</p>
<p>The <code>GracefullyDegradingErrorBoundary</code> is an example of a custom error boundary that captures and preserves the current HTML before an error occurs. If a rendering error happens, it re-renders the captured HTML and displays a persistent notification bar to inform the user.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/error.tsx"'><code>'use client'

import React, { Component, ErrorInfo, ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
  onError?: (error: Error, errorInfo: ErrorInfo) =&gt; void
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class GracefullyDegradingErrorBoundary extends Component&lt;
  ErrorBoundaryProps,
  ErrorBoundaryState
&gt; {
  private contentRef: React.RefObject&lt;HTMLDivElement | null&gt;

  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
    this.contentRef = React.createRef()
  }

  static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (this.props.onError) {
      this.props.onError(error, errorInfo)
    }
  }

  render() {
    if (this.state.hasError) {
      // Render the current HTML content without hydration
      return (
        &lt;&gt;
          &lt;div
            ref={this.contentRef}
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html: this.contentRef.current?.innerHTML || '',
            }}
          /&gt;
          &lt;div className="fixed bottom-0 left-0 right-0 bg-red-600 text-white py-4 px-6 text-center"&gt;
            &lt;p className="font-semibold"&gt;
              An error occurred during page rendering
            &lt;/p&gt;
          &lt;/div&gt;
        &lt;/&gt;
      )
    }

    return &lt;div ref={this.contentRef}&gt;{this.props.children}&lt;/div&gt;
  }
}

export default GracefullyDegradingErrorBoundary</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/error.js"'><code>'use client'

import React, { Component, createRef } from 'react'

class GracefullyDegradingErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
    this.contentRef = createRef()
  }

  static getDerivedStateFromError(_) {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    if (this.props.onError) {
      this.props.onError(error, errorInfo)
    }
  }

  render() {
    if (this.state.hasError) {
      // Render the current HTML content without hydration
      return (
        &lt;&gt;
          &lt;div
            ref={this.contentRef}
            suppressHydrationWarning
            dangerouslySetInnerHTML={{
              __html: this.contentRef.current?.innerHTML || '',
            }}
          /&gt;
          &lt;div className="fixed bottom-0 left-0 right-0 bg-red-600 text-white py-4 px-6 text-center"&gt;
            &lt;p className="font-semibold"&gt;
              An error occurred during page rendering
            &lt;/p&gt;
          &lt;/div&gt;
        &lt;/&gt;
      )
    }

    return &lt;div ref={this.contentRef}&gt;{this.props.children}&lt;/div&gt;
  }
}

export default GracefullyDegradingErrorBoundary</code></pre>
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
<td><code>retry</code> prop became stable.</td>
</tr>
<tr>
<td><code>v16.2.0</code></td>
<td><code>unstable_retry</code> prop added.</td>
</tr>
<tr>
<td><code>v15.2.0</code></td>
<td>Also display <code>global-error</code> in development.</td>
</tr>
<tr>
<td><code>v13.1.0</code></td>
<td><code>global-error</code> introduced.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td><code>error</code> introduced.</td>
</tr>
</tbody></table>
<h2 id="learn-more-about-error-handling">Learn more about error handling</h2>
<ul>
<li><a href="#/docs/app/getting-started/error-handling">Error Handling</a>: Learn how to display expected errors and handle uncaught exceptions.</li>
</ul>
`
})

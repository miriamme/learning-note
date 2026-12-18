registerDocument("/docs/app/getting-started/error-handling", {
  ko: `<p>오류는 두 가지 범주로 나눌 수 있습니다 : 예상 오류 및 불안정한 예외. 이 페이지는 다음의 오류를 처리 할 수 있는 방법을 통해 걸어 갑니다.js 애플리케이션. <a href="#/docs/app/getting-started/error-handling#handling-expected-errors">↗ expected errors</a> <a href="#/docs/app/getting-started/error-handling#handling-uncaught-exceptions">↗ uncaught exceptions</a></p>
<h2 id="handling-expected-errors">예상된 오류 처리</h2>
<p>예상 오류는 서버 측 양식 유효성 검사 또는 실패 요청과 같은 애플리케이션의 정상적인 작동 중에 발생할 수 있는 사람들입니다. 이 오류는 명시적으로 처리되어야하며 클라이언트로 반환되어야 합니다. <a href="#/docs/app/guides/forms">↗ server-side form validation</a></p>
<h3 id="server-functions">Server Functions</h3>
<p><a href="https://react.dev/reference/rsc/server-functions">Server Functions</a>에서 예상 오류를 처리 할 <a href="https://react.dev/reference/react/useActionState">useActionState</a> Hook을 사용할 수 있습니다.</p>
<p>이 오류에 대해서는 <code>try</code>/<code>catch</code> 블록을 사용하여 오류를 발생시킵니다. 대신, 모델은 반환 값으로 예상 오류를 발생시킵니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

export async function createPost(prevState: any, formData: FormData) {
  const title = formData.get('title')
  const content = formData.get('content')

  const res = await fetch('https://api.vercel.app/posts', {
    method: 'POST',
    body: { title, content },
  })
  const json = await res.json()

  if (!res.ok) {
    return { message: 'Failed to create post' }
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

export async function createPost(prevState, formData) {
  const title = formData.get('title')
  const content = formData.get('content')

  const res = await fetch('https://api.vercel.app/posts', {
    method: 'POST',
    body: { title, content },
  })
  const json = await res.json()

  if (!res.ok) {
    return { message: 'Failed to create post' }
  }
}</code></pre>
<p><code>useActionState</code> 후크로 동작을 전달하고 오류 메시지를 표시하려면 <code>state</code>를 반환합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={11,19} title="app/ui/form.tsx"'><code>'use client'

import { useActionState } from 'react'
import { createPost } from '@/app/actions'

const initialState = {
  message: '',
}

export function Form() {
  const [state, formAction, pending] = useActionState(createPost, initialState)

  return (
    &lt;form action={formAction}&gt;
      &lt;label htmlFor="title"&gt;Title&lt;/label&gt;
      &lt;input type="text" id="title" name="title" required /&gt;
      &lt;label htmlFor="content"&gt;Content&lt;/label&gt;
      &lt;textarea id="content" name="content" required /&gt;
      {state?.message &amp;&amp; &lt;p aria-live="polite"&gt;{state.message}&lt;/p&gt;}
      &lt;button disabled={pending}&gt;Create Post&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={11,19} title="app/ui/form.js"'><code>'use client'

import { useActionState } from 'react'
import { createPost } from '@/app/actions'

const initialState = {
  message: '',
}

export function Form() {
  const [state, formAction, pending] = useActionState(createPost, initialState)

  return (
    &lt;form action={formAction}&gt;
      &lt;label htmlFor="title"&gt;Title&lt;/label&gt;
      &lt;input type="text" id="title" name="title" required /&gt;
      &lt;label htmlFor="content"&gt;Content&lt;/label&gt;
      &lt;textarea id="content" name="content" required /&gt;
      {state?.message &amp;&amp; &lt;p aria-live="polite"&gt;{state.message}&lt;/p&gt;}
      &lt;button disabled={pending}&gt;Create Post&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<h3 id="server-components">서버 컴포넌트</h3>
<p>Server Component 내부의 데이터를 태깅하면, 오류 메시지 또는 <a href="#/docs/app/api-reference/functions/redirect">redirect</a>을 정적으로 렌더링할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  const res = await fetch(\`https://...\`)
  const data = await res.json()

  if (!res.ok) {
    return 'There was an error.'
  }

  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default async function Page() {
  const res = await fetch(\`https://...\`)
  const data = await res.json()

  if (!res.ok) {
    return 'There was an error.'
  }

  return '...'
}</code></pre>
<h3 id="not-found">견적 요청</h3>
<p><a href="#/docs/app/api-reference/functions/not-found">notFound</a> 함수를 경로 세그먼트 내에서 호출하고 404 UI를 표시하는 <a href="#/docs/app/api-reference/file-conventions/not-found">not-found.js</a> 파일을 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { notFound } from 'next/navigation'
import { getPostBySlug } from '@/lib/posts'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return &lt;div&gt;{post.title}&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/blog/[slug]/not-found.tsx"'><code>export default function NotFound() {
  return &lt;div&gt;404 - Page Not Found&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>import { notFound } from 'next/navigation'
import { getPostBySlug } from '@/lib/posts'

export default async function Page({ params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return &lt;div&gt;{post.title}&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/blog/[slug]/not-found.js"'><code>export default function NotFound() {
  return &lt;div&gt;404 - Page Not Found&lt;/div&gt;
}</code></pre>
<h2 id="handling-uncaught-exceptions">Handling uncaught exceptions</h2>
<p>정상적인 예외는 애플리케이션의 정상적인 흐름 동안 발생할 수 있는 버그 또는 문제점을 나타내는 예기치 않은 오류입니다. 이러한 오류를 던지고 처리해야 합니다. 그런 다음 오류 경계에 의해 잡을 것입니다.</p>
<h3 id="nested-error-boundaries">Nested error 경계</h3>
<p>Next.js는 오류 경계를 사용하여 손상된 예외를 처리합니다. 오류 경계는 자녀 컴포넌트에서 오류를 잡아 충돌하는 컴포넌트 트리 대신 미백 UI를 표시합니다.</p>
<p><a href="#/docs/app/api-reference/file-conventions/error">error.js</a> 파일을 경로 세그먼트에 추가하여 오류 경계를 생성하고 React 컴포넌트를 내보내기:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/error.tsx"'><code>'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

export default function ErrorPage({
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

export default function ErrorPage({ error, retry }) {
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
<p>오류는 가장 가까운 부모 오류 경계까지 거품이 일 것입니다. 이것은 경로 계층의 다른 수준에서 <code>error.tsx</code> 파일을 배치하여 과립 오류 처리 할 수 있습니다. <a href="#/docs/app/getting-started/project-structure#component-hierarchy">↗ route hierarchy</a></p>
<p><img alt="Nested Error Component Hierarchy" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/nested-error-component-hierarchy.png"/></p>
<p>컴포넌트 수준 오류 복구를 위해 <a href="#/docs/app/api-reference/functions/catchError">catchError</a> 함수는 컴포넌트 트리의 일부를 감싸는 오류 경계를 만들 수 있습니다.</p>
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
<p>그런 다음 모든 레이아웃 또는 페이지에 래퍼로 반환 된 컴포넌트를 사용합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/some-component.tsx"'><code>import ErrorBoundary from './custom-error-boundary'

export default function Component({ children }: { children: React.ReactNode }) {
  return &lt;ErrorBoundary title="Dashboard Error"&gt;{children}&lt;/ErrorBoundary&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/some-component.js"'><code>import ErrorBoundary from './custom-error-boundary'

export default function Component({ children }) {
  return &lt;ErrorBoundary title="Dashboard Error"&gt;{children}&lt;/ErrorBoundary&gt;
}</code></pre>
<p>오류 경계는 이벤트 핸들러 내부 오류를 잡지 않습니다. 전체 애플리케이션을 충돌 대신에 떨어지는 UI를 표시하는 렌더링 중에 오류를 잡기 위해 설계되었습니다. <a href="https://react.dev/reference/react/Component#static-getderivedstatefromerror">↗ during rendering</a></p>
<p>일반적으로, 이벤트 핸들러 또는 동기화 코드의 오류는 렌더링 후 실행하기 때문에 오류 경계에 의해 처리되지 않습니다.</p>
<p>이 경우를 처리하려면 수동으로 오류를 잡고 <code>useState</code> 또는 <code>useReducer</code>를 사용하여 저장 한 다음 UI를 업데이트하여 사용자를 알리십시오.</p>
<pre data-lang="tsx"><code>'use client'

import { useState } from 'react'

export function Button() {
  const [error, setError] = useState(null)

  const handleClick = () =&gt; {
    try {
      // do some work that might fail
      throw new Error('Exception')
    } catch (reason) {
      setError(reason)
    }
  }

  if (error) {
    /* render fallback UI */
  }

  return (
    &lt;button type="button" onClick={handleClick}&gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<p><code>useTransition</code>에서 <code>startTransition</code> 내부의 오류가 발생하면 가장 가까운 오류 경계로 버립니다.</p>
<pre data-lang="tsx"><code>'use client'

import { useTransition } from 'react'

export function Button() {
  const [pending, startTransition] = useTransition()

  const handleClick = () =&gt;
    startTransition(() =&gt; {
      throw new Error('Exception')
    })

  return (
    &lt;button type="button" onClick={handleClick}&gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<h3 id="global-errors">Global Errors</h3>
<p>일반적으로, 당신은 국제화를 레버리지 때 루트 응용 디렉터리에 위치한 <a href="#/docs/app/api-reference/file-conventions/error#global-error">global-error.js</a> 파일을 사용하여 루트 레이아웃에서 오류를 처리 할 수 있습니다. Global error UI는 <code>&lt;html&gt;</code>과 <code>&lt;body&gt;</code> 태그를 정의해야 하며, root layout이나 Template을 대체하기 때문에 활성화할 수 있습니다. <a href="#/docs/app/guides/internationalization">↗ internationalization</a></p>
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
<h2 id="api-reference">API 레퍼런스</h2>
<p>API Reference를 읽으시면 이 페이지에서 언급된 기능에 대해 자세히 알아보세요.</p>
<ul>
<li>리디렉션: 리디렉션 함수의 API 참조. <a href="#/docs/app/api-reference/functions/redirect">↗ redirect</a></li>
<li><a href="#/docs/app/api-reference/file-conventions/error">error.js</a>: 오류.js 특수 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/catchError">catchError</a>: catchError 함수의 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/not-found">notFound</a>: notFound 함수의 API 참조.</li>
<li><a href="#/docs/app/api-reference/file-conventions/not-found">not-found.js</a>: not-found.js 파일에 대한 API 참조.</li>
</ul>
`,
  en: `<p>Errors can be divided into two categories: <a href="#/docs/app/getting-started/error-handling#handling-expected-errors">expected errors</a> and <a href="#/docs/app/getting-started/error-handling#handling-uncaught-exceptions">uncaught exceptions</a>. This page will walk you through how you can handle these errors in your Next.js application.</p>
<h2 id="handling-expected-errors">Handling expected errors</h2>
<p>Expected errors are those that can occur during the normal operation of the application, such as those from <a href="#/docs/app/guides/forms">server-side form validation</a> or failed requests. These errors should be handled explicitly and returned to the client.</p>
<h3 id="server-functions">Server Functions</h3>
<p>You can use the <a href="https://react.dev/reference/react/useActionState"><code>useActionState</code></a> hook to handle expected errors in <a href="https://react.dev/reference/rsc/server-functions">Server Functions</a>.</p>
<p>For these errors, avoid using <code>try</code>/<code>catch</code> blocks and throw errors. Instead, model expected errors as return values.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

export async function createPost(prevState: any, formData: FormData) {
  const title = formData.get('title')
  const content = formData.get('content')

  const res = await fetch('https://api.vercel.app/posts', {
    method: 'POST',
    body: { title, content },
  })
  const json = await res.json()

  if (!res.ok) {
    return { message: 'Failed to create post' }
  }
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

export async function createPost(prevState, formData) {
  const title = formData.get('title')
  const content = formData.get('content')

  const res = await fetch('https://api.vercel.app/posts', {
    method: 'POST',
    body: { title, content },
  })
  const json = await res.json()

  if (!res.ok) {
    return { message: 'Failed to create post' }
  }
}</code></pre>
<p>You can pass your action to the <code>useActionState</code> hook and use the returned <code>state</code> to display an error message.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={11,19} title="app/ui/form.tsx"'><code>'use client'

import { useActionState } from 'react'
import { createPost } from '@/app/actions'

const initialState = {
  message: '',
}

export function Form() {
  const [state, formAction, pending] = useActionState(createPost, initialState)

  return (
    &lt;form action={formAction}&gt;
      &lt;label htmlFor="title"&gt;Title&lt;/label&gt;
      &lt;input type="text" id="title" name="title" required /&gt;
      &lt;label htmlFor="content"&gt;Content&lt;/label&gt;
      &lt;textarea id="content" name="content" required /&gt;
      {state?.message &amp;&amp; &lt;p aria-live="polite"&gt;{state.message}&lt;/p&gt;}
      &lt;button disabled={pending}&gt;Create Post&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={11,19} title="app/ui/form.js"'><code>'use client'

import { useActionState } from 'react'
import { createPost } from '@/app/actions'

const initialState = {
  message: '',
}

export function Form() {
  const [state, formAction, pending] = useActionState(createPost, initialState)

  return (
    &lt;form action={formAction}&gt;
      &lt;label htmlFor="title"&gt;Title&lt;/label&gt;
      &lt;input type="text" id="title" name="title" required /&gt;
      &lt;label htmlFor="content"&gt;Content&lt;/label&gt;
      &lt;textarea id="content" name="content" required /&gt;
      {state?.message &amp;&amp; &lt;p aria-live="polite"&gt;{state.message}&lt;/p&gt;}
      &lt;button disabled={pending}&gt;Create Post&lt;/button&gt;
    &lt;/form&gt;
  )
}</code></pre>
<h3 id="server-components">Server Components</h3>
<p>When fetching data inside of a Server Component, you can use the response to conditionally render an error message or <a href="#/docs/app/api-reference/functions/redirect"><code>redirect</code></a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/page.tsx"'><code>export default async function Page() {
  const res = await fetch(\`https://...\`)
  const data = await res.json()

  if (!res.ok) {
    return 'There was an error.'
  }

  return '...'
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/page.js"'><code>export default async function Page() {
  const res = await fetch(\`https://...\`)
  const data = await res.json()

  if (!res.ok) {
    return 'There was an error.'
  }

  return '...'
}</code></pre>
<h3 id="not-found">Not found</h3>
<p>You can call the <a href="#/docs/app/api-reference/functions/not-found"><code>notFound</code></a> function within a route segment and use the <a href="#/docs/app/api-reference/file-conventions/not-found"><code>not-found.js</code></a> file to show a 404 UI.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/page.tsx"'><code>import { notFound } from 'next/navigation'
import { getPostBySlug } from '@/lib/posts'

export default async function Page({
  params,
}: {
  params: Promise&lt;{ slug: string }&gt;
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return &lt;div&gt;{post.title}&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/blog/[slug]/not-found.tsx"'><code>export default function NotFound() {
  return &lt;div&gt;404 - Page Not Found&lt;/div&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/page.js"'><code>import { notFound } from 'next/navigation'
import { getPostBySlug } from '@/lib/posts'

export default async function Page({ params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return &lt;div&gt;{post.title}&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/blog/[slug]/not-found.js"'><code>export default function NotFound() {
  return &lt;div&gt;404 - Page Not Found&lt;/div&gt;
}</code></pre>
<h2 id="handling-uncaught-exceptions">Handling uncaught exceptions</h2>
<p>Uncaught exceptions are unexpected errors that indicate bugs or issues that should not occur during the normal flow of your application. These should be handled by throwing errors, which will then be caught by error boundaries.</p>
<h3 id="nested-error-boundaries">Nested error boundaries</h3>
<p>Next.js uses error boundaries to handle uncaught exceptions. Error boundaries catch errors in their child components and display a fallback UI instead of the component tree that crashed.</p>
<p>Create an error boundary by adding an <a href="#/docs/app/api-reference/file-conventions/error"><code>error.js</code></a> file inside a route segment and exporting a React component:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/error.tsx"'><code>'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

export default function ErrorPage({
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

export default function ErrorPage({ error, retry }) {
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
<p>Errors will bubble up to the nearest parent error boundary. This allows for granular error handling by placing <code>error.tsx</code> files at different levels in the <a href="#/docs/app/getting-started/project-structure#component-hierarchy">route hierarchy</a>.</p>
<p><img alt="Nested Error Component Hierarchy" loading="lazy" src="https://h8DxKfmAPhn8O0p3.public.blob.vercel-storage.com/docs/light/nested-error-component-hierarchy.png"/></p>
<p>For component-level error recovery, the <a href="#/docs/app/api-reference/functions/catchError"><code>catchError</code></a> function lets you create error boundaries that can wrap any part of your component tree:</p>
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
<p>Then use the returned component as a wrapper in any layout or page:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/some-component.tsx"'><code>import ErrorBoundary from './custom-error-boundary'

export default function Component({ children }: { children: React.ReactNode }) {
  return &lt;ErrorBoundary title="Dashboard Error"&gt;{children}&lt;/ErrorBoundary&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/some-component.js"'><code>import ErrorBoundary from './custom-error-boundary'

export default function Component({ children }) {
  return &lt;ErrorBoundary title="Dashboard Error"&gt;{children}&lt;/ErrorBoundary&gt;
}</code></pre>
<p>Error boundaries don't catch errors inside event handlers. They're designed to catch errors <a href="https://react.dev/reference/react/Component#static-getderivedstatefromerror">during rendering</a> to show a <strong>fallback UI</strong> instead of crashing the whole app.</p>
<p>In general, errors in event handlers or async code aren’t handled by error boundaries because they run after rendering.</p>
<p>To handle these cases, catch the error manually and store it using <code>useState</code> or <code>useReducer</code>, then update the UI to inform the user.</p>
<pre data-lang="tsx"><code>'use client'

import { useState } from 'react'

export function Button() {
  const [error, setError] = useState(null)

  const handleClick = () =&gt; {
    try {
      // do some work that might fail
      throw new Error('Exception')
    } catch (reason) {
      setError(reason)
    }
  }

  if (error) {
    /* render fallback UI */
  }

  return (
    &lt;button type="button" onClick={handleClick}&gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<p>Note that unhandled errors inside <code>startTransition</code> from <code>useTransition</code>, will bubble up to the nearest error boundary.</p>
<pre data-lang="tsx"><code>'use client'

import { useTransition } from 'react'

export function Button() {
  const [pending, startTransition] = useTransition()

  const handleClick = () =&gt;
    startTransition(() =&gt; {
      throw new Error('Exception')
    })

  return (
    &lt;button type="button" onClick={handleClick}&gt;
      Click me
    &lt;/button&gt;
  )
}</code></pre>
<h3 id="global-errors">Global errors</h3>
<p>While less common, you can handle errors in the root layout using the <a href="#/docs/app/api-reference/file-conventions/error#global-error"><code>global-error.js</code></a> file, located in the root app directory, even when leveraging <a href="#/docs/app/guides/internationalization">internationalization</a>. Global error UI must define its own <code>&lt;html&gt;</code> and <code>&lt;body&gt;</code> tags, since it is replacing the root layout or template when active.</p>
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
<h2 id="api-reference">API Reference</h2>
<p>Learn more about the features mentioned in this page by reading the API Reference.</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/redirect">redirect</a>: API Reference for the redirect function.</li>
<li><a href="#/docs/app/api-reference/file-conventions/error">error.js</a>: API reference for the error.js special file.</li>
<li><a href="#/docs/app/api-reference/functions/catchError">catchError</a>: API Reference for the catchError function.</li>
<li><a href="#/docs/app/api-reference/functions/not-found">notFound</a>: API Reference for the notFound function.</li>
<li><a href="#/docs/app/api-reference/file-conventions/not-found">not-found.js</a>: API reference for the not-found.js file.</li>
</ul>
`
})

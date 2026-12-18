registerDocument("/docs/app/api-reference/functions/not-found", {
  ko: `<p><code>notFound</code> 함수는 not-found UI를 렌더링하는 오류를 발생시킵니다. 애플리케이션에 누락된 리소스를 처리하는 데 유용합니다. <code>not-found.js</code> 파일을 사용하여 UI를 사용자 정의할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/not-found">↗ not-found.js file</a></p>
<p><code>notFound()</code>을 Invoking은 <code>NEXT_HTTP_ERROR_FALLBACK;404</code> 오류를 발생시키고, 그 경로 세그먼트의 렌더링을 종료합니다. Next.js는 <code>&lt;meta name="robots" content="noindex" /&gt;</code> 태그를 주사하여 페이지가 색인되지 않습니다. 던지고 작동하기 때문에 렌더링 경로에 호출하십시오. 컴포넌트 또는 기능은 컴포넌트가 기다리고 있습니다. un-<code>await</code>ed promise throws에서 왼쪽으로 전화하면 아무 것도 붙잡지 않고 UI 렌더링이 되지 않습니다. (서버 로그 <code>⨯ unhandledRejection: NEXT_HTTP_ERROR_FALLBACK;404</code> 개발).</p>
<p><code>notFound()</code>은 Server 컴포넌트, <a href="#/docs/app/getting-started/mutating-data">Server Functions</a> 및 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>에서 호출 할 수 있습니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ 서버 컴포넌트</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/user/[id]/page.tsx"'><code>import { notFound } from 'next/navigation'

async function fetchUser(id: string) {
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
  const user = await fetchUser(id)

  if (!user) {
    notFound()
  }

  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/user/[id]/page.js"'><code>import { notFound } from 'next/navigation'

async function fetchUser(id) {
  const res = await fetch('https://...')
  if (!res.ok) return undefined
  return res.json()
}

export default async function Profile({ params }) {
  const { id } = await params
  const user = await fetchUser(id)

  if (!user) {
    notFound()
  }

  // ...
}</code></pre>
<h2 id="good-to-know">좋은 알고</h2>
<p><code>return notFound()</code>을 작성할 필요가 없습니다. 함수 실행을 중지하는 예외를 던지기 때문에 충분히 호출됩니다. TypeScript는 <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#never">never</a> 반환 유형에서 이것을 이해하므로, 먼저 좁힌 후속을 체크하는 값을 다음과 같이 이해합니다.</p>
<pre data-lang="tsx"><code>// fetchUser resolves to a user object, or undefined
const user = await fetchUser(id)

if (!user) {
  notFound()
}

// user is defined here
return &lt;Profile user={user} /&gt;</code></pre>
<p>예외는, 그것은 무언가가 그것을 붙잡기까지 통화 더미를 여행. 호출의 <code>try/catch</code>는 그것을 억제하고, 확실한 UI는 렌더링하지 않을 것입니다. 통화 근처의 오류를 잡을 필요가 있다면 <a href="#/docs/app/api-reference/functions/unstable_rethrow">unstable_rethrow</a>를 사용하여 중단을 먼저 하도록하십시오.</p>
<h2 id="examples">예제</h2>
<h3 id="calling-notfound-after-streaming-has-started">스트리밍 후 <code>notFound()</code> 호출</h3>
<p>쉘을 유지하고 데이터로드가 눈에 띄는 UI를 로딩하려면 전체 경로 차단 대신 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>에 감싸인 부품 내부의 존재 확인을 수행합니다. 체크의 관용 장소는 데이터가 필요한 컴포넌트에 의해 기다리고있는 데이터 접근 기능 자체입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={8} title="app/blog/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

async function getPost(slug: string) {
  const res = await fetch(\`https://api.example.com/posts/\${slug}\`)
  if (res.status === 404) {
    notFound()
  }
  if (!res.ok) {
    throw new Error(\`Failed to load post: \${res.status}\`)
  }
  return res.json()
}

async function Article({ slug }: { slug: string }) {
  const post = await getPost(slug)
  return (
    &lt;article&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/article&gt;
  )
}

export default async function PostPage({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await params

  return (
    &lt;section&gt;
      &lt;Link href="/blog"&gt;Blog&lt;/Link&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;Article slug={slug} /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={8} title="app/blog/[slug]/page.js"'><code>import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

async function getPost(slug) {
  const res = await fetch(\`https://api.example.com/posts/\${slug}\`)
  if (res.status === 404) {
    notFound()
  }
  if (!res.ok) {
    throw new Error(\`Failed to load post: \${res.status}\`)
  }
  return res.json()
}

async function Article({ slug }) {
  const post = await getPost(slug)
  return (
    &lt;article&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/article&gt;
  )
}

export default async function PostPage({ params }) {
  const { slug } = await params

  return (
    &lt;section&gt;
      &lt;Link href="/blog"&gt;Blog&lt;/Link&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;Article slug={slug} /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p>포스트가 존재하지 않을 때, <code>getPost</code>는 <code>notFound()</code>를 호출, 이는 던집니다. 렌더링 중에이 발생하기 때문에, 페이지 쉘이 이미 전송되었더라도, 스트림 된 콘텐츠의 장소에 렌더링하는 가장 가까운 <a href="#/docs/app/api-reference/file-conventions/not-found">not-found</a> 경계에 대한 예외가 발생했습니다.</p>
<p><code>not-found.tsx</code> 을 사용하여 UI를 정의합니다. 하나없이 가장 가까운 부모 <code>not-found</code> 경계 렌더링, 다음으로 떨어지는.js의 기본 404 페이지 :</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/not-found.tsx"'><code>export default function NotFound() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Post not found&lt;/h1&gt;
      &lt;p&gt;The post you're looking for doesn't exist.&lt;/p&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/not-found.js"'><code>export default function NotFound() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Post not found&lt;/h1&gt;
      &lt;p&gt;The post you're looking for doesn't exist.&lt;/p&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p>응답은 <code>notFound()</code> 실행 전에 <code>&lt;Suspense&gt;</code> 경계에서 스트리밍 시작되므로 <code>200</code> 상태를 유지합니다. Next.js는 <code>noindex</code> 태그를 추가합니다.</p>
<p><code>notFound()</code>은 응답 시작 전에 실행될 때 <code>404</code>를 반환합니다. 우선순위 코드 참조. <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">↗ Status codes</a></p>
<h3 id="serving-a-404-from-a-route-handler">경로 핸들러에서 404를 봉사</h3>
<p><code>notFound()</code>은 <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>에서도 작동합니다. <code>404</code>는 통화로 사용됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/api/posts/[slug]/route.ts"'><code>import { NextResponse } from 'next/server'
import { notFound } from 'next/navigation'

export async function GET(
  request: Request,
  { params }: RouteContext&lt;'/api/posts/[slug]'&gt;
) {
  const { slug } = await params
  const res = await fetch(\`https://api.example.com/posts/\${slug}\`)
  if (!res.ok) {
    notFound()
  }
  return NextResponse.json(await res.json())
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/api/posts/[slug]/route.js"'><code>import { NextResponse } from 'next/server'
import { notFound } from 'next/navigation'

export async function GET(request, { params }) {
  const { slug } = await params
  const res = await fetch(\`https://api.example.com/posts/\${slug}\`)
  if (!res.ok) {
    notFound()
  }
  return NextResponse.json(await res.json())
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
<td><code>v13.0.0</code></td>
<td><code>notFound</code> 소개.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/not-found">not-found.js</a>: not-found.js 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/forbidden">forbidden</a>: forbidden 함수를 위한 API 참고.</li>
<li>인증: API 권한 없는 함수에 대한 참조. <a href="#/docs/app/api-reference/functions/unauthorized">↗ unauthorized</a></li>
</ul>
`,
  en: `<p>The <code>notFound</code> function throws an error that renders the not-found UI. It's useful for handling missing resources in your application. You can customize the UI using the <a href="#/docs/app/api-reference/file-conventions/not-found"><code>not-found.js</code> file</a>.</p>
<p>Invoking <code>notFound()</code> throws a <code>NEXT_HTTP_ERROR_FALLBACK;404</code> error and terminates rendering of the route segment where it was thrown. Next.js also injects a <code>&lt;meta name="robots" content="noindex" /&gt;</code> tag so the page is not indexed. Because it works by throwing, call it in the render path: a component, or a function a component <code>await</code>s. A call left in an un-awaited promise throws where nothing catches it, and no not-found UI renders (in development the server logs <code>⨯ unhandledRejection: NEXT_HTTP_ERROR_FALLBACK;404</code>).</p>
<p><code>notFound()</code> can be invoked in <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a>, <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>, and <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/user/[id]/page.tsx"'><code>import { notFound } from 'next/navigation'

async function fetchUser(id: string) {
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
  const user = await fetchUser(id)

  if (!user) {
    notFound()
  }

  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/user/[id]/page.js"'><code>import { notFound } from 'next/navigation'

async function fetchUser(id) {
  const res = await fetch('https://...')
  if (!res.ok) return undefined
  return res.json()
}

export default async function Profile({ params }) {
  const { id } = await params
  const user = await fetchUser(id)

  if (!user) {
    notFound()
  }

  // ...
}</code></pre>
<h2 id="good-to-know">Good to know</h2>
<p>You do not need to write <code>return notFound()</code>. Calling it is enough, because it throws an exception that stops function execution. TypeScript understands this from its <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#never"><code>never</code></a> return type, so a value you check first stays narrowed afterward:</p>
<pre data-lang="tsx"><code>// fetchUser resolves to a user object, or undefined
const user = await fetchUser(id)

if (!user) {
  notFound()
}

// user is defined here
return &lt;Profile user={user} /&gt;</code></pre>
<p>Like any exception, it travels up the call stack until something catches it. A <code>try/catch</code> around the call suppresses it, and the not-found UI won't render. If you need to catch errors near the call, use <a href="#/docs/app/api-reference/functions/unstable_rethrow"><code>unstable_rethrow</code></a> to let the interrupt through first.</p>
<h2 id="examples">Examples</h2>
<h3 id="calling-notfound-after-streaming-has-started">Calling <code>notFound()</code> after streaming has started</h3>
<p>To keep a page's shell and loading UI visible while data loads, do the existence check inside a component wrapped in <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> instead of blocking the whole route. The idiomatic place for the check is the data-access function itself, awaited by the component that needs the data:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={8} title="app/blog/[slug]/page.tsx"'><code>import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

async function getPost(slug: string) {
  const res = await fetch(\`https://api.example.com/posts/\${slug}\`)
  if (res.status === 404) {
    notFound()
  }
  if (!res.ok) {
    throw new Error(\`Failed to load post: \${res.status}\`)
  }
  return res.json()
}

async function Article({ slug }: { slug: string }) {
  const post = await getPost(slug)
  return (
    &lt;article&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/article&gt;
  )
}

export default async function PostPage({ params }: PageProps&lt;'/blog/[slug]'&gt;) {
  const { slug } = await params

  return (
    &lt;section&gt;
      &lt;Link href="/blog"&gt;Blog&lt;/Link&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;Article slug={slug} /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={8} title="app/blog/[slug]/page.js"'><code>import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

async function getPost(slug) {
  const res = await fetch(\`https://api.example.com/posts/\${slug}\`)
  if (res.status === 404) {
    notFound()
  }
  if (!res.ok) {
    throw new Error(\`Failed to load post: \${res.status}\`)
  }
  return res.json()
}

async function Article({ slug }) {
  const post = await getPost(slug)
  return (
    &lt;article&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/article&gt;
  )
}

export default async function PostPage({ params }) {
  const { slug } = await params

  return (
    &lt;section&gt;
      &lt;Link href="/blog"&gt;Blog&lt;/Link&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;Article slug={slug} /&gt;
      &lt;/Suspense&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p>When the post doesn't exist, <code>getPost</code> calls <code>notFound()</code>, which throws. Because this happens during rendering, the exception propagates to the nearest <a href="#/docs/app/api-reference/file-conventions/not-found"><code>not-found</code></a> boundary, which renders in place of the streamed-in content, even though the page shell has already been sent.</p>
<p>Add a <code>not-found.tsx</code> alongside the route to define that UI. Without one, the nearest parent <code>not-found</code> boundary renders, falling back to Next.js's default 404 page:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[slug]/not-found.tsx"'><code>export default function NotFound() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Post not found&lt;/h1&gt;
      &lt;p&gt;The post you're looking for doesn't exist.&lt;/p&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[slug]/not-found.js"'><code>export default function NotFound() {
  return (
    &lt;section&gt;
      &lt;h1&gt;Post not found&lt;/h1&gt;
      &lt;p&gt;The post you're looking for doesn't exist.&lt;/p&gt;
    &lt;/section&gt;
  )
}</code></pre>
<p>The response starts streaming from the <code>&lt;Suspense&gt;</code> boundary before <code>notFound()</code> runs, so it keeps its <code>200</code> status. Next.js adds a <code>noindex</code> tag.</p>
<p><code>notFound()</code> returns a <code>404</code> when it runs before the response starts, including during prerendering. See <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">Status codes</a>.</p>
<h3 id="serving-a-404-from-a-route-handler">Serving a 404 from a Route Handler</h3>
<p><code>notFound()</code> also works in a <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>, where it serves a <code>404</code> to the caller.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/api/posts/[slug]/route.ts"'><code>import { NextResponse } from 'next/server'
import { notFound } from 'next/navigation'

export async function GET(
  request: Request,
  { params }: RouteContext&lt;'/api/posts/[slug]'&gt;
) {
  const { slug } = await params
  const res = await fetch(\`https://api.example.com/posts/\${slug}\`)
  if (!res.ok) {
    notFound()
  }
  return NextResponse.json(await res.json())
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/api/posts/[slug]/route.js"'><code>import { NextResponse } from 'next/server'
import { notFound } from 'next/navigation'

export async function GET(request, { params }) {
  const { slug } = await params
  const res = await fetch(\`https://api.example.com/posts/\${slug}\`)
  if (!res.ok) {
    notFound()
  }
  return NextResponse.json(await res.json())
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
<td><code>v13.0.0</code></td>
<td><code>notFound</code> introduced.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/not-found">not-found.js</a>: API reference for the not-found.js file.</li>
<li><a href="#/docs/app/api-reference/functions/forbidden">forbidden</a>: API Reference for the forbidden function.</li>
<li><a href="#/docs/app/api-reference/functions/unauthorized">unauthorized</a>: API Reference for the unauthorized function.</li>
</ul>
`
})

registerDocument("/docs/app/api-reference/functions/after", {
  ko: `<p><code>after</code>은 <code>after</code> 응답 (또는 사전 렌더링)을 실행하는 작업을 일정 할 수 있습니다. 이것은 로깅 및 분석과 같은 응답을 차단하지 않아야하는 작업 및 기타 부작용에 유용합니다.</p>
<p><a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> ( <a href="#/docs/app/api-reference/functions/generate-metadata">generateMetadata</a> 포함), <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>, <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> 및 <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>에서 사용할 수 있습니다.</p>
<p>함수는 응답 (또는 prerender)가 완료된 후 실행될 콜백을 허용합니다:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { after } from 'next/server'
// Custom logging function
import { log } from '@/app/utils'

export default function Layout({ children }: { children: React.ReactNode }) {
  after(() =&gt; {
    // Execute after the layout is rendered and sent to the user
    log()
  })
  return &lt;&gt;{children}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.jsx"'><code>import { after } from 'next/server'
// Custom logging function
import { log } from '@/app/utils'

export default function Layout({ children }) {
  after(() =&gt; {
    // Execute after the layout is rendered and sent to the user
    log()
  })
  return &lt;&gt;{children}&lt;/&gt;
}</code></pre>
<blockquote>
<p>알아 두기</p>
<p><code>after</code>은 요청시 API가 아니며 동적이되는 경로가 발생하지 않습니다. 정적 페이지에서 사용 된 경우 콜백은 빌드 시간 또는 페이지가 재검증 될 때마다 실행됩니다. <a href="#/docs/app/glossary#request-time-apis">↗ Request-time API</a></p>
</blockquote>
<h2 id="reference">레퍼런스</h2>
<h3 id="parameters">매개변수</h3>
<ul>
<li>응답 (또는 사전 렌더링)이 완료된 후 실행되는 콜백 함수.</li>
</ul>
<h3 id="duration">ᄋᄋᄋ</h3>
<p><code>after</code>은 플랫폼의 기본 또는 구성 된 최대 기간을 위해 실행됩니다. 플랫폼이 지원되면 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration">maxDuration</a> 경로 세그먼트 구성을 사용하여 타임 아웃 제한을 구성 할 수 있습니다.</p>
<h3 id="durability">내구성</h3>
<p><code>after</code>은 가장 좋은 점입니다. 콜백은 같은 프로세스에서 요청으로 실행되며, 리트되지 않으며 요청이 <code>maxDuration</code> 또는 서버가 정지되면 중지합니다. 이메일이나 처리 결제를 전송하는 등 완료해야 하는 작업에 대해서는, 배경 작업을 사용합니다. <a href="#/docs/app/guides/background-jobs">↗ background job</a></p>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li><code>after</code>은 응답이 성공적으로 완료되지 않았더라도 실행됩니다. 오류가 발생하거나 <code>notFound</code> 또는 <code>redirect</code>가 호출되면 포함하십시오.</li>
<li>Server 컴포넌트에서 React <a href="https://react.dev/reference/react/cache">cache</a>을 사용하여 <code>after</code> 내부에 호출되는 함수를 deduplicate 할 수 있습니다. 콜백은 렌더링 중에 이미 계산된 값을 사용합니다. <code>React.cache</code>를 사용하여 Reusing 데이터를 참조하십시오. <a href="#/docs/app/getting-started/fetching-data#reusing-data-with-reactcache">↗ React.cache로 데이터를 재사용</a></li>
<li><code>after</code>은 다른 <code>after</code> 통화 안쪽에 배열될 수 있습니다, 예를 들면, 당신은 추가 기능을 추가하기 위하여 <code>after</code> 통화를 감싸는 실용 기능을 창조할 수 있습니다.</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="with-request-apis">API 요청</h3>
<p><a href="#/docs/app/api-reference/functions/cookies">cookies</a>과 <a href="#/docs/app/api-reference/functions/headers">headers</a> 내부 <code>after</code>와 같은 API를 사용할 수 있는지 여부는 <code>after</code>가 호출되는 곳에 따라 다릅니다.</p>
<h4 id="in-route-handlers-and-server-functions">Route Handlers 및 Server 기능에서</h4>
<p><code>cookies</code>과 <code>headers</code>를 <code>after</code> 콜백 내부에 직접 호출할 수 있습니다. Route 핸들러와 서버 기능에서 사용할 때. 이것은 으로깅 활동 <code>after</code> 의 뮤테이션 또는 API 요청에 유용합니다. 예를 들어: <a href="#/docs/app/api-reference/file-conventions/route">↗ 라우트 핸들러</a> <a href="#/docs/app/getting-started/mutating-data">↗ Server Functions</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={2,10-16} title="app/api/route.ts"'><code>import { after } from 'next/server'
import { cookies, headers } from 'next/headers'
import { logUserAction } from '@/app/utils'

export async function POST(request: Request) {
  // Perform mutation
  // ...

  // Log user activity for analytics
  after(async () =&gt; {
    const userAgent = (await headers()).get('user-agent') || 'unknown'
    const sessionCookie =
      (await cookies()).get('session-id')?.value || 'anonymous'

    logUserAction({ sessionCookie, userAgent })
  })

  return new Response(JSON.stringify({ status: 'success' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={2,10-16} title="app/api/route.js"'><code>import { after } from 'next/server'
import { cookies, headers } from 'next/headers'
import { logUserAction } from '@/app/utils'

export async function POST(request) {
  // Perform mutation
  // ...

  // Log user activity for analytics
  after(async () =&gt; {
    const userAgent = (await headers()).get('user-agent') || 'unknown'
    const sessionCookie =
      (await cookies()).get('session-id')?.value || 'anonymous'

    logUserAction({ sessionCookie, userAgent })
  })

  return new Response(JSON.stringify({ status: 'success' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}</code></pre>
<h4 id="in-server-components-pages-and-layouts">Server 컴포넌트(페이지 및 레이아웃)</h4>
<p><a href="#/docs/app/getting-started/server-and-client-components">서버 컴포넌트</a> (페이지, 레이아웃, <code>generateMetadata</code>)는 <code>cookies</code>, <code>headers</code>, 또는 <code>after</code> 내부의 다른 요청 시간 API를 사용할 수 없습니다. 다음은 Next.js가 컴포넌트 트리의 일부가 <a href="#/docs/app/glossary#partial-prerendering-ppr">Partial Prerendering</a> 및 Cache 컴포넌트를 지원하는 요청 데이터를 알고 있어야하지만 <code>after</code>는 <code>after</code> React의 렌더링 수명주기를 실행합니다. <a href="#/docs/app/getting-started/caching">↗ 캐시 컴포넌트</a></p>
<p>Server Component의 <code>after</code> 콜백 내부의 데이터 요청이 필요한 경우, 우선적으로 읽어보고 값을 전달하십시오.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={8-10,12} title="app/page.tsx"'><code>import { after } from 'next/server'
import { cookies, headers } from 'next/headers'
import { logUserAction } from '@/app/utils'

export default async function Page() {
  // Read request data before \`after\` — this is allowed
  // These calls will be read during the component's rendering lifecycle
  const userAgent = (await headers()).get('user-agent') || 'unknown'
  const sessionCookie =
    (await cookies()).get('session-id')?.value || 'anonymous'

  after(() =&gt; {
    // Use the values read above
    logUserAction({ sessionCookie, userAgent })
  })

  return &lt;h1&gt;My Page&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={8-10,12} title="app/page.jsx"'><code>import { after } from 'next/server'
import { cookies, headers } from 'next/headers'
import { logUserAction } from '@/app/utils'

export default async function Page() {
  // Read request data before \`after\` — this is allowed
  // These calls will be read during the component's rendering lifecycle
  const userAgent = (await headers()).get('user-agent') || 'unknown'
  const sessionCookie =
    (await cookies()).get('session-id')?.value || 'anonymous'

  after(() =&gt; {
    // Use the values read above
    logUserAction({ sessionCookie, userAgent })
  })

  return &lt;h1&gt;My Page&lt;/h1&gt;
}</code></pre>
<p><code>cookies()</code> 또는 <code>headers()</code>를 서버 컴포넌트의 <code>after</code> 콜백 내부에 호출하면 실행 오류를 발생시킵니다.</p>
<h4 id="with-cache-components">캐시 컴포넌트와</h4>
<p><a href="#/docs/app/getting-started/caching">캐시 컴포넌트</a>을 사용할 때 <code>cookies</code> 또는 <code>headers</code> 같은 요청 데이터를 액세스하는 컴포넌트는 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>에 감싸야하므로 페이지의 나머지는 정적 쉘으로 미리 정의 할 수 있습니다.</p>
<p>동적 컴포넌트에서 요청 데이터를 읽고 <code>after</code>로 전달하여 <code>after</code>과 함께 이 패턴을 결합 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={18-19,22-24} title="app/page.tsx"'><code>import { Suspense } from 'react'
import { after } from 'next/server'
import { cookies } from 'next/headers'
import { logUserAction } from '@/app/utils'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;Part of the static shell&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;DynamicContent /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function DynamicContent() {
  const sessionCookie =
    (await cookies()).get('session-id')?.value || 'anonymous'

  // Schedule work after the response is sent
  after(() =&gt; {
    logUserAction({ sessionCookie })
  })

  return &lt;p&gt;Your session: {sessionCookie}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={18-19,22-24} title="app/page.jsx"'><code>import { Suspense } from 'react'
import { after } from 'next/server'
import { cookies } from 'next/headers'
import { logUserAction } from '@/app/utils'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;Part of the static shell&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;DynamicContent /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function DynamicContent() {
  const sessionCookie =
    (await cookies()).get('session-id')?.value || 'anonymous'

  // Schedule work after the response is sent
  after(() =&gt; {
    logUserAction({ sessionCookie })
  })

  return &lt;p&gt;Your session: {sessionCookie}&lt;/p&gt;
}</code></pre>
<p>이 예에서 <code>&lt;h1&gt;</code> 및 <code>&lt;Suspense&gt;</code>의 fallback은 정적 쉘에 포함되어 있습니다. <code>DynamicContent</code>는 렌더링 중에 쿠키를 읽고 <code>after</code>로 전달합니다. <code>cookies()</code>가 <code>after</code> 콜백 (부품 렌더링을 결정) 밖에서 호출되므로이 작업을 올바르게 수행합니다.</p>
<h2 id="platform-support">플랫폼 지원</h2>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>지원</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js 서버에서</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker 컨테이너</a></td>
<td>예</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>이름 *</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">어댑터</a></td>
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>자체 호스팅 Next.js가 언제 <code>after</code>을 구성하는 방법을 알아보세요. <a href="#/docs/app/guides/self-hosting#after">↗ configure after</a></p>
<p>참조 : Serverless 플랫폼에 대한 <code>after</code> 지원</p>
<p>Serverless context의 <code>after</code> 사용은 <code>after</code>을 완료하기 위해 동기 작업을 기다리는 데는 응답이 전송되었습니다. Next.js와 Vercel에서 <a href="https://vercel.com/docs/functions/functions-api-reference#waituntil">waitUntil</a>(promise)라는 primitive를 사용하여 <code>waitUntil</code>로 전달된 모든 약속까지 서버가 없는 인접의 수명을 연장합니다.</p>
<p><code>after</code>을 실행할 수 있는 사용자를 원하면 아날로그 방식으로 행동하는 <code>waitUntil</code>의 구현을 제공해야 합니다.</p>
<p><code>after</code>이 호출되면 Next.js는 <code>waitUntil</code>에 액세스합니다.</p>
<pre data-lang="jsx"><code>const RequestContext = globalThis[Symbol.for('@next/request-context')]
const contextValue = RequestContext?.get()
const waitUntil = contextValue?.waitUntil</code></pre>
<p><code>globalThis[Symbol.for('@next/request-context')]</code>이 다음과 같은 객체를 포함 할 것으로 예상되는 것을 의미합니다.</p>
<pre data-lang="tsx"><code>type NextRequestContext = {
  get(): NextRequestContextValue | undefined
}

type NextRequestContextValue = {
  waitUntil?: (promise: Promise&lt;any&gt;) =&gt; void
}</code></pre>
<p>여기에 구현의 예입니다.</p>
<pre data-lang="tsx"><code>import { AsyncLocalStorage } from 'node:async_hooks'

const RequestContextStorage = new AsyncLocalStorage&lt;NextRequestContextValue&gt;()

// Define and inject the accessor that next.js will use
const RequestContext: NextRequestContext = {
  get() {
    return RequestContextStorage.getStore()
  },
}
globalThis[Symbol.for('@next/request-context')] = RequestContext

const handler = (req, res) =&gt; {
  const contextValue = { waitUntil: YOUR_WAITUNTIL }
  // Provide the value
  return RequestContextStorage.run(contextValue, () =&gt; nextJsHandler(req, res))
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
<td><code>v15.1.0</code></td>
<td><code>after</code>은 안정되었습니다.</td>
</tr>
<tr>
<td><code>v15.0.0-rc</code></td>
<td><code>unstable_after</code> 소개.</td>
</tr>
</tbody></table>
`,
  en: `<p><code>after</code> allows you to schedule work to be executed after a response (or prerender) is finished. This is useful for tasks and other side effects that should not block the response, such as logging and analytics.</p>
<p>It can be used in <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> (including <a href="#/docs/app/api-reference/functions/generate-metadata"><code>generateMetadata</code></a>), <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>, <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>, and <a href="#/docs/app/api-reference/file-conventions/proxy">Proxy</a>.</p>
<p>The function accepts a callback that will be executed after the response (or prerender) is finished:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/layout.tsx"'><code>import { after } from 'next/server'
// Custom logging function
import { log } from '@/app/utils'

export default function Layout({ children }: { children: React.ReactNode }) {
  after(() =&gt; {
    // Execute after the layout is rendered and sent to the user
    log()
  })
  return &lt;&gt;{children}&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/layout.jsx"'><code>import { after } from 'next/server'
// Custom logging function
import { log } from '@/app/utils'

export default function Layout({ children }) {
  after(() =&gt; {
    // Execute after the layout is rendered and sent to the user
    log()
  })
  return &lt;&gt;{children}&lt;/&gt;
}</code></pre>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>after</code> is not a <a href="#/docs/app/glossary#request-time-apis">Request-time API</a> and calling it does not cause a route to become dynamic. If it's used within a static page, the callback will execute at build time, or whenever a page is revalidated.</p>
</blockquote>
<h2 id="reference">Reference</h2>
<h3 id="parameters">Parameters</h3>
<ul>
<li>A callback function which will be executed after the response (or prerender) is finished.</li>
</ul>
<h3 id="duration">Duration</h3>
<p><code>after</code> will run for the platform's default or configured max duration of your route. If your platform supports it, you can configure the timeout limit using the <a href="#/docs/app/api-reference/file-conventions/route-segment-config/maxDuration"><code>maxDuration</code></a> route segment config.</p>
<h3 id="durability">Durability</h3>
<p><code>after</code> is best-effort: the callback runs in the same process as the request, isn't retried, and stops if the request reaches its <code>maxDuration</code> or the server stops. For work that must complete, such as sending emails or processing payments, use a <a href="#/docs/app/guides/background-jobs">background job</a>.</p>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li><code>after</code> will be executed even if the response didn't complete successfully. Including when an error is thrown or when <code>notFound</code> or <code>redirect</code> is called.</li>
<li>In Server Components, you can use React <a href="https://react.dev/reference/react/cache"><code>cache</code></a> to deduplicate functions called inside <code>after</code>. The callback reuses values already computed during the render. See <a href="#/docs/app/getting-started/fetching-data#reusing-data-with-reactcache">Reusing data with <code>React.cache</code></a>.</li>
<li><code>after</code> can be nested inside other <code>after</code> calls, for example, you can create utility functions that wrap <code>after</code> calls to add additional functionality.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="with-request-apis">With request APIs</h3>
<p>Whether you can use request APIs like <a href="#/docs/app/api-reference/functions/cookies"><code>cookies</code></a> and <a href="#/docs/app/api-reference/functions/headers"><code>headers</code></a> inside <code>after</code> depends on where <code>after</code> is called from.</p>
<h4 id="in-route-handlers-and-server-functions">In Route Handlers and Server Functions</h4>
<p>You can call <code>cookies</code> and <code>headers</code> directly inside the <code>after</code> callback when used in <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a> and <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>. This is useful for logging activity after a mutation or API request. For example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts highlight={2,10-16} title="app/api/route.ts"'><code>import { after } from 'next/server'
import { cookies, headers } from 'next/headers'
import { logUserAction } from '@/app/utils'

export async function POST(request: Request) {
  // Perform mutation
  // ...

  // Log user activity for analytics
  after(async () =&gt; {
    const userAgent = (await headers()).get('user-agent') || 'unknown'
    const sessionCookie =
      (await cookies()).get('session-id')?.value || 'anonymous'

    logUserAction({ sessionCookie, userAgent })
  })

  return new Response(JSON.stringify({ status: 'success' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js highlight={2,10-16} title="app/api/route.js"'><code>import { after } from 'next/server'
import { cookies, headers } from 'next/headers'
import { logUserAction } from '@/app/utils'

export async function POST(request) {
  // Perform mutation
  // ...

  // Log user activity for analytics
  after(async () =&gt; {
    const userAgent = (await headers()).get('user-agent') || 'unknown'
    const sessionCookie =
      (await cookies()).get('session-id')?.value || 'anonymous'

    logUserAction({ sessionCookie, userAgent })
  })

  return new Response(JSON.stringify({ status: 'success' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}</code></pre>
<h4 id="in-server-components-pages-and-layouts">In Server Components (pages and layouts)</h4>
<p><a href="#/docs/app/getting-started/server-and-client-components">Server Components</a> (including pages, layouts, and <code>generateMetadata</code>) <strong>cannot</strong> use <code>cookies</code>, <code>headers</code>, or other Request-time APIs inside <code>after</code>. This is because Next.js needs to know which part of the component tree accesses request data to support <a href="#/docs/app/glossary#partial-prerendering-ppr">Partial Prerendering</a> and <a href="#/docs/app/getting-started/caching">Cache Components</a>, but <code>after</code> runs after React's rendering lifecycle.</p>
<p>If you need request data inside an <code>after</code> callback in a Server Component, read it beforehand and pass the values in:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={8-10,12} title="app/page.tsx"'><code>import { after } from 'next/server'
import { cookies, headers } from 'next/headers'
import { logUserAction } from '@/app/utils'

export default async function Page() {
  // Read request data before \`after\` — this is allowed
  // These calls will be read during the component's rendering lifecycle
  const userAgent = (await headers()).get('user-agent') || 'unknown'
  const sessionCookie =
    (await cookies()).get('session-id')?.value || 'anonymous'

  after(() =&gt; {
    // Use the values read above
    logUserAction({ sessionCookie, userAgent })
  })

  return &lt;h1&gt;My Page&lt;/h1&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={8-10,12} title="app/page.jsx"'><code>import { after } from 'next/server'
import { cookies, headers } from 'next/headers'
import { logUserAction } from '@/app/utils'

export default async function Page() {
  // Read request data before \`after\` — this is allowed
  // These calls will be read during the component's rendering lifecycle
  const userAgent = (await headers()).get('user-agent') || 'unknown'
  const sessionCookie =
    (await cookies()).get('session-id')?.value || 'anonymous'

  after(() =&gt; {
    // Use the values read above
    logUserAction({ sessionCookie, userAgent })
  })

  return &lt;h1&gt;My Page&lt;/h1&gt;
}</code></pre>
<p>Calling <code>cookies()</code> or <code>headers()</code> inside the <code>after</code> callback in a Server Component will throw a runtime error.</p>
<h4 id="with-cache-components">With Cache Components</h4>
<p>When using <a href="#/docs/app/getting-started/caching">Cache Components</a>, components that access request data like <code>cookies</code> or <code>headers</code> must be wrapped in <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a> so the rest of the page can be prerendered into a static shell.</p>
<p>You can combine this pattern with <code>after</code> by reading request data in a dynamic component and passing it into <code>after</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={18-19,22-24} title="app/page.tsx"'><code>import { Suspense } from 'react'
import { after } from 'next/server'
import { cookies } from 'next/headers'
import { logUserAction } from '@/app/utils'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;Part of the static shell&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;DynamicContent /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function DynamicContent() {
  const sessionCookie =
    (await cookies()).get('session-id')?.value || 'anonymous'

  // Schedule work after the response is sent
  after(() =&gt; {
    logUserAction({ sessionCookie })
  })

  return &lt;p&gt;Your session: {sessionCookie}&lt;/p&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={18-19,22-24} title="app/page.jsx"'><code>import { Suspense } from 'react'
import { after } from 'next/server'
import { cookies } from 'next/headers'
import { logUserAction } from '@/app/utils'

export default function Page() {
  return (
    &lt;&gt;
      &lt;h1&gt;Part of the static shell&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;DynamicContent /&gt;
      &lt;/Suspense&gt;
    &lt;/&gt;
  )
}

async function DynamicContent() {
  const sessionCookie =
    (await cookies()).get('session-id')?.value || 'anonymous'

  // Schedule work after the response is sent
  after(() =&gt; {
    logUserAction({ sessionCookie })
  })

  return &lt;p&gt;Your session: {sessionCookie}&lt;/p&gt;
}</code></pre>
<p>In this example, <code>&lt;h1&gt;</code> and the <code>&lt;Suspense&gt;</code> fallback are included in the static shell. <code>DynamicContent</code> reads the cookie during rendering and passes it into <code>after</code> via closure. Since <code>cookies()</code> is called <em>outside</em> the <code>after</code> callback (during the component's render), this works correctly.</p>
<h2 id="platform-support">Platform Support</h2>
<table>
<thead>
<tr>
<th>Deployment Option</th>
<th>Supported</th>
</tr>
</thead>
<tbody><tr>
<td><a href="#/docs/app/getting-started/deploying#nodejs-server">Node.js server</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#docker">Docker container</a></td>
<td>Yes</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#static-export">Static export</a></td>
<td>No</td>
</tr>
<tr>
<td><a href="#/docs/app/getting-started/deploying#adapters">Adapters</a></td>
<td>Platform-specific</td>
</tr>
</tbody></table>
<p>Learn how to <a href="#/docs/app/guides/self-hosting#after">configure <code>after</code></a> when self-hosting Next.js.</p>
<p><strong>Reference: supporting <code>after</code> for serverless platforms</strong></p>
<p>Using <code>after</code> in a serverless context requires waiting for asynchronous tasks to finish after the response has been sent. In Next.js and Vercel, this is achieved using a primitive called <code>waitUntil(promise)</code>, which extends the lifetime of a serverless invocation until all promises passed to <a href="https://vercel.com/docs/functions/functions-api-reference#waituntil"><code>waitUntil</code></a> have settled.</p>
<p>If you want your users to be able to run <code>after</code>, you will have to provide your implementation of <code>waitUntil</code> that behaves in an analogous way.</p>
<p>When <code>after</code> is called, Next.js will access <code>waitUntil</code> like this:</p>
<pre data-lang="jsx"><code>const RequestContext = globalThis[Symbol.for('@next/request-context')]
const contextValue = RequestContext?.get()
const waitUntil = contextValue?.waitUntil</code></pre>
<p>Which means that <code>globalThis[Symbol.for('@next/request-context')]</code> is expected to contain an object like this:</p>
<pre data-lang="tsx"><code>type NextRequestContext = {
  get(): NextRequestContextValue | undefined
}

type NextRequestContextValue = {
  waitUntil?: (promise: Promise&lt;any&gt;) =&gt; void
}</code></pre>
<p>Here is an example of the implementation.</p>
<pre data-lang="tsx"><code>import { AsyncLocalStorage } from 'node:async_hooks'

const RequestContextStorage = new AsyncLocalStorage&lt;NextRequestContextValue&gt;()

// Define and inject the accessor that next.js will use
const RequestContext: NextRequestContext = {
  get() {
    return RequestContextStorage.getStore()
  },
}
globalThis[Symbol.for('@next/request-context')] = RequestContext

const handler = (req, res) =&gt; {
  const contextValue = { waitUntil: YOUR_WAITUNTIL }
  // Provide the value
  return RequestContextStorage.run(contextValue, () =&gt; nextJsHandler(req, res))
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
<td><code>v15.1.0</code></td>
<td><code>after</code> became stable.</td>
</tr>
<tr>
<td><code>v15.0.0-rc</code></td>
<td><code>unstable_after</code> introduced.</td>
</tr>
</tbody></table>
`
})

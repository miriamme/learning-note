registerDocument("/docs/app/api-reference/functions/unauthorized", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>unauthorized</code> 함수는 <code>unauthorized</code> UI를 렌더링하는 오류를 발생시킵니다. 요청이 서명되지 않은 경우 인증 오류를 처리하는 데 유용합니다. <code>unauthorized.js</code> 파일을 사용하여 UI를 사용자 정의 할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/unauthorized">↗ unauthorized.js file</a></p>
<p><code>unauthorized()</code>을 Invoking은 <code>NEXT_HTTP_ERROR_FALLBACK;401</code> 오류를 발생시키고, 그 경로 세그먼트의 렌더링을 종료합니다. Next.js는 <code>&lt;meta name="robots" content="noindex" /&gt;</code> 태그를 주사하여 페이지가 색인되지 않습니다. 던지고 작동하기 때문에 렌더링 경로에 호출하십시오. 컴포넌트 또는 기능은 컴포넌트가 기다리고 있습니다. 는 약속이 무해한 약속에 남아있는 전화는 아무것도 잡을 수 없습니다, 그리고 권한이 없는 UI 렌더링.</p>
<p>무단 사용하려면 다음의 실험적 <a href="#/docs/app/api-reference/config/next-config-js/authInterrupts">authInterrupts</a> 구성 옵션을 활성화하십시오.config.js 파일:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    authInterrupts: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    authInterrupts: true,
  },
}</code></pre>
<p><code>unauthorized</code>은 Server 컴포넌트, <a href="#/docs/app/getting-started/mutating-data">Server Functions</a> 및 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>에서 호출 할 수 있습니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ 서버 컴포넌트</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export default async function DashboardPage() {
  const session = await verifySession()

  if (!session) {
    unauthorized()
  }

  // Render the dashboard for authenticated users
  return (
    &lt;main&gt;
      &lt;h1&gt;Welcome to the Dashboard&lt;/h1&gt;
      &lt;p&gt;Hi, {session.user.name}.&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export default async function DashboardPage() {
  const session = await verifySession()

  if (!session) {
    unauthorized()
  }

  // Render the dashboard for authenticated users
  return (
    &lt;main&gt;
      &lt;h1&gt;Welcome to the Dashboard&lt;/h1&gt;
      &lt;p&gt;Hi, {session.user.name}.&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li><code>unauthorized</code> 함수는 루트 레이아웃에 호출할 수 없습니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></li>
<li><code>return unauthorized()</code>을 작성할 필요가 없습니다. (it TypeScript <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#never">never</a> return type)을 던져서 실행 중지합니다. <code>try/catch</code> 호출의 주위에는 중단 및 권한이 없는 UI 렌더링을 억제합니다. <a href="#/docs/app/api-reference/functions/unstable_rethrow">unstable_rethrow</a>를 사용하여 하자.</li>
<li><code>unauthorized()</code>은 무 <code>await</code>ed 약속에 남아있는 것은 아무것도 잡을 수없는 곳을 던져, 그래서 권한이 없는 UI 렌더링. 서버 로그 <code>⨯ unhandledRejection: NEXT_HTTP_ERROR_FALLBACK;401</code> 개발. 항상 <code>await</code>는 호출 할 수 있는 기능.</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="calling-unauthorized-after-streaming-has-started">스트리밍 후 <code>unauthorized()</code> 호출</h3>
<p>세션이 확인된 동안 페이지의 쉘 및 로딩 UI를 유지하려면 데이터에 auth 체크를 넣어 데이터에로드하고 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>에 감싸는 컴포넌트에서 렌더링합니다. 체크는 경계 안쪽에 실행되므로 세션이 해결되는 동안 쉘 스트림을 쉘에 넣으십시오. <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">↗ Data Access Layer</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={8} title="app/account/page.tsx"'><code>import { Suspense } from 'react'
import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

async function getAccount() {
  const session = await verifySession()
  if (!session) {
    unauthorized()
  }
  return db.accounts.findByUserId(session.userId)
}

async function AccountDetails() {
  const account = await getAccount()
  return &lt;p&gt;Signed in as {account.email}&lt;/p&gt;
}

export default function AccountPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;Account&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;AccountDetails /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={8} title="app/account/page.js"'><code>import { Suspense } from 'react'
import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

async function getAccount() {
  const session = await verifySession()
  if (!session) {
    unauthorized()
  }
  return db.accounts.findByUserId(session.userId)
}

async function AccountDetails() {
  const account = await getAccount()
  return &lt;p&gt;Signed in as {account.email}&lt;/p&gt;
}

export default function AccountPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;Account&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;AccountDetails /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>요청이 서명되지 않을 때 <code>getAccount</code>는 <a href="#/docs/app/api-reference/file-conventions/unauthorized">unauthorized</a>()를 호출합니다. 렌더링 중에이 발생하기 때문에, 페이지 쉘이 이미 전송되었더라도, 스트림 된 콘텐츠의 장소에 렌더링하는 가장 가까운 <code>unauthorized</code> 경계에 대한 예외가 발생했습니다.</p>
<p><code>unauthorized.tsx</code>을 경로를 따라 UI를 정의합니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/account/unauthorized.tsx"'><code>import Link from 'next/link'

export default function Unauthorized() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;
        Please &lt;Link href="/login"&gt;sign in&lt;/Link&gt; to view your account.
      &lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/account/unauthorized.js"'><code>import Link from 'next/link'

export default function Unauthorized() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;
        Please &lt;Link href="/login"&gt;sign in&lt;/Link&gt; to view your account.
      &lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>응답은 <code>unauthorized()</code> 실행 전에 <code>&lt;Suspense&gt;</code> 경계에서 스트리밍 시작되므로 <code>200</code> 상태를 유지합니다. Next.js는 <code>noindex</code> 태그를 추가합니다.</p>
<p><code>unauthorized()</code>은 응답 시작 전에 실행될 때 <code>401</code>를 반환합니다. 우선순위 코드 참조. <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">↗ Status codes</a></p>
<h3 id="displaying-login-ui-to-unauthenticated-users">로그인 UI를 unauthenticated user로 표시</h3>
<p><code>unauthorized</code> 함수를 사용하여 <code>unauthorized.js</code> 파일을 로그인 UI로 표시할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export default async function DashboardPage() {
  const session = await verifySession()

  if (!session) {
    unauthorized()
  }

  return &lt;div&gt;Dashboard&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/unauthorized.tsx"'><code>import Login from '@/app/components/Login'

export default function UnauthorizedPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;Please log in to access this page.&lt;/p&gt;
      &lt;Login /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export default async function DashboardPage() {
  const session = await verifySession()

  if (!session) {
    unauthorized()
  }

  return &lt;div&gt;Dashboard&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/unauthorized.js"'><code>import Login from '@/app/components/Login'

export default function UnauthorizedPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;Please log in to access this page.&lt;/p&gt;
      &lt;Login /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h3 id="mutations-with-server-actions">Server Actions와 Mutations</h3>
<p>Server Action에서 <code>unauthorized</code>을 호출하여 정통한 사용자만 특정 mutations를 수행할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions/update-profile.ts"'><code>'use server'

import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'
import db from '@/app/lib/db'

export async function updateProfile(data: FormData) {
  const session = await verifySession()

  // If unauthenticated, render the nearest unauthorized boundary
  if (!session) {
    unauthorized()
  }

  // Proceed with mutation
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions/update-profile.js"'><code>'use server'

import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'
import db from '@/app/lib/db'

export async function updateProfile(data) {
  const session = await verifySession()

  // If unauthenticated, render the nearest unauthorized boundary
  if (!session) {
    unauthorized()
  }

  // Proceed with mutation
  // ...
}</code></pre>
<h3 id="fetching-data-with-route-handlers">Route Handlers와 Fetching 데이터</h3>
<p>Route Handlers에서 <code>unauthorized</code>을 사용하여 인증된 사용자만 엔드포인트에 액세스할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/api/profile/route.ts"'><code>import { NextRequest, NextResponse } from 'next/server'
import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export async function GET(req: NextRequest): Promise&lt;NextResponse&gt; {
  // Verify the user's session
  const session = await verifySession()

  // If no session exists, return an empty 401 response
  if (!session) {
    unauthorized()
  }

  // Fetch data
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/api/profile/route.js"'><code>import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export async function GET() {
  const session = await verifySession()

  // If the user is not authenticated, return an empty 401 response
  if (!session) {
    unauthorized()
  }

  // Fetch data
  // ...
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
<td><code>unauthorized</code> 소개.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/unauthorized">unauthorized.js</a>: unauthorized.js 특수 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/not-found">notFound</a>: notFound 함수의 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/forbidden">forbidden</a>: forbidden 함수를 위한 API 참고.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/authInterrupts">authInterrupts</a>: 실험적인 \`authInterrupts\` 설정 옵션을 사용하여 \`forbidden\`와 \`unauthorized\`를 사용할 수 있습니다.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>unauthorized</code> function throws an error that renders the unauthorized UI. It's useful for handling authentication errors when a request is not signed in. You can customize the UI using the <a href="#/docs/app/api-reference/file-conventions/unauthorized"><code>unauthorized.js</code> file</a>.</p>
<p>Invoking <code>unauthorized()</code> throws a <code>NEXT_HTTP_ERROR_FALLBACK;401</code> error and terminates rendering of the route segment where it was thrown. Next.js also injects a <code>&lt;meta name="robots" content="noindex" /&gt;</code> tag so the page is not indexed. Because it works by throwing, call it in the render path: a component, or a function a component <code>await</code>s. A call left in an un-awaited promise throws where nothing catches it, and no unauthorized UI renders.</p>
<p>To start using <code>unauthorized</code>, enable the experimental <a href="#/docs/app/api-reference/config/next-config-js/authInterrupts"><code>authInterrupts</code></a> configuration option in your <code>next.config.js</code> file:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="next.config.ts"'><code>import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    authInterrupts: true,
  },
}

export default nextConfig</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  experimental: {
    authInterrupts: true,
  },
}</code></pre>
<p><code>unauthorized</code> can be invoked in <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a>, <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>, and <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export default async function DashboardPage() {
  const session = await verifySession()

  if (!session) {
    unauthorized()
  }

  // Render the dashboard for authenticated users
  return (
    &lt;main&gt;
      &lt;h1&gt;Welcome to the Dashboard&lt;/h1&gt;
      &lt;p&gt;Hi, {session.user.name}.&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export default async function DashboardPage() {
  const session = await verifySession()

  if (!session) {
    unauthorized()
  }

  // Render the dashboard for authenticated users
  return (
    &lt;main&gt;
      &lt;h1&gt;Welcome to the Dashboard&lt;/h1&gt;
      &lt;p&gt;Hi, {session.user.name}.&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li>The <code>unauthorized</code> function cannot be called in the <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a>.</li>
<li>You do not need to write <code>return unauthorized()</code>. It throws (its TypeScript <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#never"><code>never</code></a> return type), so execution stops. A <code>try/catch</code> around the call suppresses the interrupt and no unauthorized UI renders. Use <a href="#/docs/app/api-reference/functions/unstable_rethrow"><code>unstable_rethrow</code></a> to let it through.</li>
<li>An <code>unauthorized()</code> left in an un-awaited promise throws where nothing catches it, so no unauthorized UI renders. In development the server logs <code>⨯ unhandledRejection: NEXT_HTTP_ERROR_FALLBACK;401</code>. Always <code>await</code> the function that may call it.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="calling-unauthorized-after-streaming-has-started">Calling <code>unauthorized()</code> after streaming has started</h3>
<p>To keep the page's shell and loading UI visible while the session is verified, put the auth check in the <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">Data Access Layer</a> function that loads the data, and render it in a component wrapped in <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a>. The check runs inside the boundary, so the shell streams while the session resolves:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={8} title="app/account/page.tsx"'><code>import { Suspense } from 'react'
import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

async function getAccount() {
  const session = await verifySession()
  if (!session) {
    unauthorized()
  }
  return db.accounts.findByUserId(session.userId)
}

async function AccountDetails() {
  const account = await getAccount()
  return &lt;p&gt;Signed in as {account.email}&lt;/p&gt;
}

export default function AccountPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;Account&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;AccountDetails /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={8} title="app/account/page.js"'><code>import { Suspense } from 'react'
import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

async function getAccount() {
  const session = await verifySession()
  if (!session) {
    unauthorized()
  }
  return db.accounts.findByUserId(session.userId)
}

async function AccountDetails() {
  const account = await getAccount()
  return &lt;p&gt;Signed in as {account.email}&lt;/p&gt;
}

export default function AccountPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;Account&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;AccountDetails /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>When the request isn't signed in, <code>getAccount</code> calls <code>unauthorized()</code>, which throws. Because this happens during rendering, the exception propagates to the nearest <a href="#/docs/app/api-reference/file-conventions/unauthorized"><code>unauthorized</code></a> boundary, which renders in place of the streamed-in content, even though the page shell has already been sent.</p>
<p>Add an <code>unauthorized.tsx</code> alongside the route to define that UI:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/account/unauthorized.tsx"'><code>import Link from 'next/link'

export default function Unauthorized() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;
        Please &lt;Link href="/login"&gt;sign in&lt;/Link&gt; to view your account.
      &lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/account/unauthorized.js"'><code>import Link from 'next/link'

export default function Unauthorized() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;
        Please &lt;Link href="/login"&gt;sign in&lt;/Link&gt; to view your account.
      &lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>The response starts streaming from the <code>&lt;Suspense&gt;</code> boundary before <code>unauthorized()</code> runs, so it keeps its <code>200</code> status. Next.js adds a <code>noindex</code> tag.</p>
<p><code>unauthorized()</code> returns a <code>401</code> when it runs before the response starts, including during prerendering. See <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">Status codes</a>.</p>
<h3 id="displaying-login-ui-to-unauthenticated-users">Displaying login UI to unauthenticated users</h3>
<p>You can use <code>unauthorized</code> function to display the <code>unauthorized.js</code> file with a login UI.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/dashboard/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export default async function DashboardPage() {
  const session = await verifySession()

  if (!session) {
    unauthorized()
  }

  return &lt;div&gt;Dashboard&lt;/div&gt;
}</code></pre>
<pre data-lang='tsx title="app/unauthorized.tsx"'><code>import Login from '@/app/components/Login'

export default function UnauthorizedPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;Please log in to access this page.&lt;/p&gt;
      &lt;Login /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/dashboard/page.js"'><code>import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export default async function DashboardPage() {
  const session = await verifySession()

  if (!session) {
    unauthorized()
  }

  return &lt;div&gt;Dashboard&lt;/div&gt;
}</code></pre>
<pre data-lang='jsx title="app/unauthorized.js"'><code>import Login from '@/app/components/Login'

export default function UnauthorizedPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;Please log in to access this page.&lt;/p&gt;
      &lt;Login /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h3 id="mutations-with-server-actions">Mutations with Server Actions</h3>
<p>You can invoke <code>unauthorized</code> in Server Actions to ensure only authenticated users can perform specific mutations.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions/update-profile.ts"'><code>'use server'

import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'
import db from '@/app/lib/db'

export async function updateProfile(data: FormData) {
  const session = await verifySession()

  // If unauthenticated, render the nearest unauthorized boundary
  if (!session) {
    unauthorized()
  }

  // Proceed with mutation
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions/update-profile.js"'><code>'use server'

import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'
import db from '@/app/lib/db'

export async function updateProfile(data) {
  const session = await verifySession()

  // If unauthenticated, render the nearest unauthorized boundary
  if (!session) {
    unauthorized()
  }

  // Proceed with mutation
  // ...
}</code></pre>
<h3 id="fetching-data-with-route-handlers">Fetching data with Route Handlers</h3>
<p>You can use <code>unauthorized</code> in Route Handlers to ensure only authenticated users can access the endpoint.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/api/profile/route.ts"'><code>import { NextRequest, NextResponse } from 'next/server'
import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export async function GET(req: NextRequest): Promise&lt;NextResponse&gt; {
  // Verify the user's session
  const session = await verifySession()

  // If no session exists, return an empty 401 response
  if (!session) {
    unauthorized()
  }

  // Fetch data
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/api/profile/route.js"'><code>import { verifySession } from '@/app/lib/dal'
import { unauthorized } from 'next/navigation'

export async function GET() {
  const session = await verifySession()

  // If the user is not authenticated, return an empty 401 response
  if (!session) {
    unauthorized()
  }

  // Fetch data
  // ...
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
<td><code>unauthorized</code> introduced.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/unauthorized">unauthorized.js</a>: API reference for the unauthorized.js special file.</li>
<li><a href="#/docs/app/api-reference/functions/not-found">notFound</a>: API Reference for the notFound function.</li>
<li><a href="#/docs/app/api-reference/functions/forbidden">forbidden</a>: API Reference for the forbidden function.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/authInterrupts">authInterrupts</a>: Learn how to enable the experimental \`authInterrupts\` configuration option to use \`forbidden\` and \`unauthorized\`.</li>
</ul>
`
})

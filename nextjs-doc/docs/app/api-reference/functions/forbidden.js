registerDocument("/docs/app/api-reference/functions/forbidden", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><code>forbidden</code> 함수는 <code>forbidden</code> UI를 렌더링하는 오류를 발생시킵니다. 애플리케이션에서 권한 오류를 처리하는 데 유용합니다. <code>forbidden.js</code> 파일을 사용하여 UI를 사용자 정의 할 수 있습니다. <a href="#/docs/app/api-reference/file-conventions/forbidden">↗ forbidden.js file</a></p>
<p><code>forbidden()</code>을 Invoking은 <code>NEXT_HTTP_ERROR_FALLBACK;403</code> 오류를 발생시키고, 그 경로 세그먼트의 렌더링을 종료합니다. Next.js는 <code>&lt;meta name="robots" content="noindex" /&gt;</code> 태그를 주사하여 페이지가 색인되지 않습니다. 던지고 작동하기 때문에 렌더링 경로에 호출하십시오. 컴포넌트 또는 기능은 컴포넌트가 기다리고 있습니다. 은밀한 약속에 남아있는 전화는 아무것도 잡을 수 없는, 그리고 금지 UI 렌더링을 던집니다.</p>
<p><code>forbidden</code>을 사용하기 위해 다음의 실험적인 <a href="#/docs/app/api-reference/config/next-config-js/authInterrupts">authInterrupts</a> 구성 옵션을 사용할 수 있습니다.config.js 파일:</p>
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
<p><code>forbidden</code>은 Server 컴포넌트, <a href="#/docs/app/getting-started/mutating-data">Server Functions</a> 및 <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>에서 호출 할 수 있습니다. <a href="#/docs/app/getting-started/server-and-client-components">↗ 서버 컴포넌트</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/admin/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

export default async function AdminPage() {
  const session = await verifySession()

  // Check if the user has the 'admin' role
  if (session.role !== 'admin') {
    forbidden()
  }

  // Render the admin page for authorized users
  return &lt;&gt;&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/admin/page.js"'><code>import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

export default async function AdminPage() {
  const session = await verifySession()

  // Check if the user has the 'admin' role
  if (session.role !== 'admin') {
    forbidden()
  }

  // Render the admin page for authorized users
  return &lt;&gt;&lt;/&gt;
}</code></pre>
<h2 id="good-to-know">좋은 알고</h2>
<ul>
<li><code>forbidden</code> 함수는 루트 레이아웃에 호출할 수 없습니다. <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">↗ root layout</a></li>
<li><code>return forbidden()</code>을 작성할 필요가 없습니다. (it TypeScript <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#never">never</a> return type)을 던져서 실행 중지합니다. <code>try/catch</code> 호출의 주위에는 중단과 금지 UI 렌더링을 억제합니다. <a href="#/docs/app/api-reference/functions/unstable_rethrow">unstable_rethrow</a>를 사용하여 하자.</li>
<li><code>forbidden()</code>은 무 <code>await</code>ed 약속에 남아있는 것은 아무것도 잡을 수없는, 그래서 금지 UI 렌더링. 개발에서 서버 로그 <code>⨯ unhandledRejection: NEXT_HTTP_ERROR_FALLBACK;403</code>. 항상 <code>await</code>는 호출 할 수 있는 기능.</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="calling-forbidden-after-streaming-has-started">스트리밍 후 <code>forbidden()</code> 호출</h3>
<p>세션이 체크되어 있는 동안 페이지의 쉘 및 로딩 UI를 유지하려면 데이터 액세스 레이어 기능에서 역할 체크를 넣고 <a href="https://react.dev/reference/react/Suspense">&lt;Suspense&gt;</a>에 감싸는 컴포넌트에서 렌더링합니다. 체크는 경계 안쪽에 실행되므로 세션이 해결되는 동안 쉘 스트림을 쉘에 넣으십시오. <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">↗ Data Access Layer</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={8} title="app/projects/page.tsx"'><code>import { Suspense } from 'react'
import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

async function getProjects() {
  const session = await verifySession()
  if (session?.role !== 'admin') {
    forbidden()
  }
  return db.projects.findMany()
}

async function Projects() {
  const projects = await getProjects()
  return (
    &lt;ul&gt;
      {projects.map((project) =&gt; (
        &lt;li key={project.id}&gt;{project.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default function ProjectsPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;Projects&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;Projects /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={8} title="app/projects/page.js"'><code>import { Suspense } from 'react'
import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

async function getProjects() {
  const session = await verifySession()
  if (session?.role !== 'admin') {
    forbidden()
  }
  return db.projects.findMany()
}

async function Projects() {
  const projects = await getProjects()
  return (
    &lt;ul&gt;
      {projects.map((project) =&gt; (
        &lt;li key={project.id}&gt;{project.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default function ProjectsPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;Projects&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;Projects /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>세션이 액세스가 부족할 때 <code>getProjects</code>는 <a href="#/docs/app/api-reference/file-conventions/forbidden">forbidden</a>()를 호출합니다. 렌더링 중에이 발생하기 때문에, 페이지 쉘이 이미 전송되었더라도, 스트림 된 콘텐츠의 장소에 렌더링하는 가장 가까운 <code>forbidden</code> 경계에 대한 예외가 발생했습니다.</p>
<p><code>forbidden.tsx</code>을 추가하여 UI를 정의하는 경로에:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/projects/forbidden.tsx"'><code>export default function Forbidden() {
  return (
    &lt;main&gt;
      &lt;h1&gt;403 - Forbidden&lt;/h1&gt;
      &lt;p&gt;You don't have access to this page.&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/projects/forbidden.js"'><code>export default function Forbidden() {
  return (
    &lt;main&gt;
      &lt;h1&gt;403 - Forbidden&lt;/h1&gt;
      &lt;p&gt;You don't have access to this page.&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>응답은 <code>forbidden()</code> 실행 전에 <code>&lt;Suspense&gt;</code> 경계에서 스트리밍 시작되므로 <code>200</code> 상태를 유지합니다. Next.js는 <code>noindex</code> 태그를 추가합니다.</p>
<p><code>forbidden()</code>은 응답 시작 전에 실행될 때 <code>403</code>를 반환합니다. 우선순위 코드 참조. <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">↗ Status codes</a></p>
<h3 id="role-based-route-protection">역할 기반 경로 보호</h3>
<p><code>forbidden</code>을 사용하여 사용자 역할에 따라 특정 경로에 대한 액세스를 제한 할 수 있습니다. 이것은 인증 된 사용자를 보장하지만 필요한 권한이 루트에 액세스 할 수 없습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/admin/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

export default async function AdminPage() {
  const session = await verifySession()

  // Check if the user has the 'admin' role
  if (session.role !== 'admin') {
    forbidden()
  }

  // Render the admin page for authorized users
  return (
    &lt;main&gt;
      &lt;h1&gt;Admin Dashboard&lt;/h1&gt;
      &lt;p&gt;Welcome, {session.user.name}!&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/admin/page.js"'><code>import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

export default async function AdminPage() {
  const session = await verifySession()

  // Check if the user has the 'admin' role
  if (session.role !== 'admin') {
    forbidden()
  }

  // Render the admin page for authorized users
  return (
    &lt;main&gt;
      &lt;h1&gt;Admin Dashboard&lt;/h1&gt;
      &lt;p&gt;Welcome, {session.user.name}!&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h3 id="mutations-with-server-actions">Server Actions와 Mutations</h3>
<p>Server Actions의 mutations를 구현할 때 <code>forbidden</code>을 사용하여 민감한 데이터를 업데이트할 수 있는 특정 역할만 허용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions/update-role.ts"'><code>'use server'

import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'
import db from '@/app/lib/db'

export async function updateRole(formData: FormData) {
  const session = await verifySession()

  // Ensure only admins can update roles
  if (session.role !== 'admin') {
    forbidden()
  }

  // Perform the role update for authorized users
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions/update-role.js"'><code>'use server'

import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'
import db from '@/app/lib/db'

export async function updateRole(formData) {
  const session = await verifySession()

  // Ensure only admins can update roles
  if (session.role !== 'admin') {
    forbidden()
  }

  // Perform the role update for authorized users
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
<td><code>forbidden</code> 소개.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/forbidden">forbidden.js</a>: forbidden.js 특수 파일에 대한 API 참조.</li>
<li><a href="#/docs/app/api-reference/functions/not-found">notFound</a>: notFound 함수의 API 참조.</li>
<li>인증: API 권한 없는 함수에 대한 참조. <a href="#/docs/app/api-reference/functions/unauthorized">↗ unauthorized</a></li>
<li><a href="#/docs/app/api-reference/config/next-config-js/authInterrupts">authInterrupts</a>: 실험적인 \`authInterrupts\` 설정 옵션을 사용하여 \`forbidden\`와 \`unauthorized\`를 사용할 수 있습니다.</li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <code>forbidden</code> function throws an error that renders the forbidden UI. It's useful for handling authorization errors in your application. You can customize the UI using the <a href="#/docs/app/api-reference/file-conventions/forbidden"><code>forbidden.js</code> file</a>.</p>
<p>Invoking <code>forbidden()</code> throws a <code>NEXT_HTTP_ERROR_FALLBACK;403</code> error and terminates rendering of the route segment where it was thrown. Next.js also injects a <code>&lt;meta name="robots" content="noindex" /&gt;</code> tag so the page is not indexed. Because it works by throwing, call it in the render path: a component, or a function a component <code>await</code>s. A call left in an un-awaited promise throws where nothing catches it, and no forbidden UI renders.</p>
<p>To start using <code>forbidden</code>, enable the experimental <a href="#/docs/app/api-reference/config/next-config-js/authInterrupts"><code>authInterrupts</code></a> configuration option in your <code>next.config.js</code> file:</p>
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
<p><code>forbidden</code> can be invoked in <a href="#/docs/app/getting-started/server-and-client-components">Server Components</a>, <a href="#/docs/app/getting-started/mutating-data">Server Functions</a>, and <a href="#/docs/app/api-reference/file-conventions/route">Route Handlers</a>.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/admin/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

export default async function AdminPage() {
  const session = await verifySession()

  // Check if the user has the 'admin' role
  if (session.role !== 'admin') {
    forbidden()
  }

  // Render the admin page for authorized users
  return &lt;&gt;&lt;/&gt;
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/admin/page.js"'><code>import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

export default async function AdminPage() {
  const session = await verifySession()

  // Check if the user has the 'admin' role
  if (session.role !== 'admin') {
    forbidden()
  }

  // Render the admin page for authorized users
  return &lt;&gt;&lt;/&gt;
}</code></pre>
<h2 id="good-to-know">Good to know</h2>
<ul>
<li>The <code>forbidden</code> function cannot be called in the <a href="#/docs/app/api-reference/file-conventions/layout#root-layout">root layout</a>.</li>
<li>You do not need to write <code>return forbidden()</code>. It throws (its TypeScript <a href="https://www.typescriptlang.org/docs/handbook/2/functions.html#never"><code>never</code></a> return type), so execution stops. A <code>try/catch</code> around the call suppresses the interrupt and no forbidden UI renders. Use <a href="#/docs/app/api-reference/functions/unstable_rethrow"><code>unstable_rethrow</code></a> to let it through.</li>
<li>A <code>forbidden()</code> left in an un-awaited promise throws where nothing catches it, so no forbidden UI renders. In development the server logs <code>⨯ unhandledRejection: NEXT_HTTP_ERROR_FALLBACK;403</code>. Always <code>await</code> the function that may call it.</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="calling-forbidden-after-streaming-has-started">Calling <code>forbidden()</code> after streaming has started</h3>
<p>To keep the page's shell and loading UI visible while the session is checked, put the role check in the <a href="#/docs/app/guides/authentication#creating-a-data-access-layer-dal">Data Access Layer</a> function that loads the data, and render it in a component wrapped in <a href="https://react.dev/reference/react/Suspense"><code>&lt;Suspense&gt;</code></a>. The check runs inside the boundary, so the shell streams while the session resolves:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx highlight={8} title="app/projects/page.tsx"'><code>import { Suspense } from 'react'
import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

async function getProjects() {
  const session = await verifySession()
  if (session?.role !== 'admin') {
    forbidden()
  }
  return db.projects.findMany()
}

async function Projects() {
  const projects = await getProjects()
  return (
    &lt;ul&gt;
      {projects.map((project) =&gt; (
        &lt;li key={project.id}&gt;{project.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default function ProjectsPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;Projects&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;Projects /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx highlight={8} title="app/projects/page.js"'><code>import { Suspense } from 'react'
import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

async function getProjects() {
  const session = await verifySession()
  if (session?.role !== 'admin') {
    forbidden()
  }
  return db.projects.findMany()
}

async function Projects() {
  const projects = await getProjects()
  return (
    &lt;ul&gt;
      {projects.map((project) =&gt; (
        &lt;li key={project.id}&gt;{project.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  )
}

export default function ProjectsPage() {
  return (
    &lt;main&gt;
      &lt;h1&gt;Projects&lt;/h1&gt;
      &lt;Suspense fallback={&lt;p&gt;Loading...&lt;/p&gt;}&gt;
        &lt;Projects /&gt;
      &lt;/Suspense&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>When the session lacks access, <code>getProjects</code> calls <code>forbidden()</code>, which throws. Because this happens during rendering, the exception propagates to the nearest <a href="#/docs/app/api-reference/file-conventions/forbidden"><code>forbidden</code></a> boundary, which renders in place of the streamed-in content, even though the page shell has already been sent.</p>
<p>Add a <code>forbidden.tsx</code> alongside the route to define that UI:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/projects/forbidden.tsx"'><code>export default function Forbidden() {
  return (
    &lt;main&gt;
      &lt;h1&gt;403 - Forbidden&lt;/h1&gt;
      &lt;p&gt;You don't have access to this page.&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/projects/forbidden.js"'><code>export default function Forbidden() {
  return (
    &lt;main&gt;
      &lt;h1&gt;403 - Forbidden&lt;/h1&gt;
      &lt;p&gt;You don't have access to this page.&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>The response starts streaming from the <code>&lt;Suspense&gt;</code> boundary before <code>forbidden()</code> runs, so it keeps its <code>200</code> status. Next.js adds a <code>noindex</code> tag.</p>
<p><code>forbidden()</code> returns a <code>403</code> when it runs before the response starts, including during prerendering. See <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">Status codes</a>.</p>
<h3 id="role-based-route-protection">Role-based route protection</h3>
<p>You can use <code>forbidden</code> to restrict access to certain routes based on user roles. This ensures that users who are authenticated but lack the required permissions cannot access the route.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/admin/page.tsx"'><code>import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

export default async function AdminPage() {
  const session = await verifySession()

  // Check if the user has the 'admin' role
  if (session.role !== 'admin') {
    forbidden()
  }

  // Render the admin page for authorized users
  return (
    &lt;main&gt;
      &lt;h1&gt;Admin Dashboard&lt;/h1&gt;
      &lt;p&gt;Welcome, {session.user.name}!&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/admin/page.js"'><code>import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'

export default async function AdminPage() {
  const session = await verifySession()

  // Check if the user has the 'admin' role
  if (session.role !== 'admin') {
    forbidden()
  }

  // Render the admin page for authorized users
  return (
    &lt;main&gt;
      &lt;h1&gt;Admin Dashboard&lt;/h1&gt;
      &lt;p&gt;Welcome, {session.user.name}!&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h3 id="mutations-with-server-actions">Mutations with Server Actions</h3>
<p>When implementing mutations in Server Actions, you can use <code>forbidden</code> to only allow users with a specific role to update sensitive data.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions/update-role.ts"'><code>'use server'

import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'
import db from '@/app/lib/db'

export async function updateRole(formData: FormData) {
  const session = await verifySession()

  // Ensure only admins can update roles
  if (session.role !== 'admin') {
    forbidden()
  }

  // Perform the role update for authorized users
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions/update-role.js"'><code>'use server'

import { verifySession } from '@/app/lib/dal'
import { forbidden } from 'next/navigation'
import db from '@/app/lib/db'

export async function updateRole(formData) {
  const session = await verifySession()

  // Ensure only admins can update roles
  if (session.role !== 'admin') {
    forbidden()
  }

  // Perform the role update for authorized users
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
<td><code>forbidden</code> introduced.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/file-conventions/forbidden">forbidden.js</a>: API reference for the forbidden.js special file.</li>
<li><a href="#/docs/app/api-reference/functions/not-found">notFound</a>: API Reference for the notFound function.</li>
<li><a href="#/docs/app/api-reference/functions/unauthorized">unauthorized</a>: API Reference for the unauthorized function.</li>
<li><a href="#/docs/app/api-reference/config/next-config-js/authInterrupts">authInterrupts</a>: Learn how to enable the experimental \`authInterrupts\` configuration option to use \`forbidden\` and \`unauthorized\`.</li>
</ul>
`
})

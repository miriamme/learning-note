registerDocument("/docs/app/api-reference/file-conventions/unauthorized", {
  ko: `<blockquote>
<p>이 기능은 현재 실험 및 변경할 수 있으며, 생산에 권장되지 않습니다. <a href="https://github.com/vercel/next.js/issues">GitHub</a>에서 피드백을 공유하고 공유하십시오.</p>
</blockquote>
<p><a href="#/docs/app/api-reference/functions/unauthorized">unauthorized</a> 파일이 <code>unauthorized</code> 함수가 호출될 때 UI를 렌더링합니다.</p>
<p>스트리밍 시작 전에, Next.js는 <code>401</code> 상태 코드를 반환합니다. 스트리밍 시작 후, 상태 코드는 <code>200</code> 남아 있으며, 승인 된 UI는 응답에 렌더링합니다. Next.js는 두 경우 <code>&lt;meta name="robots" content="noindex" /&gt;</code> 태그를 주사합니다. 세부 사항에 대한 상태 코드를 참조하십시오. <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">↗ Status codes</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/unauthorized.tsx"'><code>import Login from '@/app/components/Login'

export default function Unauthorized() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;Please log in to access this page.&lt;/p&gt;
      &lt;Login /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/unauthorized.js"'><code>import Login from '@/app/components/Login'

export default function Unauthorized() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;Please log in to access this page.&lt;/p&gt;
      &lt;Login /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h2 id="reference">레퍼런스</h2>
<h3 id="props">속성</h3>
<p><code>unauthorized.js</code> 컴포넌트는 어떤 props를 허용하지 않습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>Next.js는 각 <code>unauthorized.js</code> 파일을 배포합니다. 모든 경로는 세그먼트 아래에, 심지어 권한이 없을 때, 클라이언트 컴포넌트를로드하여 그 페이지에 가져올 수 있습니다. Prefer Server 컴포넌트 및 <a href="#/docs/app/api-reference/components/link">&lt;Link&gt;</a>는 대화형 UI를 통해 존재합니다.</p>
</blockquote>
<h2 id="examples">예제</h2>
<h3 id="displaying-login-ui-to-unauthenticated-users">로그인 UI를 unauthenticated user로 표시</h3>
<p><a href="#/docs/app/api-reference/functions/unauthorized">unauthorized</a> 함수를 사용하여 <code>unauthorized.js</code> 파일을 로그인 UI로 렌더링할 수 있습니다.</p>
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
<td><code>unauthorized.js</code> 소개.</td>
</tr>
</tbody></table>
<ul>
<li>인증: API 권한 없는 함수에 대한 참조. <a href="#/docs/app/api-reference/functions/unauthorized">↗ unauthorized</a></li>
</ul>
`,
  en: `<blockquote>
<p>This feature is currently experimental and subject to change, it’s not recommended for production. Try it out and share your feedback on <a href="https://github.com/vercel/next.js/issues">GitHub</a>.</p>
</blockquote>
<p>The <strong>unauthorized</strong> file renders UI when the <a href="#/docs/app/api-reference/functions/unauthorized"><code>unauthorized</code></a> function is invoked.</p>
<p>Before streaming starts, Next.js returns a <code>401</code> status code. After streaming starts, the status code remains <code>200</code> and the unauthorized UI renders in the response. Next.js injects a <code>&lt;meta name="robots" content="noindex" /&gt;</code> tag in both cases. See <a href="#/docs/app/api-reference/file-conventions/loading#status-codes">Status codes</a> for details.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/unauthorized.tsx"'><code>import Login from '@/app/components/Login'

export default function Unauthorized() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;Please log in to access this page.&lt;/p&gt;
      &lt;Login /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/unauthorized.js"'><code>import Login from '@/app/components/Login'

export default function Unauthorized() {
  return (
    &lt;main&gt;
      &lt;h1&gt;401 - Unauthorized&lt;/h1&gt;
      &lt;p&gt;Please log in to access this page.&lt;/p&gt;
      &lt;Login /&gt;
    &lt;/main&gt;
  )
}</code></pre>
<h2 id="reference">Reference</h2>
<h3 id="props">Props</h3>
<p><code>unauthorized.js</code> components do not accept any props.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>Next.js sends each <code>unauthorized.js</code> file with every route under its segment, even when <code>unauthorized()</code> is never called, and loads the Client Components it imports on those pages. Prefer Server Components and <a href="#/docs/app/api-reference/components/link"><code>&lt;Link&gt;</code></a> there over interactive UI.</p>
</blockquote>
<h2 id="examples">Examples</h2>
<h3 id="displaying-login-ui-to-unauthenticated-users">Displaying login UI to unauthenticated users</h3>
<p>You can use <a href="#/docs/app/api-reference/functions/unauthorized"><code>unauthorized</code></a> function to render the <code>unauthorized.js</code> file with a login UI.</p>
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
<td><code>unauthorized.js</code> introduced.</td>
</tr>
</tbody></table>
<ul>
<li><a href="#/docs/app/api-reference/functions/unauthorized">unauthorized</a>: API Reference for the unauthorized function.</li>
</ul>
`
})

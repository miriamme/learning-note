registerDocument("/docs/app/api-reference/functions/refresh", {
  ko: `<p><code>refresh</code>은 서버 측 캐시된 데이터를 유효하지 않고 <a href="#/docs/app/guides/server-actions">Server Action</a>의 현재 경로에 동적 작업을 재개합니다.</p>
<h2 id="usage">사용법</h2>
<p><code>refresh</code>은 Server Actions에서만 호출할 수 있습니다. 클라이언트 컴포넌트에서 <a href="#/docs/app/api-reference/functions/use-router#routerrefresh">router.refresh()</a>를 사용하십시오. Route Handlers 또는 기타 컨텍스트에서 사용할 수 없습니다.</p>
<h2 id="client-cache-behavior">클라이언트 캐시 행동</h2>
<p><code>refresh</code> 을 호출하는 페이지는 다시 / 앞으로 탐색을 위해 보관되었지만 다른 사전 표를 얻지 못합니다. 서버 행동 전에 사전 표를 얻은 경로는 stale 시간 만료 때까지 재사용 될 수 있습니다.</p>
<p>다른 경로에 의해 사용되는 뮤테이션 변경 시퀀드 데이터가, 서버 동작에서 <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a> 또는 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>를 호출합니다. 이 기능은 서버 측 캐시 된 데이터를 유효성화하고 현재 클라이언트 캐시에서 사전 표를 삭제했습니다.</p>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>refresh(): void;</code></pre>
<h2 id="returns">반환값</h2>
<p><code>refresh</code>은 값을 반환하지 않습니다.</p>
<h2 id="examples">예제</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { refresh } from 'next/cache'

export async function createPost(formData: FormData) {
  const title = formData.get('title')
  const content = formData.get('content')

  // Create the post in your database
  const post = await db.post.create({
    data: { title, content },
  })

  refresh()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { refresh } from 'next/cache'

export async function createPost(formData) {
  const title = formData.get('title')
  const content = formData.get('content')

  // Create the post in your database
  const post = await db.post.create({
    data: { title, content },
  })

  refresh()
}</code></pre>
<h3 id="error-when-used-outside-server-actions">Server Actions 외부에서 사용 시 오류</h3>
<pre data-lang='ts title="app/api/posts/route.ts"'><code>import { refresh } from 'next/cache'

export async function POST() {
  // This will throw an error
  refresh()
}</code></pre>
<ul>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: Server Actions는 단일 왕복 응답 모델, 순차적 인 파견, 보안 및 캐싱 통합을 포함하여 Next.js에서 어떻게 작동합니까?</li>
</ul>
`,
  en: `<p><code>refresh</code> reruns dynamic work for the current route from a <a href="#/docs/app/guides/server-actions">Server Action</a> without invalidating server-side cached data.</p>
<h2 id="usage">Usage</h2>
<p><code>refresh</code> can <strong>only</strong> be called from Server Actions. Use <a href="#/docs/app/api-reference/functions/use-router#routerrefresh"><code>router.refresh()</code></a> in Client Components. It cannot be used in Route Handlers or other contexts.</p>
<h2 id="client-cache-behavior">Client cache behavior</h2>
<p>Calling <code>refresh</code> clears the pages kept for back/forward navigation, but it does not invalidate other prefetched routes. A route prefetched before the Server Action can be reused until its stale time expires.</p>
<p>If a mutation changes cached data used by other routes, call <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a> or <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a> from the Server Action. These functions invalidate server-side cached data and currently clear prefetched routes from the client cache.</p>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>refresh(): void;</code></pre>
<h2 id="returns">Returns</h2>
<p><code>refresh</code> does not return a value.</p>
<h2 id="examples">Examples</h2>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { refresh } from 'next/cache'

export async function createPost(formData: FormData) {
  const title = formData.get('title')
  const content = formData.get('content')

  // Create the post in your database
  const post = await db.post.create({
    data: { title, content },
  })

  refresh()
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { refresh } from 'next/cache'

export async function createPost(formData) {
  const title = formData.get('title')
  const content = formData.get('content')

  // Create the post in your database
  const post = await db.post.create({
    data: { title, content },
  })

  refresh()
}</code></pre>
<h3 id="error-when-used-outside-server-actions">Error when used outside Server Actions</h3>
<pre data-lang='ts title="app/api/posts/route.ts"'><code>import { refresh } from 'next/cache'

export async function POST() {
  // This will throw an error
  refresh()
}</code></pre>
<ul>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: How Server Actions work in Next.js, including the single-roundtrip response model, sequential dispatch, security, and caching integration.</li>
</ul>
`
})

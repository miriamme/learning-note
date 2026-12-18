registerDocument("/docs/app/api-reference/functions/updateTag", {
  ko: `<p><code>updateTag</code>은 <a href="#/docs/app/getting-started/mutating-data">Server Actions</a> 내에서 특정 캐시 태그를 위해 캐시된 데이터를 업데이트할 수 있습니다.</p>
<p>이 기능은 읽기-your-own-writes 시나리오를 위해 설계되었으며, 사용자가 변경 (Post 생성과 같은)을 만들고 UI는 즉시 stale 데이터보다 변경을 보여줍니다.</p>
<h2 id="usage">사용법</h2>
<p><code>updateTag</code>은 Server Action 내에서만 호출할 수 있습니다. Route Handlers, Client Components 또는 기타 모든 컨텍스트에서 사용할 수 없습니다. <a href="#/docs/app/getting-started/mutating-data">↗ Server Actions</a></p>
<p>Route Handlers 또는 다른 컨텍스트에서 캐시 태그를 유효성 검사해야 하는 경우 대신 <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>을 사용하십시오.</p>
<blockquote>
<p>알아 두기</p>
<p><code>updateTag</code>은 즉시 지정된 태그에 대한 캐시 된 데이터를 만료합니다. 다음 요청은 캐시에서 stale 콘텐츠를 제공 한 것보다 신선한 데이터를 태워보고 사용자가 즉시 변경 사항을 확인합니다.</p>
</blockquote>
<h2 id="client-cache-behavior">클라이언트 캐시 행동</h2>
<p>Server Action이 <code>updateTag</code>을 호출할 때, Next.js는 현재 경로를 다시 렌더링하고, 해당 태그를 사용하지 않는지 여부 또는 해당 경로가 동작의 응답에서 업데이트 UI를 보냅니다. Uncached 데이터는 다시 태깅되고 태그가 재사용되지 않고 서버 측 캐시 된 데이터입니다.</p>
<p>클라이언트는 현재 경로을 재 렌더링하고 모든 사전 표시된 경로을 명확하게하는 행동의 응답을 사용하고 경로 데이터를 back/forward 항법으로 유지, 태그를 사용하는 경로 만. 눈에 보이는 링크는 결과로 다시 태핑 할 수 있습니다. 활동에 의해 보존 된 페이지는 React 상태를 유지하고 유지하십시오. 서버 데이터는 다시 돌아갈 때 새로 고침합니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents#navigation-with-activity">↗ Activity</a></p>
<p><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a>은 <code>expire: 0</code>에 프로파일이 해결될 때 Server Action의 동일한 효과가 있습니다. <code>{ expire: 0 }</code>, <code>expire: 0</code>의 이름을 가진 이름 프로필과 단면 양식을 해독합니다. <code>'max'</code>와 같은 비제로 <code>expire</code>로 태그 된 데이터는 stale로 표시하고 재 렌더링 및 클라이언트 캐시를 건너 뛰기 때문에. <a href="#/docs/app/api-reference/functions/refresh">refresh</a>와 같은 행동에 다른 통화는 여전히 렌더링을 유발할 수 있습니다.</p>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>updateTag(tag: string): void;</code></pre>
<ul>
<li><code>tag</code>: 업데이트하려는 데이터와 관련된 캐시 <code>tag</code>를 나타내는 문자열. 256 문자를 초과하지 않아야 합니다. 이 값은 case-sensitive입니다.</li>
</ul>
<p>태그는 먼저 캐시 된 데이터에 할당되어야한다. 당신은 두 가지 방법으로 이것을 할 수 있습니다 :</p>
<ul>
<li><a href="#/docs/app/api-reference/functions/fetch">next.tags</a> 옵션은 <code>fetch</code> 옵션으로 외부 API 요청을 캐싱:</li>
</ul>
<pre data-lang="tsx"><code>fetch(url, { next: { tags: ['posts'] } })</code></pre>
<ul>
<li><a href="#/docs/app/api-reference/functions/cacheTag">cacheTag</a> 내부 캐시 기능 또는 <code>'use cache'</code> 지시어를 사용하여:</li>
</ul>
<pre data-lang="tsx"><code>import { cacheTag } from 'next/cache'

async function getData() {
  'use cache'
  cacheTag('posts')
  // ...
}</code></pre>
<h2 id="returns">반환값</h2>
<p><code>updateTag</code>은 값을 반환하지 않습니다.</p>
<h2 id="differences-from-revalidatetag">revalidateTag의 차이</h2>
<p><code>updateTag</code>과 <code>revalidateTag</code> 모두 캐시 된 데이터를 유효하지만, 그들은 다른 목적을 봉사합니다.</p>
<ul>
<li><p><strong><code>updateTag</code></strong>:</p>
<ul>
<li>Server Actions에서만 사용할 수 있습니다.</li>
<li>다음 요청은 신선한 자료에 대한 대기 ( stale content provided)</li>
<li>읽을 수 있는 시나리오에 대한 설계</li>
</ul>
</li>
<li><p><strong><code>revalidateTag</code></strong>:</p>
<ul>
<li>Server Actions 및 Route Handlers에서 사용할 수 있습니다.</li>
<li><code>profile="max"</code> (권장) : 배경의 신선한 데이터를 흠뻑 빠르면서 캐시 된 데이터를 제공합니다 (숨겨진)</li>
<li>사용자 정의 프로필: 고급 사용을위한 모든 캐시 수명 프로파일에 구성 할 수 있습니다</li>
<li>프로파일없이: <code>updateTag</code>과 동등한 유산 행동</li>
</ul>
</li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="server-action-with-read-your-own-writes">읽힌-Your-Own-Writes를 가진 서버 활동</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData: FormData) {
  const title = formData.get('title')
  const content = formData.get('content')

  // Create the post in your database
  const post = await db.post.create({
    data: { title, content },
  })

  // Invalidate cache tags so the new post is immediately visible
  // 'posts' tag: affects any page that displays a list of posts
  updateTag('posts')
  // 'post-{id}' tag: affects the individual post detail page
  updateTag(\`post-\${post.id}\`)

  // Redirect to the new post - user will see fresh data, not cached
  redirect(\`/posts/\${post.id}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData) {
  const title = formData.get('title')
  const content = formData.get('content')

  // Create the post in your database
  const post = await db.post.create({
    data: { title, content },
  })

  // Invalidate cache tags so the new post is immediately visible
  // 'posts' tag: affects any page that displays a list of posts
  updateTag('posts')
  // 'post-{id}' tag: affects the individual post detail page
  updateTag(\`post-\${post.id}\`)

  // Redirect to the new post - user will see fresh data, not cached
  redirect(\`/posts/\${post.id}\`)
}</code></pre>
<h3 id="error-when-used-outside-server-actions">Server Actions 외부에서 사용 시 오류</h3>
<pre data-lang='ts title="app/api/posts/route.ts"'><code>import { revalidateTag, updateTag } from 'next/cache'

export async function POST() {
  // This will throw an error
  updateTag('posts')
  // Error: updateTag can only be called from within a Server Action

  // Use revalidateTag instead in Route Handlers
  revalidateTag('posts', 'max')
}</code></pre>
<h2 id="when-to-use-updatetag">UpdateTag를 사용할 때</h2>
<p><code>updateTag</code>를 사용할 때:</p>
<ul>
<li>서버 동작에 있습니다.</li>
<li>읽을 수 있는 읽을 수 있는 즉시 캐시가 없어야 합니다.</li>
<li>다음 요청을 확인하려면 업데이트 된 데이터를 참조하십시오.</li>
</ul>
<p>대신 <code>revalidateTag</code>을 사용하십시오:</p>
<ul>
<li>Route Handler 또는 기타 비 액션 컨텍스트에 있습니다.</li>
<li>stale-while-revalidate semantics를 원합니다.</li>
<li>캐시 유효성에 대한 webhook 또는 API endpoint를 구축하고 있습니다.</li>
</ul>
<h2 id="related">관련 문서</h2>
<ul>
<li><a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a> - Route Handlers의 잘못된 태그</li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a> - 특정 경로의 유효성에 대한</li>
</ul>
`,
  en: `<p><code>updateTag</code> allows you to update cached data on-demand for a specific cache tag from within <a href="#/docs/app/getting-started/mutating-data">Server Actions</a>.</p>
<p>This function is designed for <strong>read-your-own-writes</strong> scenarios, where a user makes a change (like creating a post), and the UI immediately shows the change, rather than stale data.</p>
<h2 id="usage">Usage</h2>
<p><code>updateTag</code> can <strong>only</strong> be called from within <a href="#/docs/app/getting-started/mutating-data">Server Actions</a>. It cannot be used in Route Handlers, Client Components, or any other context.</p>
<p>If you need to invalidate cache tags in Route Handlers or other contexts, use <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> instead.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p><code>updateTag</code> immediately expires the cached data for the specified tag. The next request will wait to fetch fresh data rather than serving stale content from the cache, ensuring users see their changes immediately.</p>
</blockquote>
<h2 id="client-cache-behavior">Client cache behavior</h2>
<p>When a Server Action calls <code>updateTag</code>, Next.js re-renders the current route and sends the updated UI in the action's response, whether or not the route uses the tag. Uncached data is fetched again, and server-side cached data without the tag is reused.</p>
<p>The client uses the action's response to re-render the current route and clears every prefetched route and the route data kept for back/forward navigation, not only routes that use the tag. Eligible visible links may prefetch again as a result. Pages preserved by <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents#navigation-with-activity">Activity</a> stay mounted and keep their React state. Their server data refreshes when you navigate back to them.</p>
<p><a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> has the same effects in a Server Action when its profile resolves to <code>expire: 0</code>. That covers <code>{ expire: 0 }</code>, a named profile with <code>expire: 0</code>, and the deprecated single-argument form. With a nonzero <code>expire</code>, such as <code>'max'</code>, it marks tagged data as stale and skips the re-render and the client cache clearing. Other calls in the action, such as <a href="#/docs/app/api-reference/functions/refresh"><code>refresh</code></a>, can still trigger a re-render.</p>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>updateTag(tag: string): void;</code></pre>
<ul>
<li><code>tag</code>: A string representing the cache tag associated with the data you want to update. Must not exceed 256 characters. This value is case-sensitive.</li>
</ul>
<p>Tags must first be assigned to cached data. You can do this in two ways:</p>
<ul>
<li>Using the <a href="#/docs/app/api-reference/functions/fetch"><code>next.tags</code></a> option with <code>fetch</code> for caching external API requests:</li>
</ul>
<pre data-lang="tsx"><code>fetch(url, { next: { tags: ['posts'] } })</code></pre>
<ul>
<li>Using <a href="#/docs/app/api-reference/functions/cacheTag"><code>cacheTag</code></a> inside cached functions or components with the <code>'use cache'</code> directive:</li>
</ul>
<pre data-lang="tsx"><code>import { cacheTag } from 'next/cache'

async function getData() {
  'use cache'
  cacheTag('posts')
  // ...
}</code></pre>
<h2 id="returns">Returns</h2>
<p><code>updateTag</code> does not return a value.</p>
<h2 id="differences-from-revalidatetag">Differences from revalidateTag</h2>
<p>While both <code>updateTag</code> and <code>revalidateTag</code> invalidate cached data, they serve different purposes:</p>
<ul>
<li><p><strong><code>updateTag</code></strong>:</p>
<ul>
<li>Can only be used in Server Actions</li>
<li>Next request waits for fresh data (no stale content served)</li>
<li>Designed for read-your-own-writes scenarios</li>
</ul>
</li>
<li><p><strong><code>revalidateTag</code></strong>:</p>
<ul>
<li>Can be used in Server Actions and Route Handlers</li>
<li>With <code>profile="max"</code> (recommended): Serves cached data while fetching fresh data in the background (stale-while-revalidate)</li>
<li>With custom profile: Can be configured to any cache life profile for advanced usage</li>
<li>Without profile: legacy behavior which is equivalent to <code>updateTag</code></li>
</ul>
</li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="server-action-with-read-your-own-writes">Server Action with Read-Your-Own-Writes</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData: FormData) {
  const title = formData.get('title')
  const content = formData.get('content')

  // Create the post in your database
  const post = await db.post.create({
    data: { title, content },
  })

  // Invalidate cache tags so the new post is immediately visible
  // 'posts' tag: affects any page that displays a list of posts
  updateTag('posts')
  // 'post-{id}' tag: affects the individual post detail page
  updateTag(\`post-\${post.id}\`)

  // Redirect to the new post - user will see fresh data, not cached
  redirect(\`/posts/\${post.id}\`)
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { updateTag } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPost(formData) {
  const title = formData.get('title')
  const content = formData.get('content')

  // Create the post in your database
  const post = await db.post.create({
    data: { title, content },
  })

  // Invalidate cache tags so the new post is immediately visible
  // 'posts' tag: affects any page that displays a list of posts
  updateTag('posts')
  // 'post-{id}' tag: affects the individual post detail page
  updateTag(\`post-\${post.id}\`)

  // Redirect to the new post - user will see fresh data, not cached
  redirect(\`/posts/\${post.id}\`)
}</code></pre>
<h3 id="error-when-used-outside-server-actions">Error when used outside Server Actions</h3>
<pre data-lang='ts title="app/api/posts/route.ts"'><code>import { revalidateTag, updateTag } from 'next/cache'

export async function POST() {
  // This will throw an error
  updateTag('posts')
  // Error: updateTag can only be called from within a Server Action

  // Use revalidateTag instead in Route Handlers
  revalidateTag('posts', 'max')
}</code></pre>
<h2 id="when-to-use-updatetag">When to use updateTag</h2>
<p>Use <code>updateTag</code> when:</p>
<ul>
<li>You're in a Server Action</li>
<li>You need immediate cache invalidation for read-your-own-writes</li>
<li>You want to ensure the next request sees updated data</li>
</ul>
<p>Use <code>revalidateTag</code> instead when:</p>
<ul>
<li>You're in a Route Handler or other non-action context</li>
<li>You want stale-while-revalidate semantics</li>
<li>You're building a webhook or API endpoint for cache invalidation</li>
</ul>
<h2 id="related">Related</h2>
<ul>
<li><a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> - For invalidating tags in Route Handlers</li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a> - For invalidating specific paths</li>
</ul>
`
})

registerDocument("/docs/app/api-reference/functions/revalidatePath", {
  ko: `<p><code>revalidatePath</code>은 특정 경로에 대해 캐시 된 데이터가 유효하지 않습니다. <a href="#/docs/app/getting-started/caching">↗ cached data</a></p>
<h2 id="usage">사용법</h2>
<p><code>revalidatePath</code>은 Server Functions 및 Route Handlers에서 호출 할 수 있습니다.</p>
<p><code>revalidatePath</code>은 클라이언트 컴포넌트 또는 프록시로 호출 할 수 없으며 서버 환경에서만 작동 할 수 없습니다.</p>
<blockquote>
<p>알아 두기</p>
<ul>
<li>Server Functions: UI를 즉시 업데이트합니다. ( 영향을받는 경로 보기). 현재, 그것은 또한 다시 탐색 할 때 모든 이전에 방문 페이지를 새로 고침합니다. 이 행동은 일시적으로이며, 특정 경로에만 적용할 미래에 업데이트됩니다.</li>
<li>Route Handlers: 유효성 검사를 위한 경로 표시. 유효성 검사는 지정된 경로에 다음 방문에 수행됩니다. <code>revalidatePath</code>을 동적 경로 세그먼트로 호출하면 즉시 많은 재검증이 한 번에 트리거되지 않습니다. 잘못된 것은 다음 방문시만 발생합니다.</li>
</ul>
</blockquote>
<h2 id="parameters">매개변수</h2>
<pre data-lang="tsx"><code>revalidatePath(path: string, type?: 'page' | 'layout'): void;</code></pre>
<h3 id="path"><code>path</code></h3>
<p>1024 문자까지 문자열. 그것은 케이스 감지, 그리고 트레일 슬래시는 <a href="#/docs/app/api-reference/config/next-config-js/trailingSlash">trailingSlash</a> 구성에 관계없이 선택.</p>
<p><code>path</code>은 <a href="#/docs/app/api-reference/functions/revalidatePath#type">type</a>를 통과 여부에 따라 달라집니다.</p>
<ul>
<li><code>type</code>: <code>/product/123</code>와 같은 리터 URL 경로가 없다면, 단일 페이지를 새로 고침하십시오. URL의 일부가 없기 때문에 경로 그룹을 떠나십시오. 다시 쓰기로 목적지 경로를 사용하십시오. <a href="#/docs/app/api-reference/functions/revalidatePath#revalidating-a-specific-path">↗ single page</a> <a href="#/docs/app/api-reference/functions/revalidatePath#using-revalidatepath-with-route-groups">↗ route groups</a> <a href="#/docs/app/api-reference/functions/revalidatePath#using-revalidatepath-with-rewrites">↗ rewrites</a></li>
<li><code>type</code>: <code>/product/[slug]</code>와 같은 <code>app</code> 내부의 대상 페이지 또는 레이아웃의 경로 파일 경로, 모든 일치 페이지를 새로 고침. <code>/(shop)/product/[slug]</code>와 같은 동적 세그먼트 및 경로 그룹 포함. <code>/page</code> 또는 <code>/layout</code>를 추가하지 마십시오. <a href="#/docs/app/api-reference/functions/revalidatePath#revalidating-a-page-path">↗ all matching pages</a> <a href="#/docs/app/api-reference/functions/revalidatePath#using-revalidatepath-with-route-groups">↗ route groups</a></li>
</ul>
<h3 id="type"><code>type</code></h3>
<p>선택 사항. <code>'page'</code> 또는 <code>'layout'</code>, <code>path</code> 점의 경로 파일 :</p>
<ul>
<li><code>'page'</code>: <code>path</code>의 페이지. 아래 페이지는 유효하지 않습니다.</li>
<li><code>'layout'</code>: <code>path</code>의 레이아웃, 그리고 그 밑에 모든 배열 레이아웃 및 페이지.</li>
</ul>
<p><code>type</code>은 <code>path</code>가 동적 세그먼트를 포함 할 때 필요합니다. <code>/product/[slug]</code>와 같은. 이없이 통화는 효과가 없습니다. Omit <code>type</code>은 단일 리터 URL <code>path</code>을 새로 고침합니다.</p>
<h2 id="returns">반환값</h2>
<p><code>revalidatePath</code>은 값을 반환하지 않습니다.</p>
<h2 id="what-can-be-invalidated">잘못된 것이 될 수 있는 것</h2>
<p>경로 매개 변수는 페이지, 레이아웃, 또는 핸들러에 포인트를 할 수 있습니다:</p>
<ul>
<li>페이지: 특정 페이지가 유효하지 않음</li>
<li>레이아웃: 레이아웃을 유효성 (그 세그먼트에서 <code>layout.tsx</code>), 그 밑에 모든 배열 레이아웃, 그리고 그 아래에 모든 페이지</li>
<li>Route Handlers: route Handlers 내에서 액세스되는 캐시된 데이터가 유효하지 않습니다. 예를 들어 <code>revalidatePath("/api/data")</code>은 이 GET 핸들러를 유효성분으로 합니다.</li>
</ul>
<pre data-lang='ts title="app/api/data/route.ts"'><code>export async function GET() {
  const data = await fetch('https://api.vercel.app/blog', {
    cache: 'force-cache',
  })

  return Response.json(await data.json())
}</code></pre>
<h2 id="using-revalidatepath-with-rewrites"><code>revalidatePath</code>을 사용하여 다시 쓰기</h2>
<p>을 사용할 때, 대상 경로 (실제 경로 파일 위치)를 통과해야, 브라우저의 주소 표시에 표시된 소스 경로가 아닙니다. <a href="#/docs/app/api-reference/config/next-config-js/rewrites">↗ rewrites</a></p>
<p>예를 들어 <code>/blog</code>에서 <code>/news</code>로 리깅하면:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async rewrites() {
    return [
      {
        source: '/blog',
        destination: '/news',
      },
    ]
  },
}</code></pre>
<p>이 페이지를 다시 유효하게하려면 목적지 경로를 사용하십시오.</p>
<pre data-lang="ts"><code>// Correct: use the destination path
revalidatePath('/news')

// Incorrect: the source path won't match the cache entry
revalidatePath('/blog')</code></pre>
<p><code>revalidatePath</code>은 경로 파일 구조에서 작동하기 때문에 사용자가 볼 수있는 URL이 아닙니다. 캐시 항목은 경로 파일이 렌더링하는 데 따라 태그가 표시됩니다.</p>
<h2 id="using-revalidatepath-with-route-groups"><code>revalidatePath</code>을 경로 그룹으로 사용</h2>
<p>루트 그룹은 URL에서 왼쪽, 하지만 그들은 경로 파일 구조의 일부입니다. 입력을 통과하면 경로는 파일 이름없이 대상 페이지 또는 레이아웃의 파일 경로이므로 해당 경로의 <a href="#/docs/app/api-reference/file-conventions/route-groups">경로 그룹</a>을 포함. 그룹을 떠나면 페이지나 레이아웃이 유효하지 않습니다.</p>
<p>예를 들어,이 파일 구조와 함께:</p>
<pre data-lang="txt"><code>app
└── (shop)
    └── product
        └── [slug]
            ├── layout.tsx
            ├── page.tsx
            └── reviews
                └── page.tsx</code></pre>
<pre data-lang="ts"><code>// Correct: include the route group when passing \`type\`
revalidatePath('/(shop)/product/[slug]', 'layout')
revalidatePath('/(shop)/product/[slug]', 'page')

// Incorrect: without the route group, these don't invalidate the layout or page above
revalidatePath('/product/[slug]', 'layout')
revalidatePath('/product/[slug]', 'page')

// Correct: a literal path without \`type\` is matched against the URL,
// so it does not include the route group
revalidatePath('/product/shoes')</code></pre>
<h2 id="relationship-with-revalidatetag-and-updatetag"><code>revalidateTag</code> 및 <code>updateTag</code>와의 관계</h2>
<p><code>revalidatePath</code>, <a href="#/docs/app/api-reference/functions/revalidateTag">revalidateTag</a> 및 <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>는 다른 목적을 봉사합니다:</p>
<ul>
<li><code>revalidatePath</code>: 특정 페이지 또는 레이아웃 경로가 유효</li>
<li><code>revalidateTag</code>: 특정 태그를 가진 표시 데이터 stale. 그 태그를 사용하는 모든 페이지의 앱에 적용</li>
<li><code>updateTag</code>: 특정 태그를 가진 자료 Expires. 그 태그를 사용하는 모든 페이지의 앱</li>
</ul>
<p><code>revalidatePath</code>을 호출하면 지정된 경로는 다음 방문에 신선한 데이터를 가져옵니다. 동일한 데이터 태그를 사용하는 다른 페이지는 해당 특정 태그가 유효하지 않을 때까지 캐시 된 데이터를 계속합니다.</p>
<pre data-lang="tsx"><code>// Page A: /blog
const posts = await fetch('https://api.vercel.app/blog', {
  next: { tags: ['posts'] },
})

// Page B: /dashboard
const recentPosts = await fetch('https://api.vercel.app/blog?limit=5', {
  next: { tags: ['posts'] },
})</code></pre>
<p><code>revalidatePath('/blog')</code>을 호출 한 후:</p>
<ul>
<li>페이지 A (/blog): 신선한 자료 표시 (페이지 렌더링)</li>
<li>페이지 B (/dashboard): 여전히 stale 데이터를 보여줍니다 (cache tag 'posts' not invalidated)</li>
</ul>
<p><code>revalidateTag</code>과 <code>updateTag</code>의 차이에 대해 알아보세요. <a href="#/docs/app/api-reference/functions/updateTag#differences-from-revalidatetag">↗ revalidateTag and updateTag</a></p>
<h3 id="building-revalidation-utilities">건물 재발효율</h3>
<p><code>revalidatePath</code> 및 <code>updateTag</code>는 유틸리티 기능에서 자주 사용되어 애플리케이션을 통해 포괄적 인 데이터 일관성을 보장하는 보완 원시적이다.</p>
<pre data-lang="ts"><code>'use server'

import { revalidatePath, updateTag } from 'next/cache'

export async function updatePost() {
  await updatePostInDatabase()

  revalidatePath('/blog') // Refresh the blog page
  updateTag('posts') // Refresh all pages using 'posts' tag
}</code></pre>
<p>이 패턴은 특정 페이지와 같은 데이터를 사용하는 다른 페이지 모두 일관성 유지한다.</p>
<h2 id="examples">예제</h2>
<h3 id="revalidating-a-specific-path">특정 경로의 재검증</h3>
<pre data-lang="ts"><code>import { revalidatePath } from 'next/cache'
revalidatePath('/blog/post-1')</code></pre>
<p>다음 페이지 방문에 대한 재발견을위한 특정 경로가 유효하지 않습니다.</p>
<h3 id="revalidating-a-page-path">페이지 경로의 재검증</h3>
<pre data-lang="ts"><code>import { revalidatePath } from 'next/cache'
revalidatePath('/blog/[slug]', 'page')
// if the page is inside a route group, the group must be included
revalidatePath('/(main)/blog/[slug]', 'page')</code></pre>
<p>이 페이지의 유효성에 대한 재검증에 대한 제공된 페이지 파일과 일치하는 경로가 유효하지 않습니다. 이 페이지의 특정 페이지의 유효성 페이지를 잘못하지 않습니다. 예를 들어, <code>/blog/[slug]</code>은 유효하지 않습니다 <code>/blog/[slug]/[author]</code>.</p>
<h3 id="revalidating-a-layout-path">레이아웃 경로의 재검증</h3>
<pre data-lang="ts"><code>import { revalidatePath } from 'next/cache'
revalidatePath('/blog/[slug]', 'layout')
// if the layout is inside a route group, the group must be included
revalidatePath('/(main)/blog/[slug]', 'layout')</code></pre>
<p>이 제공된 <code>layout</code> 파일과 일치하는 경로가 유효하지 않습니다. 다음 페이지 방문에 대한 재검증. 이 페이지는 동일한 <code>layout</code>과 같은 페이지가 유효하지 않고 다음 방문에 재검증됩니다. 예를 들어 위의 경우 <code>/blog/[slug]/[another]</code>는 다음 방문에 유효하지 않고 재검증됩니다.</p>
<h3 id="revalidating-all-data">모든 데이터를 다시 유효하게</h3>
<pre data-lang="ts"><code>import { revalidatePath } from 'next/cache'

revalidatePath('/', 'layout')</code></pre>
<p>이 클라이언트 캐시를 뿌릴 것이며 다음 페이지 방문에 대한 재발효에 대한 모든 캐시 된 데이터를 잘못 풉니 다. <a href="#/docs/app/glossary#client-cache">↗ Client Cache</a></p>
<h3 id="server-function">Server Function</h3>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { revalidatePath } from 'next/cache'

export default async function submit() {
  await submitForm()
  revalidatePath('/')
}</code></pre>
<h3 id="route-handler">Route Handler</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/revalidate/route.ts"'><code>import { revalidatePath } from 'next/cache'
import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get('path')

  if (path) {
    revalidatePath(path)
    return Response.json({ revalidated: true, now: Date.now() })
  }

  return Response.json({
    revalidated: false,
    now: Date.now(),
    message: 'Missing path to revalidate',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/revalidate/route.js"'><code>import { revalidatePath } from 'next/cache'

export async function GET(request) {
  const path = request.nextUrl.searchParams.get('path')

  if (path) {
    revalidatePath(path)
    return Response.json({ revalidated: true, now: Date.now() })
  }

  return Response.json({
    revalidated: false,
    now: Date.now(),
    message: 'Missing path to revalidate',
  })
}</code></pre>
<ul>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: Server Actions는 단일 왕복 응답 모델, 순차적 인 파견, 보안 및 캐싱 통합을 포함하여 Next.js에서 어떻게 작동합니까?</li>
</ul>
`,
  en: `<p><code>revalidatePath</code> allows you to invalidate <a href="#/docs/app/getting-started/caching">cached data</a> on-demand for a specific path.</p>
<h2 id="usage">Usage</h2>
<p><code>revalidatePath</code> can be called in Server Functions and Route Handlers.</p>
<p><code>revalidatePath</code> cannot be called in Client Components or Proxy, as it only works in server environments.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<ul>
<li><strong>Server Functions</strong>: Updates the UI immediately (if viewing the affected path). Currently, it also causes all previously visited pages to refresh when navigated to again. This behavior is temporary and will be updated in the future to apply only to the specific path.</li>
<li><strong>Route Handlers</strong>: Marks the path for revalidation. The revalidation is done on the next visit to the specified path. This means calling <code>revalidatePath</code> with a dynamic route segment will not immediately trigger many revalidations at once. The invalidation only happens when the path is next visited.</li>
</ul>
</blockquote>
<h2 id="parameters">Parameters</h2>
<pre data-lang="tsx"><code>revalidatePath(path: string, type?: 'page' | 'layout'): void;</code></pre>
<h3 id="path"><code>path</code></h3>
<p>A string of up to 1024 characters. It is case-sensitive, and a trailing slash is optional regardless of your <a href="#/docs/app/api-reference/config/next-config-js/trailingSlash"><code>trailingSlash</code></a> config.</p>
<p>What <code>path</code> refers to depends on whether you pass <a href="#/docs/app/api-reference/functions/revalidatePath#type"><code>type</code></a>:</p>
<ul>
<li><strong>Without <code>type</code></strong>: a literal URL path, like <code>/product/123</code>, to refresh a <a href="#/docs/app/api-reference/functions/revalidatePath#revalidating-a-specific-path">single page</a>. Leave out <a href="#/docs/app/api-reference/functions/revalidatePath#using-revalidatepath-with-route-groups">route groups</a>, since they are not part of the URL. With <a href="#/docs/app/api-reference/functions/revalidatePath#using-revalidatepath-with-rewrites">rewrites</a>, use the destination path.</li>
<li><strong>With <code>type</code></strong>: the route file path of the target page or layout inside <code>app</code>, like <code>/product/[slug]</code>, to refresh <a href="#/docs/app/api-reference/functions/revalidatePath#revalidating-a-page-path">all matching pages</a>. Include any dynamic segments and <a href="#/docs/app/api-reference/functions/revalidatePath#using-revalidatepath-with-route-groups">route groups</a>, like <code>/(shop)/product/[slug]</code>. Do not append <code>/page</code> or <code>/layout</code>.</li>
</ul>
<h3 id="type"><code>type</code></h3>
<p>Optional. <code>'page'</code> or <code>'layout'</code>, the route file that <code>path</code> points to:</p>
<ul>
<li><strong><code>'page'</code></strong>: the page at <code>path</code>. Pages beneath it are not invalidated.</li>
<li><strong><code>'layout'</code></strong>: the layout at <code>path</code>, and all nested layouts and pages beneath it.</li>
</ul>
<p><code>type</code> is required when <code>path</code> contains a dynamic segment, like <code>/product/[slug]</code>. Without it, the call has no effect. Omit <code>type</code> to refresh a single literal URL path.</p>
<h2 id="returns">Returns</h2>
<p><code>revalidatePath</code> does not return a value.</p>
<h2 id="what-can-be-invalidated">What can be invalidated</h2>
<p>The path parameter can point to pages, layouts, or route handlers:</p>
<ul>
<li><strong>Pages</strong>: Invalidates the specific page</li>
<li><strong>Layouts</strong>: Invalidates the layout (the <code>layout.tsx</code> at that segment), all nested layouts beneath it, and all pages beneath them</li>
<li><strong>Route Handlers</strong>: Invalidates cached data accessed within route handlers. For example <code>revalidatePath("/api/data")</code> invalidates this GET handler:</li>
</ul>
<pre data-lang='ts title="app/api/data/route.ts"'><code>export async function GET() {
  const data = await fetch('https://api.vercel.app/blog', {
    cache: 'force-cache',
  })

  return Response.json(await data.json())
}</code></pre>
<h2 id="using-revalidatepath-with-rewrites">Using <code>revalidatePath</code> with rewrites</h2>
<p>When using <a href="#/docs/app/api-reference/config/next-config-js/rewrites">rewrites</a>, you must pass the <strong>destination</strong> path (the actual route file location), not the source path that appears in the browser's address bar.</p>
<p>For example, if you have a rewrite from <code>/blog</code> to <code>/news</code>:</p>
<pre data-lang='js title="next.config.js"'><code>module.exports = {
  async rewrites() {
    return [
      {
        source: '/blog',
        destination: '/news',
      },
    ]
  },
}</code></pre>
<p>To revalidate this page, use the destination path:</p>
<pre data-lang="ts"><code>// Correct: use the destination path
revalidatePath('/news')

// Incorrect: the source path won't match the cache entry
revalidatePath('/blog')</code></pre>
<p>This is because <code>revalidatePath</code> operates on the route file structure, not the URL visible to users. Cache entries are tagged based on which route file renders them.</p>
<h2 id="using-revalidatepath-with-route-groups">Using <code>revalidatePath</code> with route groups</h2>
<p><a href="#/docs/app/api-reference/file-conventions/route-groups">Route groups</a> are left out of the URL, but they are part of the route file structure. When you pass <code>type</code>, <code>path</code> is the file path of the target page or layout inside <code>app</code>, without the file name, so include any route groups in that path. If you leave a group out, that page or layout is not invalidated.</p>
<p>For example, with this file structure:</p>
<pre data-lang="txt"><code>app
└── (shop)
    └── product
        └── [slug]
            ├── layout.tsx
            ├── page.tsx
            └── reviews
                └── page.tsx</code></pre>
<pre data-lang="ts"><code>// Correct: include the route group when passing \`type\`
revalidatePath('/(shop)/product/[slug]', 'layout')
revalidatePath('/(shop)/product/[slug]', 'page')

// Incorrect: without the route group, these don't invalidate the layout or page above
revalidatePath('/product/[slug]', 'layout')
revalidatePath('/product/[slug]', 'page')

// Correct: a literal path without \`type\` is matched against the URL,
// so it does not include the route group
revalidatePath('/product/shoes')</code></pre>
<h2 id="relationship-with-revalidatetag-and-updatetag">Relationship with <code>revalidateTag</code> and <code>updateTag</code></h2>
<p><code>revalidatePath</code>, <a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a> and <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a> serve different purposes:</p>
<ul>
<li><strong><code>revalidatePath</code></strong>: Invalidates a specific page or layout path</li>
<li><strong><code>revalidateTag</code></strong>: Marks data with specific tags as <strong>stale</strong>. Applies across all pages that use those tags</li>
<li><strong><code>updateTag</code></strong>: Expires data with specific tags. Applies across all pages that use those tags</li>
</ul>
<p>When you call <code>revalidatePath</code>, only the specified path gets fresh data on the next visit. Other pages that use the same data tags will continue to serve cached data until those specific tags are also revalidated:</p>
<pre data-lang="tsx"><code>// Page A: /blog
const posts = await fetch('https://api.vercel.app/blog', {
  next: { tags: ['posts'] },
})

// Page B: /dashboard
const recentPosts = await fetch('https://api.vercel.app/blog?limit=5', {
  next: { tags: ['posts'] },
})</code></pre>
<p>After calling <code>revalidatePath('/blog')</code>:</p>
<ul>
<li><strong>Page A (/blog)</strong>: Shows fresh data (page re-rendered)</li>
<li><strong>Page B (/dashboard)</strong>: Still shows stale data (cache tag 'posts' not invalidated)</li>
</ul>
<p>Learn about the difference between <a href="#/docs/app/api-reference/functions/updateTag#differences-from-revalidatetag"><code>revalidateTag</code> and <code>updateTag</code></a>.</p>
<h3 id="building-revalidation-utilities">Building revalidation utilities</h3>
<p><code>revalidatePath</code> and <code>updateTag</code> are complementary primitives that are often used together in utility functions to ensure comprehensive data consistency across your application:</p>
<pre data-lang="ts"><code>'use server'

import { revalidatePath, updateTag } from 'next/cache'

export async function updatePost() {
  await updatePostInDatabase()

  revalidatePath('/blog') // Refresh the blog page
  updateTag('posts') // Refresh all pages using 'posts' tag
}</code></pre>
<p>This pattern ensures that both the specific page and any other pages using the same data remain consistent.</p>
<h2 id="examples">Examples</h2>
<h3 id="revalidating-a-specific-path">Revalidating a specific path</h3>
<pre data-lang="ts"><code>import { revalidatePath } from 'next/cache'
revalidatePath('/blog/post-1')</code></pre>
<p>This will invalidate one specific path for revalidation on the next page visit.</p>
<h3 id="revalidating-a-page-path">Revalidating a Page path</h3>
<pre data-lang="ts"><code>import { revalidatePath } from 'next/cache'
revalidatePath('/blog/[slug]', 'page')
// if the page is inside a route group, the group must be included
revalidatePath('/(main)/blog/[slug]', 'page')</code></pre>
<p>This will invalidate any path that matches the provided <code>page</code> file for revalidation on the next page visit. This will <em>not</em> invalidate pages beneath the specific page. For example, <code>/blog/[slug]</code> won't invalidate <code>/blog/[slug]/[author]</code>.</p>
<h3 id="revalidating-a-layout-path">Revalidating a Layout path</h3>
<pre data-lang="ts"><code>import { revalidatePath } from 'next/cache'
revalidatePath('/blog/[slug]', 'layout')
// if the layout is inside a route group, the group must be included
revalidatePath('/(main)/blog/[slug]', 'layout')</code></pre>
<p>This will invalidate any path that matches the provided <code>layout</code> file for revalidation on the next page visit. This will cause pages beneath with the same layout to be invalidated and revalidated on the next visit. For example, in the above case, <code>/blog/[slug]/[another]</code> would also be invalidated and revalidated on the next visit.</p>
<h3 id="revalidating-all-data">Revalidating all data</h3>
<pre data-lang="ts"><code>import { revalidatePath } from 'next/cache'

revalidatePath('/', 'layout')</code></pre>
<p>This will purge the <a href="#/docs/app/glossary#client-cache">Client Cache</a>, and invalidate all cached data for revalidation on the next page visit.</p>
<h3 id="server-function">Server Function</h3>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { revalidatePath } from 'next/cache'

export default async function submit() {
  await submitForm()
  revalidatePath('/')
}</code></pre>
<h3 id="route-handler">Route Handler</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/revalidate/route.ts"'><code>import { revalidatePath } from 'next/cache'
import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get('path')

  if (path) {
    revalidatePath(path)
    return Response.json({ revalidated: true, now: Date.now() })
  }

  return Response.json({
    revalidated: false,
    now: Date.now(),
    message: 'Missing path to revalidate',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/revalidate/route.js"'><code>import { revalidatePath } from 'next/cache'

export async function GET(request) {
  const path = request.nextUrl.searchParams.get('path')

  if (path) {
    revalidatePath(path)
    return Response.json({ revalidated: true, now: Date.now() })
  }

  return Response.json({
    revalidated: false,
    now: Date.now(),
    message: 'Missing path to revalidate',
  })
}</code></pre>
<ul>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: How Server Actions work in Next.js, including the single-roundtrip response model, sequential dispatch, security, and caching integration.</li>
</ul>
`
})

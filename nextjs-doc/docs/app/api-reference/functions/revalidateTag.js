registerDocument("/docs/app/api-reference/functions/revalidateTag", {
  ko: `<p><code>revalidateTag</code>은 특정 캐시 태그에 대한 캐시 된 데이터가 잘못되었습니다.</p>
<p>이 기능은 블로그 게시물, 제품 카탈로그, 또는 문서와 같은 업데이트가 허용되는 내용에 이상적입니다. 권장 <code>max</code> 프로파일을 사용하면, 사용자는 배경에 신선한 데이터로드가 있는 동안 stale 콘텐츠를 받게됩니다.</p>
<h2 id="usage">사용법</h2>
<p><code>revalidateTag</code>은 Server Functions 및 Route Handlers에서 호출 할 수 있습니다.</p>
<p><code>revalidateTag</code>은 클라이언트 컴포넌트 또는 프록시로 호출 할 수 없으며 서버 환경에서만 작동 할 수 없습니다.</p>
<h3 id="revalidation-behavior">Revalidation Behavior</h3>
<p><code>revalidateTag</code> 호출은 stale으로 태그 된 데이터를 표시합니다. 이 데이터의 다음 요청은 재검증을 끄고 stale-while-revalidate semantics를 사용하여 실행되는 동안 stale content를 제공. 두 번째 인수는 긴 stale 함량이 제공 될 수 있는지 설정한다. 과거, 재발견이 완료 될 때까지 요청 블록.</p>
<ul>
<li><code>profile="max"</code> (권장) : 1 년 창, 요청이 항상 부당 한 내용으로 제공되어 부당 한 번의 응답이 실행됩니다.</li>
<li>또 다른 프로필 또는 객체: <a href="#/docs/app/api-reference/config/next-config-js/cacheLife">cacheLife</a>에서 정의된 다른 기본 또는 사용자 지정 프로파일 또는 <code>expire</code> 속성을 가진 객체, 다른 창을 원할 때.</li>
<li><code>{ expire: 0 }</code>: Stale 내용은 결코 제공되지 않습니다, 그래서 다음 요청은 차단 revalidate/cache 놓습니다. 호출자가 데이터가 즉시 사라질 경우 사용 하 고 <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a> 사용할 수 없습니다.</li>
<li>두 번째 인수 없음 (deprecated): <code>{ expire: 0 }</code>과 같은 Behaves. 서버 동작에서 <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>로 마이그레이션, 또는 <code>profile="max"</code>.</li>
</ul>
<p>프로파일은 데이터 정정이 빠르지 않는 점을 과거에 설정합니다.</p>
<blockquote>
<p>알아 두기</p>
<p>유효성 검사는 <code>revalidateTag</code> 호출에 의해 요청되지 않은 것으로 트리거됩니다. 따라서 태그를 사용하여 페이지는 한 번에 오히려 방문한 것으로 다시 유효하지 않습니다.</p>
</blockquote>
<p>여러 서버 인스턴스와 함께 배포하려면 <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#distributed-tag-coordination">Distributed Tag Coordination</a>을 참조하십시오.</p>
<h3 id="client-cache-behavior">클라이언트 캐시 행동</h3>
<p>Server Action에서는 <code>expire: 0</code>에 해결하는 프로파일은 <code>updateTag</code>의 클라이언트가 새로 고침하고 캐시 유효성을 유발합니다. <code>'max'</code>와 같은 비제로 <code>expire</code> 값은 이러한 클라이언트 효과를 트리거하지 않습니다. <a href="#/docs/app/api-reference/functions/updateTag#client-cache-behavior">↗ updateTag 's client refresh and cache invalidation</a></p>
<p>Route Handler는 즉시 열린 페이지의 클라이언트 캐시를 상쾌하지 않고 서버 측 캐시 된 데이터를 호출합니다.</p>
<h2 id="parameters">매개변수</h2>
<pre data-lang="ts"><code>revalidateTag(tag: string, profile: string | { expire?: number }): void;</code></pre>
<ul>
<li><code>tag</code>: 캐시 <code>tag</code>를 나타내는 문자열은 다시 유효하게 할 데이터와 관련. 태그는 케이스 감지하고 256 문자를 초과하지 않아야합니다. 한계를 초과하는 <code>tag</code>은 데이터가 캐시되지 않도록 재검증하지 않습니다.</li>
<li><code>profile</code>: 얼마나 긴 stale 내용 제공 될 수 있습니다, <a href="#/docs/app/api-reference/functions/revalidateTag#revalidation-behavior">Revalidation Behavior</a> 참조. 권장 값은 <code>"max"</code>입니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheLife">cacheLife</a>에서 정의 된 다른 기본 또는 사용자 정의 <code>profile</code>은 허용되며 <code>expire</code> 만 읽습니다. <code>expire</code> 속성을 가진 객체를 전달할 수 있습니다.</li>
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
<blockquote>
<p>알아 두기</p>
<p>단일 정렬 형태 <code>revalidateTag(tag)</code>은 deprecated입니다. TypeScript 오류가 억제되면 현재 동작하지만, 이 동작은 향후 버전에서 제거될 수 있습니다. 두 개의 정렬 서명으로 업데이트하십시오.</p>
</blockquote>
<h2 id="returns">반환값</h2>
<p><code>revalidateTag</code>은 값을 반환하지 않습니다.</p>
<h2 id="relationship-with-revalidatepath"><code>revalidatePath</code>와의 관계</h2>
<p><code>revalidateTag</code>은 특정 태그를 사용하는 모든 페이지의 특정 태그와 함께 데이터를 유효성 검사하고 <a href="#/docs/app/api-reference/functions/revalidatePath">revalidatePath</a>는 특정 페이지 또는 레이아웃 경로가 유효하지 않습니다.</p>
<blockquote>
<p>알아 두기</p>
<p>이 기능은 다른 목적을 제공 하 고 포괄적 인 데이터 일관성에 대 한 함께 사용 해야 할 수 있습니다. 자세한 예와 고려 사항, 참조와 관계 revalidateTag 및 updateTag 자세한 내용은. <a href="#/docs/app/api-reference/functions/revalidatePath#relationship-with-revalidatetag-and-updatetag">↗ relationship with revalidateTag and updateTag</a></p>
</blockquote>
<h2 id="examples">예제</h2>
<p>다음 예제는 다른 컨텍스트에서 <code>revalidateTag</code>을 사용하는 방법을 보여줍니다. 두 경우, 우리는 <code>profile="max"</code>를 사용하여 데이터를 stale로 표시하고 stale-while-revalidate semantics를 사용하여 대부분의 사용 사례에 대한 권장 접근법입니다.</p>
<h3 id="server-action">Server Action</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { revalidateTag } from 'next/cache'

export default async function submit() {
  await addPost()
  revalidateTag('posts', 'max')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { revalidateTag } from 'next/cache'

export default async function submit() {
  await addPost()
  revalidateTag('posts', 'max')
}</code></pre>
<h3 id="route-handler">Route Handler</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/revalidate/route.ts"'><code>import type { NextRequest } from 'next/server'
import { revalidateTag } from 'next/cache'

export async function GET(request: NextRequest) {
  const tag = request.nextUrl.searchParams.get('tag')

  if (tag) {
    revalidateTag(tag, 'max')
    return Response.json({ revalidated: true, now: Date.now() })
  }

  return Response.json({
    revalidated: false,
    now: Date.now(),
    message: 'Missing tag to revalidate',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/revalidate/route.js"'><code>import { revalidateTag } from 'next/cache'

export async function GET(request) {
  const tag = request.nextUrl.searchParams.get('tag')

  if (tag) {
    revalidateTag(tag, 'max')
    return Response.json({ revalidated: true, now: Date.now() })
  }

  return Response.json({
    revalidated: false,
    now: Date.now(),
    message: 'Missing tag to revalidate',
  })
}</code></pre>
<p>유효성 검사는 서버 동작 외부에서 제공될 때, 예를 들어, 웹훅 또는 다른 서비스 경로 핸들러를 호출하는 경우, <a href="#/docs/app/api-reference/functions/updateTag">updateTag</a>은 사용할 수 없습니다. <code>{ expire: 0 }</code>를 통과하여 즉시 데이터를 만료하십시오.</p>
<pre data-lang="ts"><code>revalidateTag(tag, { expire: 0 })</code></pre>
<ul>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: Server Actions는 단일 왕복 응답 모델, 순차적 인 파견, 보안 및 캐싱 통합을 포함하여 Next.js에서 어떻게 작동합니까?</li>
</ul>
`,
  en: `<p><code>revalidateTag</code> allows you to invalidate cached data on-demand for a specific cache tag.</p>
<p>This function is ideal for content where a slight delay in updates is acceptable, such as blog posts, product catalogs, or documentation. With the recommended <code>max</code> profile, users receive stale content while fresh data loads in the background.</p>
<h2 id="usage">Usage</h2>
<p><code>revalidateTag</code> can be called in Server Functions and Route Handlers.</p>
<p><code>revalidateTag</code> cannot be called in Client Components or Proxy, as it only works in server environments.</p>
<h3 id="revalidation-behavior">Revalidation Behavior</h3>
<p>Calling <code>revalidateTag</code> marks the tagged data as stale. The next request for that data kicks off a revalidation and is served stale content while it runs, using stale-while-revalidate semantics. The second argument sets how long stale content may be served. Past that, a request blocks until the revalidation completes.</p>
<ul>
<li><strong><code>profile="max"</code> (recommended)</strong>: A one year window, long enough that requests are always served stale content while the revalidation runs.</li>
<li><strong>Another profile, or an object</strong>: Any other default or custom profile defined in <a href="#/docs/app/api-reference/config/next-config-js/cacheLife"><code>cacheLife</code></a>, or an object with an <code>expire</code> property, when you want a different window.</li>
<li><strong><code>{ expire: 0 }</code></strong>: Stale content is never served, so the next request is a blocking revalidate/cache miss. Use it when the caller needs the data gone immediately and you cannot use <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a>.</li>
<li><strong>No second argument (deprecated)</strong>: Behaves like <code>{ expire: 0 }</code>. Migrate to <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a> in Server Actions, or <code>profile="max"</code>.</li>
</ul>
<p>The profile sets the point past which data correctness is more important than being fast.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>A revalidation is triggered by a request, not by the <code>revalidateTag</code> call, so pages using the tag revalidate as they are visited rather than all at once.</p>
</blockquote>
<p>For deployments with multiple server instances, see <a href="#/docs/app/api-reference/config/next-config-js/cacheHandlers#distributed-tag-coordination">Distributed Tag Coordination</a>.</p>
<h3 id="client-cache-behavior">Client cache behavior</h3>
<p>In a Server Action, a profile that resolves to <code>expire: 0</code> also triggers <a href="#/docs/app/api-reference/functions/updateTag#client-cache-behavior"><code>updateTag</code>'s client refresh and cache invalidation</a>. A nonzero <code>expire</code> value, such as <code>'max'</code>, does not trigger these client effects.</p>
<p>Route Handler calls invalidate server-side cached data without immediately refreshing an open page's client cache.</p>
<h2 id="parameters">Parameters</h2>
<pre data-lang="ts"><code>revalidateTag(tag: string, profile: string | { expire?: number }): void;</code></pre>
<ul>
<li><code>tag</code>: A string representing the cache tag associated with the data you want to revalidate. Tags are case-sensitive and must not exceed 256 characters. A tag that exceeds the limit is never assigned to cached data, so revalidating it does nothing.</li>
<li><code>profile</code>: How long stale content may be served, see <a href="#/docs/app/api-reference/functions/revalidateTag#revalidation-behavior">Revalidation Behavior</a>. The recommended value is <code>"max"</code>. Any other default or custom profile defined in <a href="#/docs/app/api-reference/config/next-config-js/cacheLife"><code>cacheLife</code></a> is also accepted, and only its <code>expire</code> is read. You can also pass an object with an <code>expire</code> property, in seconds.</li>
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
<blockquote>
<p><strong>Good to know:</strong></p>
<p>The single-argument form <code>revalidateTag(tag)</code> is deprecated. It currently works if TypeScript errors are suppressed, but this behavior may be removed in a future version. Update to the two-argument signature.</p>
</blockquote>
<h2 id="returns">Returns</h2>
<p><code>revalidateTag</code> does not return a value.</p>
<h2 id="relationship-with-revalidatepath">Relationship with <code>revalidatePath</code></h2>
<p><code>revalidateTag</code> invalidates data with specific tags across all pages that use those tags, while <a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a> invalidates specific page or layout paths.</p>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>These functions serve different purposes and may need to be used together for comprehensive data consistency. For detailed examples and considerations, see <a href="#/docs/app/api-reference/functions/revalidatePath#relationship-with-revalidatetag-and-updatetag">relationship with revalidateTag and updateTag</a> for more information.</p>
</blockquote>
<h2 id="examples">Examples</h2>
<p>The following examples demonstrate how to use <code>revalidateTag</code> in different contexts. In both cases, we're using <code>profile="max"</code> to mark data as stale and use stale-while-revalidate semantics, which is the recommended approach for most use cases.</p>
<h3 id="server-action">Server Action</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { revalidateTag } from 'next/cache'

export default async function submit() {
  await addPost()
  revalidateTag('posts', 'max')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { revalidateTag } from 'next/cache'

export default async function submit() {
  await addPost()
  revalidateTag('posts', 'max')
}</code></pre>
<h3 id="route-handler">Route Handler</h3>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/api/revalidate/route.ts"'><code>import type { NextRequest } from 'next/server'
import { revalidateTag } from 'next/cache'

export async function GET(request: NextRequest) {
  const tag = request.nextUrl.searchParams.get('tag')

  if (tag) {
    revalidateTag(tag, 'max')
    return Response.json({ revalidated: true, now: Date.now() })
  }

  return Response.json({
    revalidated: false,
    now: Date.now(),
    message: 'Missing tag to revalidate',
  })
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/api/revalidate/route.js"'><code>import { revalidateTag } from 'next/cache'

export async function GET(request) {
  const tag = request.nextUrl.searchParams.get('tag')

  if (tag) {
    revalidateTag(tag, 'max')
    return Response.json({ revalidated: true, now: Date.now() })
  }

  return Response.json({
    revalidated: false,
    now: Date.now(),
    message: 'Missing tag to revalidate',
  })
}</code></pre>
<p>When the invalidation comes from outside a Server Action, for example a webhook or another service calling a Route Handler, <a href="#/docs/app/api-reference/functions/updateTag"><code>updateTag</code></a> is not available. Pass <code>{ expire: 0 }</code> to expire the data immediately:</p>
<pre data-lang="ts"><code>revalidateTag(tag, { expire: 0 })</code></pre>
<ul>
<li><a href="#/docs/app/guides/server-actions">Server Actions</a>: How Server Actions work in Next.js, including the single-roundtrip response model, sequential dispatch, security, and caching integration.</li>
</ul>
`
})

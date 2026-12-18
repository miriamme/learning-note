registerDocument("/docs/app/guides/incremental-static-regeneration", {
  ko: `<p>예제</p>
<ul>
<li><a href="https://vercel.com/templates/next.js/nextjs-commerce">Next.js 상업적</a></li>
<li><a href="https://on-demand-isr.vercel.app">On-Demand ISR</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/next-forms">Next.js 양식</a></li>
</ul>
<blockquote>
<p>알아 두기</p>
<p>이 가이드는 캐시 컴포넌트없이 ISR을 다룹니다. <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents">cacheComponents</a>을 사용하는 경우 대신 캐시 컴포넌트와 ISR을 참조하십시오. <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">↗ ISR with Cache Components</a></p>
</blockquote>
<p>Incremental Static Regeneration (ISR)는 다음과 같은 기능을 제공합니다.</p>
<ul>
<li>전체 사이트를 재건축하지 않고 정적 콘텐츠를 업데이트</li>
<li>prerendered, 대부분의 요청에 대한 정적 페이지에 의해 서버 부하를 줄임</li>
<li>적절한 <code>cache-control</code> 헤더를 자동으로 페이지에 추가</li>
<li>긴 <code>next build</code> 번없이 콘텐츠 페이지의 대량 처리</li>
</ul>
<p>최소 예입니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[id]/page.tsx"'><code>interface Post {
  id: string
  title: string
  content: string
}

// Next.js will invalidate the cache when a
// request comes in, at most once every 60 seconds.
export const revalidate = 60

export async function generateStaticParams() {
  const posts: Post[] = await fetch('https://api.vercel.app/blog').then((res) =&gt;
    res.json()
  )
  return posts.map((post) =&gt; ({
    id: String(post.id),
  }))
}

export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const post: Post = await fetch(\`https://api.vercel.app/blog/\${id}\`).then(
    (res) =&gt; res.json()
  )
  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[id]/page.jsx"'><code>// Next.js will invalidate the cache when a
// request comes in, at most once every 60 seconds.
export const revalidate = 60

export async function generateStaticParams() {
  const posts = await fetch('https://api.vercel.app/blog').then((res) =&gt;
    res.json()
  )
  return posts.map((post) =&gt; ({
    id: String(post.id),
  }))
}

export default async function Page({ params }) {
  const { id } = await params
  const post = await fetch(\`https://api.vercel.app/blog/\${id}\`).then((res) =&gt;
    res.json()
  )
  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>다음과 같은 예제가 어떻게 작동했는지</p>
<ol>
<li><a href="#/docs/app/api-reference/functions/generate-static-params">generateStaticParams</a>은 이전 버전의 게시물 목록을 반환하여 동적 경로에 대한 ISR을 가능하게합니다.</li>
<li><code>next build</code> 중, 페이지는 각 게시물에 대해 사전등록됩니다.</li>
<li>이 페이지에 만든 모든 요청 (예 : <code>/blog/1</code>)는 캐시 및 즉석입니다.</li>
<li>60 초가 지나갔을 때, 다음 요청은 여전히 캐시된 (현재 stale) 페이지를 반환합니다.</li>
<li>캐시는 유효하지 않고 페이지의 새로운 버전은 배경에서 생성됩니다.</li>
<li>일단 생성되면, 다음 요청은 업데이트된 페이지를 반환하고 후속 요청을 캐시합니다.</li>
<li><code>/blog/26</code>이 요청되면 페이지가 주문한 상태로 생성됩니다. 이 동작은 다른 <a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams">dynamicParams</a> 값을 사용하여 변경할 수 있습니다. 그러나 포스트가 존재하지 않는 경우 404가 반환됩니다.</li>
</ol>
<h2 id="reference">레퍼런스</h2>
<h3 id="route-segment-config">Route 세그먼트 구성</h3>
<ul>
<li><a href="#/docs/app/guides/caching-without-cache-components#route-segment-config-revalidate"><code>revalidate</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams"><code>dynamicParams</code></a></li>
</ul>
<h3 id="functions">함수</h3>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a></li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a></li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a></li>
</ul>
<h2 id="examples">예제</h2>
<h3 id="time-based-revalidation">Time 기반 재검증</h3>
<p>이 fetches 및 /blog에 블로그 게시물의 목록을 표시합니다. 시간이 지나면 다음 방문자는 빠른 응답을 위해 페이지의 캐시 (숨겨진) 버전을 즉시 받게됩니다. 동시에 Next.js는 배경에 신선한 버전의 재생을 트리거합니다. 새 버전이 성공적으로 생성되면 캐시 된 버전을 대체하고, 이후 방문자는 업데이트 된 내용을 받게됩니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>interface Post {
  id: string
  title: string
  content: string
}

export const revalidate = 3600 // invalidate every hour

export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts: Post[] = await data.json()
  return (
    &lt;main&gt;
      &lt;h1&gt;Blog Posts&lt;/h1&gt;
      &lt;ul&gt;
        {posts.map((post) =&gt; (
          &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>export const revalidate = 3600 // invalidate every hour

export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()
  return (
    &lt;main&gt;
      &lt;h1&gt;Blog Posts&lt;/h1&gt;
      &lt;ul&gt;
        {posts.map((post) =&gt; (
          &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>우리는 높은 재검증 시간을 설정하는 것이 좋습니다. 예를 들어, 1 초 대신 1 시간. 더 많은 정밀도가 필요하면 주문 재검증을 사용하여 고려하십시오. 실시간 데이터가 필요하면 동적 렌더링으로 전환하는 것을 고려하십시오. <a href="#/docs/app/glossary#dynamic-rendering">↗ dynamic rendering</a></p>
<h3 id="on-demand-revalidation-with-revalidatepath"><code>revalidatePath</code>로 주문된 재부동산</h3>
<p>재검증의 더 정확한 방법을 위해, <code>revalidatePath</code> 기능에 위임된 캐시된 페이지를 잘못 사용했습니다.</p>
<p>예를 들어, 이 서버 동작은 새 게시물을 추가한 후 호출됩니다. 서버 컴포넌트에 데이터를 검색하는 방법에 관계없이 <code>fetch</code>을 사용하거나 데이터베이스에 연결하면 전체 경로에 대한 캐시를 유효하게됩니다. 그 경로에 대한 다음 요청은 재생을 트리거하고 신선한 데이터를 봉사합니다. 그런 다음 후속 요청에 대해 캐시됩니다.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>revalidatePath</code>은 캐시 항목이 유효하지만 재생은 다음 요청에 발생합니다. 다음 요청을 기다리지 않고 캐시 항목을 즉시 재생하려면 페이지 라우터 <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate">res.revalidate</a> 방법을 사용할 수 있습니다. App Router의 eager 재생 기능을 제공하는 새로운 방법을 추가하는 데 일하고 있습니다.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { revalidatePath } from 'next/cache'

export async function createPost() {
  // Invalidate the cache for the /posts route
  revalidatePath('/posts')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { revalidatePath } from 'next/cache'

export async function createPost() {
  // Invalidate the cache for the /posts route
  revalidatePath('/posts')
}</code></pre>
<p>데모를 보고 소스 코드를 탐험하십시오. <a href="https://on-demand-isr.vercel.app">↗ View a demo</a> <a href="https://github.com/nextjs/on-demand-isr">↗ explore the source code</a></p>
<h3 id="on-demand-revalidation-with-revalidatetag"><code>revalidateTag</code>로 주문된 재부동산</h3>
<p>대부분의 사용 사례를 위해서는 전체 경로의 재검증을 선호합니다. 더 많은 과립 제어가 필요한 경우 <code>revalidateTag</code> 기능을 사용할 수 있습니다. 예를 들어, 개별 <code>fetch</code> 통화를 태그 할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog', {
    next: { tags: ['posts'] },
  })
  const posts = await data.json()
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog', {
    next: { tags: ['posts'] },
  })
  const posts = await data.json()
  // ...
}</code></pre>
<p>ORM을 사용하거나 데이터베이스에 연결하면 <code>unstable_cache</code>을 사용할 수 있습니다.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import { unstable_cache } from 'next/cache'
import { db, posts } from '@/lib/db'

const getCachedPosts = unstable_cache(
  async () =&gt; {
    return await db.select().from(posts)
  },
  ['posts'],
  { revalidate: 3600, tags: ['posts'] }
)

export default async function Page() {
  const posts = getCachedPosts()
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import { unstable_cache } from 'next/cache'
import { db, posts } from '@/lib/db'

const getCachedPosts = unstable_cache(
  async () =&gt; {
    return await db.select().from(posts)
  },
  ['posts'],
  { revalidate: 3600, tags: ['posts'] }
)

export default async function Page() {
  const posts = getCachedPosts()
  // ...
}</code></pre>
<p>서버 액션이나 루트 핸들러에서 <code>revalidateTag</code>을 사용할 수 있습니다. <a href="#/docs/app/getting-started/mutating-data">↗ Server Actions</a> <a href="#/docs/app/api-reference/file-conventions/route">↗ Route Handler</a></p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { revalidateTag } from 'next/cache'

export async function createPost() {
  // Invalidate all data tagged with 'posts'
  revalidateTag('posts', 'max')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { revalidateTag } from 'next/cache'

export async function createPost() {
  // Invalidate all data tagged with 'posts'
  revalidateTag('posts', 'max')
}</code></pre>
<h3 id="handling-uncaught-exceptions">Handling uncaught exceptions</h3>
<p>오류가 발생하면 데이터가 재발효를 시도하는 동안, 마지막으로 성공적으로 생성 된 데이터는 캐시에서 계속 제공됩니다. 다음 요청에 따라 Next.js는 데이터를 재발견합니다. <a href="#/docs/app/getting-started/error-handling">오류 처리에 대해 자세히</a> 알아보세요.</p>
<h3 id="customizing-the-cache-location">캐시 위치를 사용자 정의</h3>
<p>다음을 구성할 수 있습니다.js 캐시 위치 persist 캐시 페이지 및 데이터는 내구성 스토리지에 캐시, 또는 다음의 여러 컨테이너 또는 인스턴스를 통해 캐시를 공유 할 수 있습니다. 자세히 알아보기. <a href="#/docs/app/guides/self-hosting#caching-and-isr">↗ 더 알아보기</a></p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="debugging-cached-data-in-local-development">로컬 개발에서 캐시 된 데이터 디버깅</h3>
<p><code>fetch</code> API를 사용한다면, 요청이 캐시되거나 uncached인지 이해하기 위해 추가 <code>logging</code>를 추가할 수 있습니다. <code>logging</code> 옵션에 대해 자세히 알아보세요. <a href="#/docs/app/api-reference/config/next-config-js/logging">↗ Learn more about the logging option</a></p>
<pre data-lang='jsx title="next.config.js"'><code>module.exports = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
}</code></pre>
<h3 id="verifying-correct-production-behavior">올바른 생산 행동</h3>
<p>페이지를 확인하려면 제대로 생산에서 캐시되고 재검증됩니다. <code>next build</code>을 실행하여 로컬로 테스트 할 수 있으며 <code>next start</code>는 생산 Next.js 서버를 실행합니다.</p>
<p>이 작업을 수행 할 수 있습니다 ISR 행동을 테스트 할 때 생산 환경에서 작업. 더 디버깅을 위해, <code>.env</code> 파일에 다음 환경 변수를 추가 :</p>
<pre data-lang='bash title=".env"'><code>NEXT_PRIVATE_DEBUG_CACHE=1</code></pre>
<p>이 다음에.js 서버 콘솔 로그 ISR 캐시가 표시되고 놓습니다. <code>next build</code> 중에 생성된 페이지와 페이지가 업데이트된 경로가 업데이트된지 확인하기 위해 출력을 검사할 수 있습니다.</p>
<h2 id="caveats">동굴</h2>
<ul>
<li>ISR은 Node.js 런타임(default)을 사용할 때만 지원됩니다.</li>
<li>ISR은 정적 내보내기을 만들 때 지원되지 않습니다. <a href="#/docs/app/guides/static-exports">↗ Static Export</a></li>
<li>미리 렌더링 된 경로에 여러 <code>fetch</code> 요청이 있으면 각 <code>revalidate</code> 주파수가 다른 경우 최저 시간은 ISR에 사용됩니다. 그러나 <code>revalidate</code> 주파수는 캐시에 의해 여전히 존중됩니다. <a href="#/docs/app/getting-started/caching">↗ cache</a></li>
<li><code>fetch</code> 요청 중 어떤 경로에 사용되는 <code>revalidate</code> 시간 <code>0</code>, 또는 명시 <code>no-store</code>, 경로는 동적 렌더링 될 것입니다.</li>
<li>프록시는 주문형 ISR 요청을 위해 실행되지 않습니다. 프록시에서 경로를 다시 작성하거나 논리를 의미하지 않습니다. 정확한 경로가 다시 유효하게 유지됩니다. 예를 들어, <code>/post/1</code> 대신 rewritten <code>/post-1</code>.</li>
<li>여러 인스턴스를 실행할 때, 기본 파일 시스템 캐시는 per-instance입니다. 주문한 재부동산은 호출을 수신한 인스턴스만 유효하게 합니다. 공유 사용자 정의 캐시 핸들러를 사용하여 인스턴스를 가로 질러 조정할 수 있습니다. 전체 건축에 대한 재검증이 어떻게 작동합니까? <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath">↗ custom cache handler</a> <a href="#/docs/app/guides/how-revalidation-works">↗ How Revalidation Works</a></li>
<li>배경 재생 (stale-while-revalidate)는 트리거 요청을 수신하는 인스턴스에서 실행됩니다. per-request billing을 가진 플랫폼에서, 이 배경은 추가 계산으로 계산됩니다.</li>
<li>캐시 동작을 관찰하기 위해 <code>x-nextjs-cache</code> 응답 헤더를 사용할 수 있습니다. 값은 <code>HIT</code> (현금에서 보호), <code>STALE</code> (현금에서 보호, 배경에서 재효), <code>MISS</code> (현금, 렌더링 신선한), 또는 <code>REVALIDATED</code> (주문을 받아서 만들어진 유효성 검사를 통해 재생).</li>
</ul>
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
<p>다음을 실행할 때 ISR을 구성하는 방법을 알아보세요.js. <a href="#/docs/app/guides/self-hosting#caching-and-isr">↗ configure ISR</a></p>
<h2 id="version-history">버전의 역사</h2>
<table>
<thead>
<tr>
<th>버전</th>
<th>변경 사항</th>
</tr>
</thead>
<tbody><tr>
<td><code>v14.1.0</code></td>
<td>관례 <code>cacheHandler</code>는 안정되어 있습니다.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td>App Router가 도입되었습니다.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>페이지 라우터: On-Demand ISR은 안정</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td>페이지 라우터: <a href="https://nextjs.org/blog/next-12#bot-aware-isr-fallback">Bot-aware ISR fallback</a> 추가.</td>
</tr>
<tr>
<td><code>v9.5.0</code></td>
<td>페이지 라우터: Stable ISR 도입. <a href="https://nextjs.org/blog/next-9-5">↗ Stable ISR introduced</a></td>
</tr>
</tbody></table>
`,
  en: `<p><strong>Examples</strong></p>
<ul>
<li><a href="https://vercel.com/templates/next.js/nextjs-commerce">Next.js Commerce</a></li>
<li><a href="https://on-demand-isr.vercel.app">On-Demand ISR</a></li>
<li><a href="https://github.com/vercel/next.js/tree/canary/examples/next-forms">Next.js Forms</a></li>
</ul>
<blockquote>
<p><strong>Good to know:</strong></p>
<p>This guide covers ISR without Cache Components. If you are using <a href="#/docs/app/api-reference/config/next-config-js/cacheComponents"><code>cacheComponents</code></a>, see <a href="#/docs/app/guides/incremental-static-regeneration-cache-components">ISR with Cache Components</a> instead.</p>
</blockquote>
<p>Incremental Static Regeneration (ISR) enables you to:</p>
<ul>
<li>Update static content without rebuilding the entire site</li>
<li>Reduce server load by serving prerendered, static pages for most requests</li>
<li>Ensure proper <code>cache-control</code> headers are automatically added to pages</li>
<li>Handle large amounts of content pages without long <code>next build</code> times</li>
</ul>
<p>Here's a minimal example:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/[id]/page.tsx"'><code>interface Post {
  id: string
  title: string
  content: string
}

// Next.js will invalidate the cache when a
// request comes in, at most once every 60 seconds.
export const revalidate = 60

export async function generateStaticParams() {
  const posts: Post[] = await fetch('https://api.vercel.app/blog').then((res) =&gt;
    res.json()
  )
  return posts.map((post) =&gt; ({
    id: String(post.id),
  }))
}

export default async function Page({
  params,
}: {
  params: Promise&lt;{ id: string }&gt;
}) {
  const { id } = await params
  const post: Post = await fetch(\`https://api.vercel.app/blog/\${id}\`).then(
    (res) =&gt; res.json()
  )
  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/[id]/page.jsx"'><code>// Next.js will invalidate the cache when a
// request comes in, at most once every 60 seconds.
export const revalidate = 60

export async function generateStaticParams() {
  const posts = await fetch('https://api.vercel.app/blog').then((res) =&gt;
    res.json()
  )
  return posts.map((post) =&gt; ({
    id: String(post.id),
  }))
}

export default async function Page({ params }) {
  const { id } = await params
  const post = await fetch(\`https://api.vercel.app/blog/\${id}\`).then((res) =&gt;
    res.json()
  )
  return (
    &lt;main&gt;
      &lt;h1&gt;{post.title}&lt;/h1&gt;
      &lt;p&gt;{post.content}&lt;/p&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>Here's how this example works:</p>
<ol>
<li><a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a> enables ISR for the dynamic route by returning the list of posts to prerender</li>
<li>During <code>next build</code>, a page is prerendered for each post</li>
<li>All requests made to these pages (e.g. <code>/blog/1</code>) are cached and instantaneous</li>
<li>After 60 seconds has passed, the next request will still return the cached (now stale) page</li>
<li>The cache is invalidated and a new version of the page begins generating in the background</li>
<li>Once generated successfully, the next request will return the updated page and cache it for subsequent requests</li>
<li>If <code>/blog/26</code> is requested, and it exists, the page will be generated on-demand. This behavior can be changed by using a different <a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams">dynamicParams</a> value. However, if the post does not exist, then 404 is returned.</li>
</ol>
<h2 id="reference">Reference</h2>
<h3 id="route-segment-config">Route segment config</h3>
<ul>
<li><a href="#/docs/app/guides/caching-without-cache-components#route-segment-config-revalidate"><code>revalidate</code></a></li>
<li><a href="#/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams"><code>dynamicParams</code></a></li>
</ul>
<h3 id="functions">Functions</h3>
<ul>
<li><a href="#/docs/app/api-reference/functions/generate-static-params"><code>generateStaticParams</code></a></li>
<li><a href="#/docs/app/api-reference/functions/revalidatePath"><code>revalidatePath</code></a></li>
<li><a href="#/docs/app/api-reference/functions/revalidateTag"><code>revalidateTag</code></a></li>
</ul>
<h2 id="examples">Examples</h2>
<h3 id="time-based-revalidation">Time-based revalidation</h3>
<p>This fetches and displays a list of blog posts on /blog. After an hour has passed, the next visitor will still receive the cached (stale) version of the page immediately for a fast response. Simultaneously, Next.js triggers regeneration of a fresh version in the background. Once the new version is successfully generated, it replaces the cached version, and subsequent visitors will receive the updated content.</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>interface Post {
  id: string
  title: string
  content: string
}

export const revalidate = 3600 // invalidate every hour

export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts: Post[] = await data.json()
  return (
    &lt;main&gt;
      &lt;h1&gt;Blog Posts&lt;/h1&gt;
      &lt;ul&gt;
        {posts.map((post) =&gt; (
          &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>export const revalidate = 3600 // invalidate every hour

export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()
  return (
    &lt;main&gt;
      &lt;h1&gt;Blog Posts&lt;/h1&gt;
      &lt;ul&gt;
        {posts.map((post) =&gt; (
          &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
        ))}
      &lt;/ul&gt;
    &lt;/main&gt;
  )
}</code></pre>
<p>We recommend setting a high revalidation time. For instance, 1 hour instead of 1 second. If you need more precision, consider using on-demand revalidation. If you need real-time data, consider switching to <a href="#/docs/app/glossary#dynamic-rendering">dynamic rendering</a>.</p>
<h3 id="on-demand-revalidation-with-revalidatepath">On-demand revalidation with <code>revalidatePath</code></h3>
<p>For a more precise method of revalidation, invalidate cached pages on-demand with the <code>revalidatePath</code> function.</p>
<p>For example, this Server Action would get called after adding a new post. Regardless of how you retrieve your data in your Server Component, either using <code>fetch</code> or connecting to a database, this will invalidate the cache for the entire route. The next request to that route will trigger regeneration and serve fresh data, which will then be cached for subsequent requests.</p>
<blockquote>
<p><strong>Note:</strong></p>
<p><code>revalidatePath</code> invalidates the cache entries but regeneration happens on the next request. If you want to eagerly regenerate the cache entry immediately instead of waiting for the next request, you can use the Pages router <a href="#/docs/pages/guides/incremental-static-regeneration#on-demand-validation-with-resrevalidate"><code>res.revalidate</code></a> method. We're working on adding new methods to provide eager regeneration capabilities for the App Router.</p>
</blockquote>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { revalidatePath } from 'next/cache'

export async function createPost() {
  // Invalidate the cache for the /posts route
  revalidatePath('/posts')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { revalidatePath } from 'next/cache'

export async function createPost() {
  // Invalidate the cache for the /posts route
  revalidatePath('/posts')
}</code></pre>
<p><a href="https://on-demand-isr.vercel.app">View a demo</a> and <a href="https://github.com/nextjs/on-demand-isr">explore the source code</a>.</p>
<h3 id="on-demand-revalidation-with-revalidatetag">On-demand revalidation with <code>revalidateTag</code></h3>
<p>For most use cases, prefer revalidating entire paths. If you need more granular control, you can use the <code>revalidateTag</code> function. For example, you can tag individual <code>fetch</code> calls:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog', {
    next: { tags: ['posts'] },
  })
  const posts = await data.json()
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>export default async function Page() {
  const data = await fetch('https://api.vercel.app/blog', {
    next: { tags: ['posts'] },
  })
  const posts = await data.json()
  // ...
}</code></pre>
<p>If you are using an ORM or connecting to a database, you can use <code>unstable_cache</code>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='tsx title="app/blog/page.tsx"'><code>import { unstable_cache } from 'next/cache'
import { db, posts } from '@/lib/db'

const getCachedPosts = unstable_cache(
  async () =&gt; {
    return await db.select().from(posts)
  },
  ['posts'],
  { revalidate: 3600, tags: ['posts'] }
)

export default async function Page() {
  const posts = getCachedPosts()
  // ...
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='jsx title="app/blog/page.js"'><code>import { unstable_cache } from 'next/cache'
import { db, posts } from '@/lib/db'

const getCachedPosts = unstable_cache(
  async () =&gt; {
    return await db.select().from(posts)
  },
  ['posts'],
  { revalidate: 3600, tags: ['posts'] }
)

export default async function Page() {
  const posts = getCachedPosts()
  // ...
}</code></pre>
<p>You can then use <code>revalidateTag</code> in a <a href="#/docs/app/getting-started/mutating-data">Server Actions</a> or <a href="#/docs/app/api-reference/file-conventions/route">Route Handler</a>:</p>
<p><strong>TypeScript</strong></p>
<pre data-lang='ts title="app/actions.ts"'><code>'use server'

import { revalidateTag } from 'next/cache'

export async function createPost() {
  // Invalidate all data tagged with 'posts'
  revalidateTag('posts', 'max')
}</code></pre>
<p><strong>JavaScript</strong></p>
<pre data-lang='js title="app/actions.js"'><code>'use server'

import { revalidateTag } from 'next/cache'

export async function createPost() {
  // Invalidate all data tagged with 'posts'
  revalidateTag('posts', 'max')
}</code></pre>
<h3 id="handling-uncaught-exceptions">Handling uncaught exceptions</h3>
<p>If an error is thrown while attempting to revalidate data, the last successfully generated data will continue to be served from the cache. On the next subsequent request, Next.js will retry revalidating the data. <a href="#/docs/app/getting-started/error-handling">Learn more about error handling</a>.</p>
<h3 id="customizing-the-cache-location">Customizing the cache location</h3>
<p>You can configure the Next.js cache location if you want to persist cached pages and data to durable storage, or share the cache across multiple containers or instances of your Next.js application. <a href="#/docs/app/guides/self-hosting#caching-and-isr">Learn more</a>.</p>
<h2 id="troubleshooting">Troubleshooting</h2>
<h3 id="debugging-cached-data-in-local-development">Debugging cached data in local development</h3>
<p>If you are using the <code>fetch</code> API, you can add additional logging to understand which requests are cached or uncached. <a href="#/docs/app/api-reference/config/next-config-js/logging">Learn more about the <code>logging</code> option</a>.</p>
<pre data-lang='jsx title="next.config.js"'><code>module.exports = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
}</code></pre>
<h3 id="verifying-correct-production-behavior">Verifying correct production behavior</h3>
<p>To verify your pages are cached and revalidated correctly in production, you can test locally by running <code>next build</code> and then <code>next start</code> to run the production Next.js server.</p>
<p>This will allow you to test ISR behavior as it would work in a production environment. For further debugging, add the following environment variable to your <code>.env</code> file:</p>
<pre data-lang='bash title=".env"'><code>NEXT_PRIVATE_DEBUG_CACHE=1</code></pre>
<p>This will make the Next.js server console log ISR cache hits and misses. You can inspect the output to see which pages are generated during <code>next build</code>, as well as how pages are updated as paths are accessed on-demand.</p>
<h2 id="caveats">Caveats</h2>
<ul>
<li>ISR is only supported when using the Node.js runtime (default).</li>
<li>ISR is not supported when creating a <a href="#/docs/app/guides/static-exports">Static Export</a>.</li>
<li>If you have multiple <code>fetch</code> requests in a prerendered route, and each has a different <code>revalidate</code> frequency, the lowest time will be used for ISR. However, those revalidate frequencies will still be respected by the <a href="#/docs/app/getting-started/caching">cache</a>.</li>
<li>If any of the <code>fetch</code> requests used on a route have a <code>revalidate</code> time of <code>0</code>, or an explicit <code>no-store</code>, the route will be dynamically rendered.</li>
<li>Proxy won't be executed for on-demand ISR requests, meaning any path rewrites or logic in Proxy will not be applied. Ensure you are revalidating the exact path. For example, <code>/post/1</code> instead of a rewritten <code>/post-1</code>.</li>
<li>When running multiple instances, the default file-system cache is per-instance. On-demand revalidation only invalidates the instance that receives the call. Use a shared <a href="#/docs/app/api-reference/config/next-config-js/incrementalCacheHandlerPath">custom cache handler</a> to coordinate across instances. See <a href="#/docs/app/guides/how-revalidation-works">How Revalidation Works</a> for the full architecture.</li>
<li>Background regeneration (stale-while-revalidate) runs on the instance that receives the triggering request. On platforms with per-request billing, this background work counts as additional compute.</li>
<li>You can use the <code>x-nextjs-cache</code> response header to observe cache behavior. Values are <code>HIT</code> (served from cache), <code>STALE</code> (served from cache, revalidating in background), <code>MISS</code> (not in cache, rendered fresh), or <code>REVALIDATED</code> (regenerated via on-demand revalidation).</li>
</ul>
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
<p>Learn how to <a href="#/docs/app/guides/self-hosting#caching-and-isr">configure ISR</a> when self-hosting Next.js.</p>
<h2 id="version-history">Version history</h2>
<table>
<thead>
<tr>
<th>Version</th>
<th>Changes</th>
</tr>
</thead>
<tbody><tr>
<td><code>v14.1.0</code></td>
<td>Custom <code>cacheHandler</code> is stable.</td>
</tr>
<tr>
<td><code>v13.0.0</code></td>
<td>App Router is introduced.</td>
</tr>
<tr>
<td><code>v12.2.0</code></td>
<td>Pages Router: On-Demand ISR is stable</td>
</tr>
<tr>
<td><code>v12.0.0</code></td>
<td>Pages Router: <a href="https://nextjs.org/blog/next-12#bot-aware-isr-fallback">Bot-aware ISR fallback</a> added.</td>
</tr>
<tr>
<td><code>v9.5.0</code></td>
<td>Pages Router: <a href="https://nextjs.org/blog/next-9-5">Stable ISR introduced</a>.</td>
</tr>
</tbody></table>
`
})
